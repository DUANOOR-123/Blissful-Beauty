import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/**
 * Login Page
 * 
 * Replicates login.html logic.
 * Authenticates user vs /api/users/login and redirects to Home.
 */
const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            email: formData.email.toLowerCase().trim(),
            password: formData.password.trim()
        };

        try {
            const response = await fetch('http://localhost:5000/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });

            const result = await response.json();

            if (response.ok) {
                // Store session data
                localStorage.setItem('userId', result._id);
                localStorage.setItem('userEmail', result.email);
                localStorage.setItem('userName', result.fullName);

                alert('Login successful!');
                navigate('/home');
            } else {
                alert(result.message || 'Login failed');
            }
        } catch (error) {
            console.error('Login Error:', error);
            alert('Something went wrong. Is the backend server running?');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[#fdf1ea] via-[#fbe3d0] to-[#f5c6b1] font-sans">
            {/* Decorative blurred circles */}
            <div className="absolute top-24 left-16 w-48 h-48 rounded-full bg-gradient-to-tr from-[#f6bba7] via-[#f9d2c3] to-[#fde2d0] opacity-60 blur-xl"></div>
            <div className="absolute bottom-40 right-20 w-56 h-56 rounded-full bg-gradient-to-tr from-[#f9c8b7] via-[#fbe0d2] to-[#fdf1ea] opacity-60 blur-xl"></div>

            {/* Inner Form Box */}
            <div className="relative z-10 bg-[#fffaf8]/70 backdrop-blur-md p-10 rounded-2xl shadow-lg w-96 border border-[#f9d2c3]">

                <header className="text-center mb-5">
                    <h1 className="text-3xl font-bold text-[#d97a6b]">Login</h1>
                    <p className="text-sm text-[#c98b7b]">Welcome back!</p>
                </header>

                <main>
                    <form onSubmit={handleSubmit}>
                        {/* Email */}
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-[#a76358] text-sm mb-1 font-medium">Email</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="bint.ey.noor@gmail.com"
                                required
                                className="w-full p-2 border-2 border-[#f3c4b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#f5b8a2]"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Password */}
                        <div className="mb-6">
                            <label htmlFor="password" className="block text-[#a76358] text-sm mb-1 font-medium">Password</label>
                            <input
                                type="password"
                                id="password"
                                placeholder="Enter your password"
                                required
                                className="w-full p-2 border-2 border-[#f3c4b5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#f5b8a2]"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Submit Button */}
                        <div>
                            <input
                                type="submit"
                                value="Login"
                                className="w-full bg-[#f3b8a1] hover:bg-[#e6a996] text-white font-semibold py-2 rounded-md cursor-pointer transition-all duration-300 shadow-sm"
                            />
                        </div>
                    </form>
                </main>

                <footer className="mt-6 text-center">
                    <p className="text-[#a76358] text-sm">
                        Don't have an account? <Link to="/" className="text-[#d97a6b] hover:text-[#c96c5e] font-medium">Sign up</Link>
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default Login;
