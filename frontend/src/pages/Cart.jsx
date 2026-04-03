import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Cart Component
 * 
 * Displays cart items with ability to update quantities, remove items, and checkout.
 * Handles both database products and static products.
 */
const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    const userId = localStorage.getItem('userId');

    useEffect(() => {
        if (!userId) {
            navigate('/login');
            return;
        }
        fetchCart();
    }, [userId, navigate]);

    const fetchCart = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/cart/${userId}`);
            if (res.ok) {
                const data = await res.json();
                setCartItems(data);
            }
        } catch (err) {
            console.error('Fetch cart error:', err);
        } finally {
            setLoading(false);
        }
    };

    // Helper to get product details from item (handles both DB and static products)
    const getProductDetails = (item) => {
        if (item.productId && typeof item.productId === 'object') {
            // Database product with populated data
            return {
                id: item.productId._id,
                name: item.productId.productName,
                price: item.productId.price,
                image: item.productId.image || 'https://placehold.co/100x100'
            };
        } else {
            // Static product or unpopulated - use stored details
            return {
                id: item.productId,
                name: item.productName || 'Unknown Product',
                price: item.price || 0,
                image: item.image || 'https://placehold.co/100x100'
            };
        }
    };

    const updateQuantity = async (productId, size, newQuantity) => {
        try {
            const res = await fetch('http://localhost:5000/api/cart/update', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, productId, size, quantity: newQuantity })
            });
            if (res.ok) fetchCart();
        } catch (err) {
            console.error('Update quantity error:', err);
        }
    };

    const removeItem = async (productId, size) => {
        try {
            const res = await fetch('http://localhost:5000/api/cart/update', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, productId, size, quantity: 0 })
            });
            if (res.ok) fetchCart();
        } catch (err) {
            console.error('Remove item error:', err);
        }
    };

    const handleCheckout = async () => {
        setIsCheckingOut(true);
        try {
            const res = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, totalAmount: total })
            });

            if (res.ok) {
                const orderData = await res.json();
                alert('Order Placed Successfully! Order ID: ' + orderData.orderId);
                setCartItems([]); // Clear local state
                navigate('/home');
            } else {
                const data = await res.json();
                alert('Failed to place order: ' + (data.message || 'Unknown error'));
            }
        } catch (err) {
            console.error('Checkout error:', err);
            alert('Error processing order. Please try again.');
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[50vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-400"></div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center p-10 text-center">
                <i className="fas fa-shopping-bag text-6xl text-gray-300 mb-4"></i>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Cart is Empty</h2>
                <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
                <button
                    onClick={() => navigate('/home')}
                    className="bg-[#f2b8d1] text-white px-8 py-3 rounded-lg font-semibold hover:bg-pink-400 transition-all shadow-lg"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    const total = cartItems.reduce((acc, item) => {
        const product = getProductDetails(item);
        return acc + (product.price * item.quantity);
    }, 0);

    return (
        <div className="max-w-4xl mx-auto p-5 md:p-10">
            <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
                <i className="fas fa-shopping-cart mr-3 text-pink-400"></i>
                Your Shopping Cart
            </h1>

            <div className="bg-white shadow-lg rounded-xl overflow-hidden">
                {cartItems.map((item, index) => {
                    const product = getProductDetails(item);
                    return (
                        <div key={index} className="flex items-center border-b p-4 last:border-b-0 gap-4 hover:bg-gray-50 transition-colors">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-20 h-20 object-cover rounded-lg shadow-sm"
                                referrerPolicy="no-referrer"
                            />

                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
                                <p className="text-gray-500 text-sm">Size: {item.size || 'Standard'}</p>
                                <p className="text-pink-500 font-bold">Rs. {product.price?.toLocaleString()}</p>
                            </div>

                            <div className="flex items-center gap-2 border rounded-lg overflow-hidden">
                                <button
                                    onClick={() => updateQuantity(product.id, item.size, Math.max(0, item.quantity - 1))}
                                    className="px-3 py-2 text-gray-600 bg-gray-50 hover:bg-gray-200 transition"
                                >
                                    <i className="fas fa-minus"></i>
                                </button>
                                <span className="px-3 font-semibold">{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(product.id, item.size, item.quantity + 1)}
                                    className="px-3 py-2 text-gray-600 bg-gray-50 hover:bg-gray-200 transition"
                                >
                                    <i className="fas fa-plus"></i>
                                </button>
                            </div>

                            <button
                                onClick={() => removeItem(product.id, item.size)}
                                className="text-red-500 hover:text-red-700 p-2 transition-colors"
                            >
                                <i className="fas fa-trash text-lg"></i>
                            </button>
                        </div>
                    );
                })}

                <div className="p-6 bg-gradient-to-r from-pink-50 to-white flex flex-wrap justify-between items-center gap-4">
                    <div>
                        <p className="text-gray-500 text-sm">{cartItems.length} item(s) in cart</p>
                        <div className="text-2xl font-bold text-gray-800">Total: Rs. {total.toLocaleString()}</div>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={isCheckingOut}
                        className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-green-500 transition-all transform hover:scale-[1.02] flex items-center gap-2"
                    >
                        <i className={`fas ${isCheckingOut ? 'fa-spinner fa-spin' : 'fa-credit-card'}`}></i>
                        {isCheckingOut ? 'Processing...' : 'Checkout'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
