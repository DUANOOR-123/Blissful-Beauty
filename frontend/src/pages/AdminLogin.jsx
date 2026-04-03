import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * AdminLogin Component
 * 
 * Secure login for administrators.
 * Endpoint: /api/admin/login
 */
const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('http://localhost:5000/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('adminId', data.adminId);
                navigate('/admin/dashboard');
            } else {
                setError(data.message || 'Invalid credentials');
            }
        } catch (err) {
            console.error(err);
            setError('Server connection error.');
        }
    };

    return (
        <div className="bg-gray-50 flex items-center justify-center h-screen font-poppins">
            <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
                    <p className="text-gray-500 mt-2">Please login to your admin dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Username</label>
                        <input
                            type="text"
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#f2b8d1] focus:border-transparent transition-all"
                            placeholder="Enter admin username"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-2">Password</label>
                        <input
                            type="password"
                            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#f2b8d1] focus:border-transparent transition-all"
                            placeholder="Enter password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#f2b8d1] text-white font-bold py-3.5 rounded-lg hover:bg-pink-400 shadow-lg transition-all transform hover:scale-[1.02] active:scale-95"
                    >
                        Login
                    </button>
                </form>

                {error && (
                    <p className="text-red-500 text-center mt-6 bg-red-50 p-3 rounded-lg text-sm border border-red-100">{error}</p>
                )}
            </div>
        </div>
    );
};

export default AdminLogin;
