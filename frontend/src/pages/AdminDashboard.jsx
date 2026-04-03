import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * AdminDashboard Component
 * 
 * Manage products (CRUD).
 * Secure: Checks for adminId in localStorage.
 */
const AdminDashboard = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({
        productName: '',
        price: '',
        category: '',
        concerns: [],
        image: '',
        description: ''
    });
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem('adminId')) {
            navigate('/admin/login');
            return;
        }
        fetchProducts();
    }, [navigate]);

    const fetchProducts = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/products');
            if (res.ok) {
                const data = await res.json();
                setProducts(data.reverse()); // Latest first
            }
        } catch (err) {
            console.error(err);
            alert("Error loading products");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminId');
        navigate('/admin/login');
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/admin/products/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setProducts(products.filter(p => p._id !== id));
            } else {
                alert("Failed to delete");
            }
        } catch (err) {
            console.error(err);
            alert("Delete error");
        }
    };

    const openModal = (product = null) => {
        if (product) {
            setEditId(product._id);
            setFormData({
                productName: product.productName,
                price: product.price,
                category: product.category || '',
                concerns: product.concerns || [],
                image: product.image || '',
                description: product.description || ''
            });
        } else {
            setEditId(null);
            setFormData({
                productName: '',
                price: '',
                category: '',
                concerns: [],
                image: '',
                description: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        const payload = {
            ...formData,
            price: Number(formData.price)
        };

        const method = editId ? 'PUT' : 'POST';
        const url = editId
            ? `http://localhost:5000/api/admin/products/${editId}`
            : 'http://localhost:5000/api/admin/products';

        try {
            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setIsModalOpen(false);
                fetchProducts();
            } else {
                const err = await res.json();
                alert(err.message || "Operation failed");
            }
        } catch (error) {
            console.error(error);
            alert("Save error");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="bg-gray-50 font-poppins text-gray-800 min-h-screen">
            {/* Navbar */}
            <nav className="bg-[#f2b8d1] shadow-md p-4 flex justify-between items-center text-white sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <i className="fas fa-crown text-2xl"></i>
                    <h1 className="text-xl font-bold tracking-wide">Blissful Admin</h1>
                </div>
                <button onClick={handleLogout} className="bg-white text-[#f2b8d1] px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-sm text-sm">
                    <i className="fas fa-sign-out-alt mr-1"></i> Logout
                </button>
            </nav>

            <div className="max-w-7xl mx-auto p-6 md:p-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">Product Management</h2>
                        <p className="text-gray-500 mt-1">Manage your store's inventory</p>
                    </div>
                    <button onClick={() => openModal()} className="bg-[#f2b8d1] text-white px-6 py-3 rounded-lg shadow-md hover:bg-pink-400 transition transform hover:scale-105 flex items-center">
                        <i className="fas fa-plus mr-2"></i> Add New Product
                    </button>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-[#f2b8d1]/10 text-gray-700 uppercase text-xs font-bold tracking-wider">
                                <tr>
                                    <th className="p-5 border-b">Image</th>
                                    <th className="p-5 border-b">Product Name</th>
                                    <th className="p-5 border-b">Category</th>
                                    <th className="p-5 border-b">Price (Rs)</th>
                                    <th className="p-5 border-b text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {loading ? (
                                    <tr><td colSpan="5" className="p-5 text-center">Loading...</td></tr>
                                ) : products.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-12 text-center text-gray-500">
                                            <i className="fas fa-box-open text-4xl text-gray-300 mb-3"></i>
                                            <p>No products found.</p>
                                        </td>
                                    </tr>
                                ) : (
                                    products.map(p => (
                                        <tr key={p._id} className="border-b last:border-none hover:bg-gray-50 transition-colors">
                                            <td className="p-5">
                                                <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-100 flex items-center justify-center">
                                                    <img src={p.image || 'https://placehold.co/100x100?text=No+Img'} alt={p.productName} className="w-full h-full object-cover" />
                                                </div>
                                            </td>
                                            <td className="p-5 font-semibold text-gray-800">{p.productName}</td>
                                            <td className="p-5">
                                                <span className="bg-pink-100 text-[#f2b8d1] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-pink-200">
                                                    {p.category || 'General'}
                                                </span>
                                            </td>
                                            <td className="p-5 font-medium">Rs. {p.price}</td>
                                            <td className="p-5 text-center">
                                                <div className="flex justify-center space-x-3">
                                                    <button onClick={() => openModal(p)} className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 hover:bg-blue-100 hover:text-blue-600 transition flex items-center justify-center" title="Edit">
                                                        <i className="fas fa-edit text-sm"></i>
                                                    </button>
                                                    <button onClick={() => handleDelete(p._id)} className="w-8 h-8 rounded-full bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 transition flex items-center justify-center" title="Delete">
                                                        <i className="fas fa-trash text-sm"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm transition-opacity duration-300 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-8 relative transform transition-all scale-100">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors p-2">
                            <i className="fas fa-times text-xl"></i>
                        </button>

                        <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">{editId ? 'Edit Product' : 'Add Product'}</h3>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Product Name</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#f2b8d1] focus:border-transparent transition-shadow" required placeholder="e.g. Acme Serum" value={formData.productName} onChange={e => setFormData({ ...formData, productName: e.target.value })} />
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Price (Rs)</label>
                                    <input type="number" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#f2b8d1] focus:border-transparent transition-shadow" required placeholder="0.00" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                                    <select className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#f2b8d1] focus:border-transparent bg-white" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                        <option value="">Select Category</option>
                                        <option value="Serum">Serum</option>
                                        <option value="Toner">Toner</option>
                                        <option value="Moisturiser">Moisturiser</option>
                                        <option value="Cleanser">Cleanser</option>
                                        <option value="Sunscreen">Sunscreen</option>
                                        <option value="Bundle">Bundle</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Skin Concerns (Select all that apply)</label>
                                <div className="grid grid-cols-2 gap-2 border border-gray-300 rounded-lg p-3 bg-gray-50">
                                    {[
                                        "Breakouts & Acne",
                                        "Dullness & Uneven Tone",
                                        "Dark Spots & Discoloration",
                                        "Dehydration & Dryness",
                                        "Texture, Pores & Oily Skin",
                                        "Healthy Aging",
                                        "Makeup Removing & Deep Cleaning",
                                        "Sun Protection"
                                    ].map(concern => (
                                        <label key={concern} className="flex items-center space-x-2 text-sm cursor-pointer hover:bg-white p-2 rounded transition">
                                            <input
                                                type="checkbox"
                                                checked={formData.concerns.includes(concern)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setFormData({ ...formData, concerns: [...formData.concerns, concern] });
                                                    } else {
                                                        setFormData({ ...formData, concerns: formData.concerns.filter(c => c !== concern) });
                                                    }
                                                }}
                                                className="w-4 h-4 text-[#f2b8d1] border-gray-300 rounded focus:ring-[#f2b8d1]"
                                            />
                                            <span className="text-gray-700">{concern}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Image URL</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#f2b8d1] focus:border-transparent transition-shadow" placeholder="https://example.com/image.jpg" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                                <textarea className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#f2b8d1] focus:border-transparent transition-shadow" rows="4" placeholder="Enter product details..." value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}></textarea>
                            </div>

                            <button type="submit" className="w-full bg-[#f2b8d1] text-white font-bold py-3 rounded-lg hover:bg-pink-400 shadow-md transition-all transform active:scale-95 flex justify-center items-center" disabled={isSaving}>
                                <span>{isSaving ? 'Saving...' : 'Save Product'}</span>
                                {!isSaving && <i className="fas fa-save ml-2"></i>}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
