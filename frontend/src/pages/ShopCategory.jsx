import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { allProducts } from '../data/allProducts';

/**
 * ShopCategory Component
 * 
 * Displays products filtered by Category OR Skin Concern.
 * NOW FETCHES FROM DATABASE and merges with static data!
 * 
 * Props:
 * - category: string (e.g., "Serum")
 * - concern: string (e.g., "Acne")
 * - bannerImage: string (URL for banner)
 */
const ShopCategory = ({ category, concern, bannerImage }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAndMergeProducts = async () => {
            setLoading(true);
            try {
                console.log(`🔍 Fetching products for category: ${category}, concern: ${concern}`);

                // Fetch products from database
                const res = await fetch('http://localhost:5000/api/products');
                let dbProducts = [];
                if (res.ok) {
                    dbProducts = await res.json();
                    console.log('✅ Fetched products from database:', dbProducts.length);
                } else {
                    console.error('❌ Failed to fetch products. Status:', res.status);
                }

                // Transform database products to match allProducts format
                const transformedDbProducts = dbProducts.map(p => ({
                    id: p._id, // Use MongoDB _id
                    mongoId: p._id, // Flag to identify as database product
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

                // Merge: Database products + Static products (avoid duplicates by name)
                const staticProductNames = allProducts.map(p => p.name.toLowerCase());
                const uniqueDbProducts = transformedDbProducts.filter(
                    dbP => !staticProductNames.includes(dbP.name.toLowerCase())
                );

                const combinedProducts = [...uniqueDbProducts, ...allProducts];
                console.log('📦 Combined products before filtering:', combinedProducts.length);

                // Filter by category or concern
                let filtered = [];
                if (category) {
                    filtered = combinedProducts.filter(p =>
                        p.category && p.category.toLowerCase() === category.toLowerCase()
                    );
                    console.log(`✨ Products filtered by category "${category}":`, filtered.length);
                } else if (concern) {
                    filtered = combinedProducts.filter(p =>
                        p.concerns && p.concerns.some(c => c.toLowerCase() === concern.toLowerCase())
                    );
                    console.log(`✨ Products filtered by concern "${concern}":`, filtered.length);
                } else {
                    filtered = combinedProducts;
                }

                console.log('Final products to display:', filtered);
                setProducts(filtered);
            } catch (err) {
                console.error('❌ Error fetching products:', err);
                // Fallback to static data only
                let filtered = [];
                if (category) {
                    filtered = allProducts.filter(p =>
                        p.category && p.category.toLowerCase() === category.toLowerCase()
                    );
                } else if (concern) {
                    filtered = allProducts.filter(p =>
                        p.concerns && p.concerns.some(c => c.toLowerCase() === concern.toLowerCase())
                    );
                } else {
                    filtered = allProducts;
                }
                setProducts(filtered);
            } finally {
                setLoading(false);
            }
        };

        fetchAndMergeProducts();
    }, [category, concern]);

    const addToCart = async (product) => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert('Please log in to add items to cart.');
            navigate('/login');
            return;
        }

        // Use MongoDB ID for database products, or the slug id for static products
        const productId = product.mongoId || product.id;

        try {
            console.log(`Adding to cart from ShopCategory: productId=${productId}, quantity=1`);

            const res = await fetch('http://localhost:5000/api/cart/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    productId,
                    quantity: 1,
                    // Include product details for static products that may not be in DB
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

    // Determine the correct link path for a product
    const getProductLink = (product) => {
        // If it's a database product (has mongoId), link to /product/:id
        if (product.mongoId) {
            return `/product/${product.mongoId}`;
        }
        // For static products, use their slug id (existing route)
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
            {/* Banner */}
            {bannerImage && (
                <div className="w-full mt-5">
                    <img src={bannerImage} alt="Category Banner" className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
                </div>
            )}

            {/* Grid */}
            <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 p-0 mt-5 mx-10 pb-10">
                {products.length === 0 ? (
                    <div className="col-span-full text-center py-10 text-gray-500">
                        No products found for {category || concern}.
                    </div>
                ) : (
                    products.map(p => (
                        <div key={p.mongoId || p.id} className="group border rounded-lg p-2 flex flex-col justify-between h-full hover:shadow-lg transition-shadow">
                            <Link to={getProductLink(p)} className="block">
                                <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                                    <img
                                        src={p.image || 'https://placehold.co/300x400'}
                                        alt={p.name}
                                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${p.hoverImage ? 'group-hover:opacity-0' : ''}`}
                                        referrerPolicy="no-referrer"
                                    />
                                    {p.hoverImage && (
                                        <img
                                            src={p.hoverImage}
                                            alt={`${p.name} Hover`}
                                            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
                                            referrerPolicy="no-referrer"
                                        />
                                    )}
                                    {p.salePrice && (
                                        <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md">
                                            Sale
                                        </div>
                                    )}
                                    {/* Database product badge */}
                                    {p.mongoId && (
                                        <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md">
                                            New
                                        </div>
                                    )}
                                </div>
                            </Link>

                            <div className="mt-3 space-y-1">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm lg:text-base font-semibold text-gray-800">{p.name}</span>
                                    {p.salePrice ? (
                                        <span className="text-gray-500 line-through text-xs">Rs.{p.price}</span>
                                    ) : (
                                        <span className="text-gray-900 font-bold text-sm">Rs.{p.price}</span>
                                    )}
                                </div>
                                {p.salePrice && (
                                    <div className="flex justify-between items-center">
                                        <span></span>
                                        <span className="text-red-700 font-bold text-sm">Rs.{p.salePrice}</span>
                                    </div>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => addToCart(p)}
                                className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-400 transition-all hover:scale-[1.02]"
                            >
                                <i className="fa-solid fa-cart-shopping"></i>
                                <span>ADD TO CART</span>
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ShopCategory;
