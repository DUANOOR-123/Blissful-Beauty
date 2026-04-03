import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Navbar Component
 * 
 * This component renders the navigation bar for the website.
 * It includes:
 * 1. Top Navbar for large screens (Social icons, promotion text, search).
 * 2. Secondary Navbar for large screens (Main links).
 * 3. Mobile Navigation with Sidebar Toggles (Menu, Category, Skin Concern, Search, Cart).
 * 
 * logic:
 * - Uses Tailwind CSS 'peer' class and checkboxes for pure CSS toggle functionality (Mobile Sidebars).
 * - React Router 'Link' is used for internal navigation to prevent page reloads.
 */
const Navbar = () => {
    return (
        <>
            {/* Navbar for Large Screens */}
            <nav className="hidden lg:flex items-center justify-between bg-[#f2b8d1] py-5">
                {/* Social Icons */}
                <div className="flex items-center space-x-5 ml-5">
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

                {/* Middle Text */}
                <div>
                    <h2 className="font-poppins text-lg text-white">Flat 15% OFF ON BUNDLES</h2>
                </div>

                {/* Search Bar */}
                <div className="w-54 mr-5">
                    <div className="relative">
                        <input type="text" placeholder="Search..." className="w-full rounded-full border border-gray-300 bg-white py-2 pl-4 pr-10 text-sm text-gray-800 focus:border-gray-500 focus:ring-2 focus:ring-gray-500 outline-none" />
                        <button type="submit" className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600">
                            <i className="fa-solid fa-magnifying-glass text-gray-400"></i>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Navbar for Small & Medium Screens */}
            <nav className="flex lg:hidden items-center justify-center bg-[#f2b8d1] py-3">
                <h2 className="font-poppins text-sm text-white">Flat 50% OFF</h2>
            </nav>

            {/* Main Navbar (Mobile Only Container) */}
            <div className="relative">

                {/* ========== MENU TOGGLE ========== */}
                <input type="checkbox" id="menu-toggle" className="hidden peer/menu" />

                {/* ========== Category TOGGLE ========== */}
                <input type="checkbox" id="category-toggle" className="hidden peer/category" />

                {/* ========== Skin TOGGLE ========== */}
                <input type="checkbox" id="skin-toggle" className="hidden peer/skin" />

                {/* ========== SEARCH TOGGLE ========== */}
                <input type="checkbox" id="search-toggle" className="hidden peer/search" />

                {/* ========== SHOPPING TOGGLE ========== */}
                <input type="checkbox" id="shopping-toggle" className="hidden peer/shopping" />


                {/* ================== OVERLAYS ================== */}
                {/* Overlay for menu */}
                <label htmlFor="menu-toggle" className="fixed inset-0 bg-black bg-opacity-30 hidden peer-checked/menu:block z-40"></label>
                {/* Overlay for search */}
                <label htmlFor="search-toggle" className="fixed inset-0 bg-black bg-opacity-30 hidden peer-checked/search:block z-40"></label>
                {/* Overlay for shopping */}
                <label htmlFor="shopping-toggle" className="fixed inset-0 bg-black bg-opacity-30 hidden peer-checked/shopping:block z-40"></label>
                {/* Overlay for category */}
                <label htmlFor="category-toggle" className="fixed inset-0 bg-black bg-opacity-40 hidden peer-checked/category:block z-50"></label>
                {/* Overlay for skin */}
                <label htmlFor="skin-toggle" className="fixed inset-0 bg-black bg-opacity-40 hidden peer-checked/skin:block z-50"></label>


                {/* Top Navbar (Mobile Visible) */}
                <div className="lg:hidden flex items-center justify-between mt-[15px] mx-5 z-30 relative">

                    {/* Menu Icon */}
                    <label htmlFor="menu-toggle" className="cursor-pointer">
                        <i className="fa-solid fa-bars text-2xl"></i>
                    </label>

                    {/* Logo */}
                    <div>
                        <img src="https://shopblissfulbeauty.com/cdn/shop/files/FINAL_LOGO_T_2-01_1.png?v=1731915868&width=300" alt="Blissful Logo" className="w-24 h-24" />
                    </div>

                    {/* Search + Cart + Admin */}
                    <div className="flex items-center space-x-8">
                        {/* Search Icon */}
                        <label htmlFor="search-toggle" className="cursor-pointer">
                            <i className="fa-solid fa-magnifying-glass text-2xl"></i>
                        </label>
                        {/* Cart Icon */}
                        <Link to="/cart" className="cursor-pointer">
                            <i className="fa-solid fa-bag-shopping text-2xl"></i>
                        </Link>
                        {/* Admin Icon (Mobile) */}
                        <Link to="/admin/login" className="cursor-pointer">
                            <i className="fa-solid fa-lock text-2xl"></i>
                        </Link>
                    </div>
                </div>


                {/* ========== SIDEBAR MENU ========== */}
                <ul className="fixed top-0 left-0 w-80 h-full bg-white shadow-lg transform -translate-x-full peer-checked/menu:translate-x-0 transition-transform z-50 p-5 space-y-3">
                    <li className="py-2 text-lg text-black">Menu</li>
                    <li>
                        <Link to="/home" className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg block text-center">Home</Link>
                    </li>
                    <li>
                        <Link to="/shopall" className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg block text-center">Shop All</Link>
                    </li>
                    <li>
                        <label htmlFor="category-toggle" className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg flex justify-between items-center cursor-pointer">
                            <span>Shop by Category</span><span>→</span>
                        </label>
                    </li>
                    <li>
                        <label htmlFor="skin-toggle" className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg flex justify-between items-center cursor-pointer">
                            <span>Shop by Skin Concern</span><span>→</span>
                        </label>
                    </li>
                    <li>
                        <Link to="/bundles" className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg block text-center">Bundles</Link>
                    </li>
                    <li>
                        <Link to="/about" className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg block text-center">About Us</Link>
                    </li>
                    <li>
                        <Link to="/contact" className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg block text-center">Contact Us</Link>
                    </li>
                    <hr />
                    <li>
                        <Link to="/" className="flex items-center space-x-2">
                            <i className="fa-regular fa-circle-user"></i>
                            <span>Sign In</span>
                        </Link>
                    </li>

                    <li>
                        <Link to="/" className="flex items-center space-x-2">
                            <i className="fa-solid fa-user-plus"></i>
                            <span>Create an Account</span>
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/login" className="flex items-center space-x-2">
                            <i className="fa-solid fa-lock"></i>
                            <span>Admin Panel</span>
                        </Link>
                    </li>
                    <hr />
                    <li className="flex items-center space-x-2"><i className="fa-regular fa-heart"></i><span>My Wish List</span></li>
                </ul>


                {/* ========== SIDEBAR CATEGORY ========== */}
                <aside className="fixed top-0 left-0 w-80 h-full bg-white shadow-lg transform -translate-x-full peer-checked/category:translate-x-0 transition-transform z-[60] p-5 overflow-auto">
                    <div className="flex items-center justify-start mb-4 gap-4">
                        <label htmlFor="category-toggle" className="cursor-pointer text-xl font-bold">Shop by Category</label>
                        <h2 className="text-lg text-white hover:underline font-bold">Shop by Category</h2>
                    </div>
                    <hr />
                    <nav className="space-y-2">
                        <Link to="/toners" className="block px-4 py-2 hover:underline bg-white text-black">Toners</Link>
                        <hr />
                        <Link to="/serums" className="block px-4 py-2 hover:underline bg-white text-black">Serums</Link>
                        <hr />
                        <Link to="/mosturisers" className="block px-4 py-2 hover:underline bg-white text-black">Moisturisers</Link>
                        <hr />
                        <Link to="/cleansers" className="block px-4 py-2 hover:underline bg-white text-black">Cleansers</Link>
                        <hr />
                        <Link to="/sunscreens" className="block px-4 py-2 hover:underline bg-white text-black">Sunscreen</Link>
                        <hr />
                    </nav>
                </aside>


                {/* ========== SIDEBAR SKIN ========== */}
                <aside className="fixed top-0 left-0 bg-white w-80 h-full shadow-lg transform -translate-x-full peer-checked/skin:translate-x-0 transition-transform z-[70] p-5 overflow-auto">
                    <div className="flex items-center justify-start mb-4 gap-4">
                        <label htmlFor="skin-toggle" className="cursor-pointer text-2xl font-bold">←</label>
                        <h2 className="text-lg hover:underline text-black font-bold">Shop by Skin Concern</h2>
                    </div>
                    <hr />
                    <nav className="space-y-2">
                        <Link to="/dehydration-dryness" className="block px-4 py-2 hover:underline bg-white text-black">Dehydration & Dryness</Link>
                        <hr />
                        <Link to="/dullness-uneventone" className="block px-4 py-2 2 hover:underline bg-white text-black">Dullness & Uneven tone</Link>
                        <hr />
                        <Link to="/breakouts-acne" className="block px-4 py-2 hover:underline bg-white text-black">Breakouts & Acne</Link>
                        <hr />
                        <Link to="/texture-pores" className="block px-4 py-2 hover:underline bg-white text-black">Textures, Pores & Oily Skin</Link>
                        <hr />
                        <Link to="/darkspot-discoloration" className="block px-4 py-2 hover:underline bg-white text-black">Dark Spots & Discoloration</Link>
                        <hr />
                        <Link to="/healthy-aging" className="block px-4 py-2 hover:underline bg-white text-black">Healthy Aging</Link>
                        <hr />
                        <Link to="/makeup-removing" className="block px-4 py-2 hover:underline bg-white text-black">Makeup Removing & Deep Cleaning</Link>
                        <hr />
                        <Link to="/sun-protection" className="block px-4 py-2 hover:underline bg-white text-black">Sun Protection</Link>
                        <hr />
                    </nav>
                </aside>


                {/* ========== SIDEBAR SEARCH ========== */}
                <ul className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg transform translate-x-full peer-checked/search:translate-x-0 transition-transform z-50 p-5 space-y-3">
                    <li className="py-2 text-lg text-black">Search</li>
                    <li>
                        <div className="relative">
                            <input type="text" placeholder="Search..." className="w-full border border-gray-300 py-2 pl-4 pr-10 text-sm text-gray-800 focus:border-gray-500 focus:ring-2 focus:ring-gray-500 outline-none" />
                            <button type="submit" className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600">
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </button>
                        </div>
                    </li>
                </ul>


                {/* ========== SIDEBAR SHOPPING ========== */}
                <ul className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg transform translate-x-full peer-checked/shopping:translate-x-0 transition-transform z-50 p-5 space-y-3">
                    <li className="py-2 text-lg text-black">Shopping cart</li>
                </ul>
            </div>


            {/* For larger screens (Main Links) */}
            <nav className="hidden lg:flex bg-white p-6 flex-col items-center">
                {/* Logo */}
                <div className="flex items-center mb-4">
                    <img src="https://shopblissfulbeauty.com/cdn/shop/files/FINAL_LOGO_T_2-01_1.png?v=1731915868&width=300" alt="Blissful Logo" className="w-24 h-34" />
                </div>

                {/* Navbar Links */}
                <div className="flex space-x-5">

                    <Link to="/home">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg">Home</button>
                    </Link>

                    <Link to="/shopall">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg">Shop All</button>
                    </Link>

                    {/* Shop by Category (Dropdown) */}
                    <div className="relative group inline-block">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg">
                            Shop by Category
                        </button>
                        <div className="absolute left-0 top-full w-48 bg-white border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-300 ease-in-out z-50">
                            <Link to="/toners" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Toners</Link>
                            <Link to="/serums" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Serums</Link>
                            <Link to="/mosturisers" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Moisturisers</Link>
                            <Link to="/cleansers" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Cleansers</Link>
                            <Link to="/sunscreens" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Sunscreen</Link>
                        </div>
                    </div>

                    {/* Shop by Skin Concern (Dropdown) */}
                    <div className="relative group inline-block">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg">
                            Shop by Skin Concern
                        </button>
                        <div className="absolute left-0 top-full w-56 bg-white border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 ease-in-out z-50">
                            <Link to="/dehydration-dryness" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Dehydration & Dryness</Link>
                            <Link to="/dullness-uneventone" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Dullness & Uneven tone</Link>
                            <Link to="/breakouts-acne" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Breakouts & Acne</Link>
                            <Link to="/texture-pores" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Textures, Pores & Oily Skin</Link>
                            <Link to="/darkspot-discoloration" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Dark Spots & Discoloration</Link>
                            <Link to="/healthy-aging" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Healthy Aging</Link>
                            <Link to="/makeup-removing" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Makeup Removing & Deep Cleaning</Link>
                            <Link to="/sun-protection" className="block px-4 py-2 hover:underline bg-[#f2b8d1] text-white">Sun Protection</Link>
                        </div>
                    </div>

                    <Link to="/bundles">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg">Bundles</button>
                    </Link>

                    <Link to="/about">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg">About Us</button>
                    </Link>

                    <Link to="/contact">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg">Contact Us</button>
                    </Link>

                    {/* Admin Panel */}
                    <Link to="/admin/login">
                        <button className="bg-[#f2b8d1] text-white hover:underline px-4 py-2 rounded-lg font-bold">Admin Panel</button>
                    </Link>

                </div>
            </nav>
        </>
    );
};

export default Navbar;
