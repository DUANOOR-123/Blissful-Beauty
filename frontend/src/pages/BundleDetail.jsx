import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * BundleDetail Component
 * 
 * Displays detailed view for bundles and static products.
 * Now includes working Add to Cart and Buy Now functionality!
 */
const BundleDetail = ({ title, price, salePrice, description, images }) => {
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [isCartLoading, setIsCartLoading] = useState(false);
    const [isBuyNowLoading, setIsBuyNowLoading] = useState(false);
    const [cartBtnText, setCartBtnText] = useState('ADD TO CART');
    const navigate = useNavigate();

    // Parse price for calculations
    const parsePrice = (priceStr) => {
        if (!priceStr) return 0;
        return parseFloat(priceStr.replace(/,/g, ''));
    };

    const finalPrice = salePrice ? parsePrice(salePrice) : parsePrice(price);

    const handleAddToCart = async (silent = false) => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert('Please log in to add items to cart.');
            navigate('/login');
            return false;
        }

        // Prevent double-clicking
        if (isCartLoading) {
            console.log("Already adding to cart, please wait...");
            return false;
        }

        if (!silent) setIsCartLoading(true);

        try {
            console.log(`Adding to cart from BundleDetail: title=${title}, quantity=${quantity}`);

            const res = await fetch('http://localhost:5000/api/cart/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    productId: title.toLowerCase().replace(/\s+/g, '-'), // Use slug as ID
                    quantity,
                    productName: title,
                    price: finalPrice,
                    image: images[0]
                })
            });

            if (res.ok) {
                if (!silent) {
                    setCartBtnText('ADDED!');
                    setTimeout(() => setCartBtnText('ADD TO CART'), 2000);
                }
                return true;
            } else {
                const data = await res.json();
                alert(data.message || 'Failed to add to cart.');
                return false;
            }
        } catch (error) {
            console.error('Add to cart error:', error);
            alert('Error adding to cart. Please try again.');
            return false;
        } finally {
            if (!silent) {
                // Small delay to prevent rapid re-clicking
                setTimeout(() => setIsCartLoading(false), 300);
            }
        }
    };

    const handleBuyNow = async () => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert('Please log in to buy items.');
            navigate('/login');
            return;
        }

        setIsBuyNowLoading(true);

        try {
            // Create order directly without adding to cart first
            // This prevents doubling if the item is already in cart
            const orderItems = [{
                productId: title.toLowerCase().replace(/\s+/g, '-'), // Use slug as ID
                size: 'Standard',
                quantity,
                price: finalPrice,
                productName: title,
                image: images[0]
            }];

            const totalAmount = finalPrice * quantity;

            const res = await fetch('http://localhost:5000/api/orders/direct', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    items: orderItems,
                    totalAmount
                })
            });

            if (res.ok) {
                const orderData = await res.json();
                alert('Order Placed Successfully! Order ID: ' + orderData.orderId);
                navigate('/home');
            } else {
                const data = await res.json();
                alert('Failed to place order: ' + (data.message || 'Unknown error'));
            }
        } catch (error) {
            console.error('Buy Now error:', error);
            alert('Error processing order: ' + error.message);
        } finally {
            setIsBuyNowLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-16 font-poppins">
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 pb-12 md:pb-16 border-b border-gray-200">
                {/* Image Gallery */}
                <div className="md:col-span-1">
                    <div className="flex gap-4">
                        <div className="hidden md:flex flex-col space-y-3 w-16 lg:w-20 flex-shrink-0">
                            {images.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`Thumb ${idx}`}
                                    className={`cursor-pointer border-2 ${selectedImage === idx ? 'border-pink-400 opacity-100' : 'border-transparent opacity-80 hover:opacity-100'} transition rounded-lg`}
                                    onClick={() => setSelectedImage(idx)}
                                    referrerPolicy="no-referrer"
                                />
                            ))}
                        </div>
                        <div className="flex-grow relative overflow-hidden rounded-xl shadow-xl aspect-[4/5] md:aspect-[3/4]">
                            <img src={images[selectedImage]} alt={title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="md:col-span-1 space-y-7">
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">{title}</h1>
                        <div className="flex items-center text-sm text-yellow-500">
                            <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star-half-alt"></i>
                            <span className="ml-2 text-gray-500 font-medium">(38 reviews)</span>
                        </div>
                    </div>

                    <p className="text-gray-600 leading-relaxed text-base">
                        {description}
                    </p>

                    {/* Price Section */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            {salePrice ? (
                                <>
                                    <span className="text-gray-500 line-through text-lg">Rs. {price}</span>
                                    <span className="text-3xl font-extrabold text-red-600">Rs. {salePrice}</span>
                                </>
                            ) : (
                                <span className="text-3xl font-extrabold text-gray-900">Rs. {price}</span>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4 pt-2">
                        <div className="flex flex-wrap items-end gap-4">
                            {/* Quantity */}
                            <div className="flex border border-gray-300 rounded-lg overflow-hidden flex-shrink-0 max-w-[120px] shadow-sm">
                                <button
                                    className="px-3 py-2 text-gray-600 bg-gray-50 hover:bg-gray-200 transition"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                >
                                    <i className="fas fa-minus"></i>
                                </button>
                                <input
                                    type="text"
                                    value={quantity}
                                    className="w-12 text-center text-lg border-x border-gray-300 focus:outline-none font-medium"
                                    readOnly
                                />
                                <button
                                    className="px-3 py-2 text-gray-600 bg-gray-50 hover:bg-gray-200 transition"
                                    onClick={() => setQuantity(quantity + 1)}
                                >
                                    <i className="fas fa-plus"></i>
                                </button>
                            </div>

                            {/* Add to Cart */}
                            <button
                                type="button"
                                onClick={() => handleAddToCart(false)}
                                disabled={isCartLoading}
                                className={`flex-1 min-w-[140px] flex items-center justify-center space-x-2 ${isCartLoading ? 'bg-pink-600' : 'bg-[#f2b8d1]'} text-white text-base font-semibold py-3 px-6 rounded-lg hover:bg-pink-400 shadow-lg transition-all transform hover:scale-[1.02]`}
                            >
                                <i className={`fas ${isCartLoading ? 'fa-spinner fa-spin' : 'fa-shopping-bag'} mr-2`}></i>
                                {isCartLoading ? 'Adding...' : cartBtnText}
                            </button>

                            {/* Buy Now */}
                            <button
                                type="button"
                                onClick={handleBuyNow}
                                disabled={isBuyNowLoading}
                                className="flex-1 min-w-[140px] flex items-center justify-center space-x-2 bg-[#f2b8d1] text-white text-base font-semibold py-3 px-6 rounded-lg hover:bg-pink-400 shadow-lg transition-all transform hover:scale-[1.02]"
                            >
                                <i className={`fas ${isBuyNowLoading ? 'fa-spinner fa-spin' : 'fa-bolt'} mr-2`}></i>
                                {isBuyNowLoading ? 'Processing...' : 'BUY NOW'}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Description */}
            <section className="mt-16 bg-white sm:p-8">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-pink-400 pb-2 mb-4">Product Description</h3>
                        <p className="text-gray-700 leading-relaxed">{description}</p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-pink-400 pb-2 mb-4">Shipping Information</h3>
                        <p className="text-gray-700 leading-relaxed">
                            Standard shipping takes 3-5 business days. Free shipping on orders over Rs. 3000.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BundleDetail;
