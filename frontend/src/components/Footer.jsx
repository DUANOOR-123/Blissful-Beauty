import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer Component
 * 
 * Renders the site footer with:
 * - Newsletter signup form.
 * - Quick links (Home, Shop, About, Contact).
 * - User Info links (Privacy, Terms, Policies).
 * - Contact Info (Address, Phone, Email).
 * - Responsive Accordion views for Mobile vs Static Lists for Desktop.
 */
const Footer = () => {
    return (
        <footer className="bg-[#f2b8d1] pt-16">
            <div className="container mx-auto px-6 lg:px-12">

                {/* Newsletter Signup Section */}
                <div className="max-w-xl mx-auto text-center pb-12 lg:pb-20">
                    <h3 className="text-xl font-bold font-poppins tracking-widest uppercase mb-2 text-white">GET LATEST STORIES</h3>
                    <p className="text-lg font-poppins text-white font-light mb-8">
                        Share store details, promotions, or brand content with your customers.
                    </p>
                    <form className="flex justify-center flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-2">
                        <input type="email" placeholder="Enter your email address" aria-label="Enter your email address"
                            className="w-full sm:w-80 p-4 border border-gray-300 rounded-none focus:outline-none focus:ring-0 text-sm placeholder-gray-500" />
                        <button type="submit"
                            className="w-full sm:w-28 p-4 bg-black text-white font-semibold text-sm rounded-none tracking-widest hover:bg-gray-800 transition duration-150">
                            SUBMIT
                        </button>
                    </form>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-10 pb-16 lg:pb-20 border-t border-pink-400/30">

                    {/* Column 1: Logo */}
                    <div className="lg:col-span-1 flex flex-col items-start lg:items-start order-1 lg:order-1 col-span-full md:col-span-1">
                        <img
                            src="https://shopblissfulbeauty.com/cdn/shop/files/LOGO_420x.png?v=1732087575"
                            alt="Blissful Beauty Logo"
                            className="w-24 h-auto mb-2"
                            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/96x96/f2b8d1/4a4a4a?text=BLISSFUL+LOGO' }}
                        />
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="lg:col-span-1 order-2 lg:order-2 col-span-full md:col-span-1">
                        {/* Mobile Accordion */}
                        <div className="md:hidden">
                            <details>
                                <summary className="py-4 border-b border-pink-400/30 cursor-pointer flex justify-between items-center list-none">
                                    <h4 className="text-white font-bold font-poppins tracking-widest uppercase">QUICK LINKS</h4>
                                    <i className="fa-solid fa-plus text-white transition-transform duration-300"></i>
                                </summary>
                                <div className="pb-4 pt-1">
                                    <ul className="space-y-3 text-white text-sm">
                                        <li><Link to="/home" className="hover:text-black transition">Home</Link></li>
                                        <li><Link to="/shopall" className="hover:text-black transition">Shop All</Link></li>
                                        <li><Link to="/about" className="hover:text-black transition">About Us</Link></li>
                                        <li><Link to="/contact" className="hover:text-black transition">Contact Us</Link></li>
                                    </ul>
                                </div>
                            </details>
                        </div>
                        {/* Desktop Static */}
                        <div className="hidden md:block">
                            <h4 className="text-white font-bold font-poppins tracking-widest uppercase mb-4">QUICK LINKS</h4>
                            <div className="pb-4 pt-1 lg:pt-0">
                                <ul className="space-y-3 text-white text-sm">
                                    <li><Link to="/home" className="hover:text-black transition">Home</Link></li>
                                    <li><Link to="/shopall" className="hover:text-black transition">Shop All</Link></li>
                                    <li><Link to="/about" className="hover:text-black transition">About Us</Link></li>
                                    <li><Link to="/contact" className="hover:text-black transition">Contact Us</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Column 3: User Info */}
                    <div className="lg:col-span-1 order-3 lg:order-3 col-span-full md:col-span-1">
                        {/* Mobile Accordion */}
                        <div className="md:hidden">
                            <details>
                                <summary className="py-4 border-b border-pink-400/30 cursor-pointer flex justify-between items-center list-none">
                                    <h4 className="text-white font-poppins font-bold tracking-widest uppercase">USER INFO</h4>
                                    <i className="fa-solid fa-plus text-white transition-transform duration-300"></i>
                                </summary>
                                <div className="pb-4 pt-1">
                                    <ul className="space-y-3 text-white text-sm">
                                        <li><Link to="#" className="hover:text-black transition">Privacy Policy</Link></li>
                                        <li><Link to="#" className="hover:text-black transition">Terms Of Service</Link></li>
                                        <li><Link to="#" className="hover:text-black transition">Refund Policy</Link></li>
                                        <li><Link to="#" className="hover:text-black transition">Shipping Policy</Link></li>
                                    </ul>
                                </div>
                            </details>
                        </div>
                        {/* Desktop Static */}
                        <div className="hidden md:block">
                            <h4 className="text-white font-poppins font-bold tracking-widest uppercase mb-4">USER INFO</h4>
                            <div className="pb-4 pt-1 lg:pt-0">
                                <ul className="space-y-3 text-white text-sm">
                                    <li><Link to="#" className="hover:text-black transition">Privacy Policy</Link></li>
                                    <li><Link to="#" className="hover:text-black transition">Terms Of Service</Link></li>
                                    <li><Link to="#" className="hover:text-black transition">Refund Policy</Link></li>
                                    <li><Link to="#" className="hover:text-black transition">Shipping Policy</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="lg:col-span-1 order-4 lg:order-4 col-span-full md:col-span-1">
                        <div className="py-4 border-b border-pink-400/30 lg:border-none">
                            <h4 className="text-white font-poppins font-bold tracking-widest uppercase mb-4">CONTACT INFO</h4>
                            <ul className="space-y-4 text-white font-poppins text-sm">
                                <li className="flex items-start">
                                    <i className="fa-solid fa-location-dot w-4 h-4 mr-3 mt-1"></i>
                                    <span>Lahore, Pakistan</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fa-solid fa-phone w-4 h-4 mr-3 mt-1"></i>
                                    <span>+92 333 1371383</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fa-solid fa-envelope w-4 h-4 mr-3 mt-1"></i>
                                    <span>blissfulbeautypakistan@gmail.com</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="border-t border-pink-400/30 pt-8 pb-4">
                    <div className="flex justify-center space-x-4 mb-4">
                        <a href="https://api.whatsapp.com/send/?phone=%2B923331371383&text&type=phone_number&app_absent=0" target="_blank" rel="noreferrer">
                            <img src="https://cdn.shopify.com/s/files/1/0721/8639/6974/files/whatsapp.png?v=1732087575" alt="WhatsApp" className="w-6 h-6" />
                        </a>
                        <a href="https://www.facebook.com/blissfulbeautypakistan?mibextid=ZbWKwL" target="_blank" rel="noreferrer">
                            <img src="https://cdn.shopify.com/s/files/1/0721/8639/6974/files/facebook.png?v=1732087575" alt="Facebook" className="w-6 h-6" />
                        </a>
                        <a href="https://www.instagram.com/blissfulbeautypakistan/" target="_blank" rel="noreferrer">
                            <img src="https://cdn.shopify.com/s/files/1/0721/8639/6974/files/Insta.png?v=1732087575" alt="Instagram" className="w-6 h-6" />
                        </a>
                    </div>
                    <p className="text-xs text-white font-poppins text-center pb-4">
                        "Designed & Developed By Potato Logics"
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
