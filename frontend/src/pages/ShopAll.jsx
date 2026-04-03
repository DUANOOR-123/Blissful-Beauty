import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { allProducts } from '../data/allProducts';

/**
 * ShopAll Component
 * 
 * Displays a grid of ALL products available in the store.
 * NOW FETCHES FROM DATABASE and merges with static data!
 */
const ShopAll = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAndMergeProducts = async () => {
            setLoading(true);
            try {
                console.log('🔍 Fetching products from API...');

                // Fetch products from database
                const res = await fetch('http://localhost:5000/api/products');
                let dbProducts = [];
                if (res.ok) {
                    dbProducts = await res.json();
                    console.log('✅ Fetched products from database:', dbProducts.length);
                    console.log('Database products:', dbProducts);
                } else {
                    console.error('❌ Failed to fetch products. Status:', res.status);
                }

                // Transform database products to match allProducts format
                const transformedDbProducts = dbProducts.map(p => ({
                    id: p._id,
                    mongoId: p._id,
                    name: p.productName,
                    price: typeof p.price === 'number' ? p.price.toLocaleString('en-PK') + '.00' : p.price,
                    rawPrice: p.price,
                    salePrice: null,
                    image: p.image || 'https://placehold.co/300x400',
                    hoverImage: null,
                    category: p.category || 'Other',
                    concerns: p.concerns || [],
                    description: p.description
                }));

                console.log('🔄 Transformed DB products:', transformedDbProducts.length);

                // Merge: Database products + Static products (avoid duplicates by name)
                const staticProductNames = allProducts.map(p => p.name.toLowerCase());
                const uniqueDbProducts = transformedDbProducts.filter(
                    dbP => !staticProductNames.includes(dbP.name.toLowerCase())
                );

                console.log('📦 Static products:', allProducts.length);
                console.log('🆕 Unique DB products (after filtering):', uniqueDbProducts.length);

                const combinedProducts = [...uniqueDbProducts, ...allProducts];
                console.log('✨ Total combined products:', combinedProducts.length);
                console.log('Combined products:', combinedProducts);

                setProducts(combinedProducts);
            } catch (err) {
                console.error('❌ Error fetching products:', err);
                // Fallback to static data only
                setProducts(allProducts);
            } finally {
                setLoading(false);
            }
        };

        fetchAndMergeProducts();
    }, []);

    const addToCart = async (product) => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert('Please log in to add items to cart.');
            navigate('/login');
            return;
        }

        const productId = product.mongoId || product.id;

        try {
            console.log(`Adding to cart from ShopAll: productId=${productId}, quantity=1`);

            const res = await fetch('http://localhost:5000/api/cart/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    productId,
                    quantity: 1,
                    productName: product.name,
                    price: product.rawPrice || parseFloat(product.price.replace(/,/g, '')),
                    image: product.image
                })
            });

            if (res.ok) {
                alert('Item added to cart!');
            } else {
                const data = await res.json();
                alert(data.message || 'Failed to add to cart.');
            }
        } catch (err) {
            console.error('Add to cart error:', err);
            alert('Error adding to cart. Please try again.');
        }
    };

    const getProductLink = (product) => {
        if (product.mongoId) {
            return `/product/${product.mongoId}`;
        }
        return `/${product.id}`;
    };

    if (loading) {
        return (
            <div className="w-full bg-white min-h-[50vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-400"></div>
            </div>
        );
    }

    return (
        <div className="w-full bg-white">


            {/* Product Grid */}
            <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 p-0 mt-4 mx-6 sm:mx-10 pb-16">
                {products.map(p => (
                    <div key={p.mongoId || p.id} className="group border rounded-lg p-2 flex flex-col justify-between h-full hover:shadow-lg transition-shadow duration-300">
                        <Link to={getProductLink(p)} className="block">
                            <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                                {/* Sale Badge */}
                                {p.salePrice && (
                                    <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                        Sale
                                    </div>
                                )}
                                {/* Database product badge */}
                                {p.mongoId && (
                                    <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                        New
                                    </div>
                                )}
                                {/* Primary Image */}
                                <img
                                    src={p.image || 'https://placehold.co/300x400'}
                                    alt={p.name}
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${p.hoverImage ? 'group-hover:opacity-0' : 'group-hover:scale-105 transform'}`}
                                    referrerPolicy="no-referrer"
                                />
                                {/* Hover Image */}
                                {p.hoverImage && (
                                    <img
                                        src={p.hoverImage}
                                        alt={`${p.name} Hover`}
                                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
                                        referrerPolicy="no-referrer"
                                    />
                                )}
                            </div>
                        </Link>

                        {/* Product Info */}
                        <div className="mt-3 space-y-1">
                            <div className="flex justify-between items-start">
                                <span className="text-sm lg:text-base font-semibold text-gray-800 line-clamp-2 min-h-[2.5rem]">{p.name}</span>
                                {p.salePrice ? (
                                    <span className="text-gray-500 line-through text-xs whitespace-nowrap ml-2">Rs.{p.price}</span>
                                ) : (
                                    <span className="text-gray-900 font-bold text-sm whitespace-nowrap ml-2">Rs.{p.price}</span>
                                )}
                            </div>
                            {p.salePrice && (
                                <div className="flex justify-end items-center">
                                    <span className="text-red-700 font-bold text-sm">Rs.{p.salePrice}</span>
                                </div>
                            )}
                        </div>

                        {/* Add to Cart Button */}
                        <button
                            type="button"
                            onClick={() => addToCart(p)}
                            className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-400 transition-all duration-200 rounded-b-md hover:scale-[1.02]"
                        >
                            <i className="fa-solid fa-cart-shopping"></i>
                            <span>ADD TO CART</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShopAll;
