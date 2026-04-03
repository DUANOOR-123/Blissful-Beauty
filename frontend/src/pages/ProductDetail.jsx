import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

/**
 * ProductDetail Component
 * 
 * Displays full details for a single product.
 * ID is retrieved from URL params.
 * 
 * Features:
 * - Fetches product data from /api/products/:id
 * - Size selector (default Standard)
 * - Quantity selector
 * - Add to Cart logic
 * - Buy Now logic (Add to cart -> Create Order)
 */
const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const [quantity, setQuantity] = useState(1);
    const [size, setSize] = useState('Standard');
    const [cartBtnText, setCartBtnText] = useState('ADD TO CART');
    const [isCartLoading, setIsCartLoading] = useState(false);
    const [isBuyNowLoading, setIsBuyNowLoading] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/products/${id}`);
                if (!res.ok) throw new Error('Product not found');
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchProduct();
    }, [id]);

    const updateQuantity = (change) => {
        setQuantity(prev => {
            const newVal = prev + change;
            return newVal < 1 ? 1 : newVal;
        });
    };

    const addToCart = async (silent = false) => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert("Please log in to add items to cart.");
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
            console.log(`Adding to cart: quantity=${quantity}, productId=${id}, size=${size}`);

            const res = await fetch('http://localhost:5000/api/cart/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    productId: id,
                    size,
                    quantity
                })
            });

            if (res.ok) {
                const data = await res.json();
                console.log("Cart updated successfully:", data);

                if (!silent) {
                    setCartBtnText('ADDED!');
                    setTimeout(() => setCartBtnText('ADD TO CART'), 2000);
                }
                return true;
            } else {
                const data = await res.json();
                alert(data.message || "Failed to add to cart.");
                return false;
            }
        } catch (error) {
            console.error(error);
            alert("Error connecting to server.");
            return false;
        } finally {
            if (!silent) {
                // Small delay to prevent rapid re-clicking
                setTimeout(() => setIsCartLoading(false), 300);
            }
        }
    };

    const buyNow = async () => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert("Please log in to buy items.");
            navigate('/login');
            return;
        }

        setIsBuyNowLoading(true);

        try {
            // For Buy Now, we'll create a temporary cart-like structure
            // and pass it to a special order endpoint that doesn't use the cart
            // This prevents doubling if the item is already in cart

            // Create order items from current product selection
            const orderItems = [{
                productId: id,
                size,
                quantity,
                price: product.price,
                productName: product.productName,
                image: product.image
            }];

            const totalAmount = product.price * quantity;

            // Create order directly via a new endpoint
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
                alert("Order Placed Successfully! ID: " + orderData.orderId);
                // Redirect to Shop or Order Confirmation
                navigate('/home');
            } else {
                const data = await res.json();
                alert("Failed to place order: " + data.message);
            }
        } catch (error) {
            console.error("Buy Now Error:", error);
            alert("Error processing order: " + error.message);
        } finally {
            setIsBuyNowLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="fixed inset-0 bg-white z-[100] flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-400"></div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl text-gray-800 font-bold">Product Not Found</h2>
                <p className="text-gray-500 mt-2">We couldn't find the product you're looking for.</p>
                <button onClick={() => navigate('/home')} className="inline-block mt-4 bg-pink-400 text-white px-6 py-2 rounded-lg">Back to Shop</button>
            </div>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-4 py-8 md:py-16">
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 pb-12 md:pb-16 border-b border-gray-200">

                {/* LEFT SIDE: IMAGE */}
                <div className="md:col-span-1">
                    <div className="relative overflow-hidden rounded-xl shadow-xl aspect-[4/5] md:aspect-[3/4] bg-gray-50">
                        <img src={product.image || 'https://placehold.co/500x600'} alt={product.productName} className="w-full h-full object-cover" />
                    </div>
                </div>

                {/* RIGHT SIDE: DETAILS */}
                <div className="md:col-span-1 space-y-7">
                    {/* Title */}
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">{product.productName}</h1>
                        <div className="flex items-center text-sm">
                            <span className="text-pink-400 space-x-0.5">
                                <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
                            </span>
                            <span className="ml-2 text-gray-500 font-medium">(5.0)</span>
                        </div>
                    </div>

                    {/* Description Snippet */}
                    <p className="text-gray-600 leading-relaxed text-base">
                        {product.description ? product.description.substring(0, 150) + "..." : "No description."}
                    </p>

                    {/* Price */}
                    <div className="space-y-3">
                        <div className="text-3xl font-extrabold text-gray-900">Rs. {product.price}</div>
                    </div>

                    {/* Size Selector */}
                    <div className="space-y-3">
                        <span className="font-semibold text-gray-700 block">Size (Universal):</span>
                        <button className="px-5 py-2 text-sm border-2 border-pink-400 bg-pink-400/20 rounded-lg font-medium text-gray-800 cursor-default">
                            {size}
                        </button>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4 pt-4">
                        <div className="flex items-end space-x-4">
                            {/* Quantity */}
                            <div className="flex border border-gray-300 rounded-lg overflow-hidden w-full sm:w-auto flex-shrink-0 max-w-[120px] shadow-sm">
                                <button className="px-3 py-2 text-gray-600 bg-gray-50 hover:bg-gray-200" onClick={() => updateQuantity(-1)}>
                                    <i className="fas fa-minus"></i>
                                </button>
                                <input type="text" value={quantity} readOnly className="w-12 text-center text-lg border-x border-gray-300 text-gray-800 font-medium focus:outline-none" />
                                <button className="px-3 py-2 text-gray-600 bg-gray-50 hover:bg-gray-200" onClick={() => updateQuantity(1)}>
                                    <i className="fas fa-plus"></i>
                                </button>
                            </div>

                            {/* Add to Cart */}
                            <button
                                type="button"
                                onClick={() => addToCart(false)}
                                disabled={isCartLoading}
                                className={`flex-grow flex items-center justify-center space-x-2 ${isCartLoading ? 'bg-pink-600' : 'bg-[#f2b8d1]'} text-white text-base font-semibold py-3 px-6 rounded-lg hover:bg-pink-400 shadow-lg transition-colors transform hover:scale-[1.01]`}
                            >
                                <i className={`fas ${isCartLoading ? 'fa-spinner fa-spin' : 'fa-shopping-bag'} mr-2`}></i>
                                {isCartLoading ? 'Adding...' : cartBtnText}
                            </button>

                            {/* Buy Now */}
                            <button
                                type="button"
                                onClick={buyNow}
                                disabled={isBuyNowLoading}
                                className="flex-grow flex items-center justify-center space-x-2 bg-[#f2b8d1] text-white text-base font-semibold py-3 px-6 rounded-lg hover:bg-pink-400 shadow-lg transition-colors transform hover:scale-[1.01] ml-4"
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
                        <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-pink-400 pb-2 mb-4">Description</h3>
                        <p className="text-gray-700 leading-relaxed">{product.description}</p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-pink-400 pb-2 mb-4">Shipping Info</h3>
                        <p className="text-gray-700 leading-relaxed">
                            Standard shipping takes 3-5 business days. Free shipping on orders over Rs. 3000.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProductDetail;
