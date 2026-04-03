import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {

    useEffect(() => {
        // Auto-scroll logic for reviews (optional enhancement)
    }, []);

    return (
        <div className="w-full">

            {/* Navbar is handled by MainLayout */}

            {/* === MAIN SLIDER === */}
            <div className="w-full">
                <div className="w-full mt-3">

                    {/* SLIDE 1 */}
                    <div className="relative w-full">
                        <input id="s1" type="radio" name="slides" className="peer hidden" defaultChecked />
                        <div className="peer-checked:block hidden">
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/color_correcting_banner.jpg?v=1757591498&width=2000"
                                alt="Slide 1" className="w-full h-auto block" referrerPolicy="no-referrer" />
                        </div>
                        <label htmlFor="s2" className="peer-checked:flex hidden absolute right-3 top-1/2 -translate-y-1/2 items-center justify-center bg-white/90 p-3 rounded-full shadow cursor-pointer">
                            <i className="fa-solid fa-chevron-right text-xl"></i>
                        </label>
                    </div>

                    {/* SLIDE 2 */}
                    <div className="relative w-full">
                        <input id="s2" type="radio" name="slides" className="peer hidden" />
                        <div className="peer-checked:block hidden">
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/blissfull_desktop_banner_1.jpg?v=1738903312&width=1770"
                                alt="Slide 2" className="w-full h-auto block" referrerPolicy="no-referrer" />
                        </div>
                        <label htmlFor="s1" className="peer-checked:flex hidden absolute left-3 top-1/2 -translate-y-1/2 items-center justify-center bg-white/90 p-3 rounded-full shadow cursor-pointer">
                            <i className="fa-solid fa-chevron-left text-xl"></i>
                        </label>
                    </div>
                </div>
            </div>

            {/* ROTATING IMAGE */}
            <img src="https://shopblissfulbeauty.com/cdn/shop/files/Blissful.gif?v=1738903316&width=3840"
                alt="Blissful Rotating Text"
                className="mt-5 w-full h-auto max-h-[250px] sm:max-h-[300px] md:max-h-[400px] object-contain"
                loading="lazy" referrerPolicy="no-referrer"
            />

            {/* HEADING */}
            <h2 className="text-center font-bold uppercase text-pink-300 text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-6">
                Build Your Routine
            </h2>


            {/* === ROUTINE SLIDER (HORIZONTAL SCROLL) === */}
            <div className="relative w-full max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <div className="flex overflow-x-hidden snap-x snap-mandatory scroll-smooth gap-6" id="routine-slider">

                    {/* Slide 1 */}
                    <div id="slide1" className="flex-shrink-0 w-[95%] sm:w-[48%] lg:w-[32%] snap-start">
                        <h2 className="w-full text-center text-pink-300 font-bold text-2xl mb-3">
                            Treat
                        </h2>
                        <Link to="/serums" className="block">
                            <img src="https://cdn.shopify.com/s/files/1/0721/8639/6974/files/DSC01311.png?v=1732079282"
                                className="w-full aspect-[5/4] object-cover rounded-xl shadow-lg" alt="Slide 1" referrerPolicy="no-referrer" />
                        </Link>
                    </div>

                    {/* Slide 2 */}
                    <div id="slide2" className="flex-shrink-0 w-[95%] sm:w-[48%] lg:w-[32%] snap-start">
                        <h2 className="w-full text-center text-pink-300 font-bold text-2xl mb-3">
                            Cleanse
                        </h2>
                        <Link to="/cleansers" className="block">
                            <img src="https://cdn.shopify.com/s/files/1/0678/2517/2643/files/DSC01614_4b272fb2-25a9-4c71-ac43-b587105cb70b.webp?v=1738816094"
                                className="w-full aspect-[5/4] object-cover rounded-xl shadow-lg" alt="Slide 2" referrerPolicy="no-referrer" />
                        </Link>
                    </div>

                    {/* Slide 3 */}
                    <div id="slide3" className="flex-shrink-0 w-[95%] sm:w-[48%] lg:w-[32%] snap-start">
                        <h2 className="w-full text-center text-pink-300 font-bold text-2xl mb-3">
                            Hydrate
                        </h2>
                        <Link to="/mosturisers" className="block">
                            <img src="https://cdn.shopify.com/s/files/1/0678/2517/2643/files/3_8bda6692-f7ae-4813-bc13-e457d2ee5be1.webp?v=1738652349"
                                className="w-full aspect-[5/4] object-cover rounded-xl shadow-lg" alt="Slide 3" referrerPolicy="no-referrer" />
                        </Link>
                    </div>

                    {/* Slide 4 */}
                    <div id="slide4" className="flex-shrink-0 w-[95%] sm:w-[48%] lg:w-[32%] snap-start">
                        <h2 className="w-full text-center text-pink-300 font-bold text-2xl mb-3">
                            Protect
                        </h2>
                        <Link to="/sunscreens" className="block">
                            <img src="https://cdn.shopify.com/s/files/1/0721/8639/6974/files/DSC01564.png?v=1732079285"
                                className="w-full aspect-[5/4] object-cover rounded-xl shadow-lg" alt="Slide 4" referrerPolicy="no-referrer" />
                        </Link>
                    </div>

                </div>

                {/* Arrows for Routine Slider */}
                <a href="#slide1" className="absolute left-2 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full shadow-lg bg-white hover:bg-gray-100 flex items-center justify-center transition-colors">
                    <i className="fa-solid fa-chevron-left text-gray-800 text-2xl"></i>
                </a>
                <a href="#slide4" className="absolute right-2 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full shadow-lg bg-white hover:bg-gray-100 flex items-center justify-center transition-colors">
                    <i className="fa-solid fa-chevron-right text-gray-800 text-2xl"></i>
                </a>
            </div>

            {/* TEXT BANNER */}



            {/* === BEST SELLERS GRID === */}
            <div className="py-8">
                <div className="container mx-auto px-4">
                    <h3 className="text-pink-300 font-poppins font-bold text-4xl mb-8 text-center md:text-left">
                        Our Best Sellers
                    </h3>

                    <div className="grid grid-cols-3 gap-6">

                        {/* Barrier Repair Moisturiser */}
                        <div className="row-span-2 overflow-hidden">
                            <div className="relative rounded-lg shadow-md w-full h-full">
                                <Link to="/barrierrepairmosturiser">
                                    <img src="https://cdn.shopify.com/s/files/1/0721/8639/6974/files/best_seller_barrier_repair.jpg?v=1731912589"
                                        alt="Barrier Repair Moisturiser" className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
                                    <div className="absolute bottom-0 w-full bg-[#8D77AB] text-white text-center py-2 rounded-b-lg">
                                        <span
                                            className="block font-bold text-lg sm:text-xl">
                                            Barrier Repair Moisturiser
                                        </span>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* Tinted Sunscreen */}
                        <div className="relative rounded-lg overflow-hidden shadow-md">
                            <Link to="/tintedsunscreen">
                                <img src="https://cdn.shopify.com/s/files/1/0678/2517/2643/files/12_e98ea999-9e1d-437d-be4c-2d8dbdeddcdc.jpg?v=1736224937"
                                    alt="Tinted Sunscreen" className="w-full h-full object-cover aspect-[4/3] sm:aspect-[5/4]" referrerPolicy="no-referrer" />
                                <div
                                    className="absolute bottom-0 w-full bg-[#E2A16F] text-white text-center font-bold text-lg sm:text-xl py-2 rounded-b-lg">
                                    <span className="block">
                                        Tinted Sunscreen
                                    </span>
                                </div>
                            </Link>
                        </div>

                        {/* Shop Now */}
                        <div className="bg-pink-300 rounded-lg flex items-center justify-center shadow-md">
                            <Link to="/shopall"
                                className="text-white font-semibold text-lg sm:text-xl flex items-center">
                                Shop Now <span className="ml-2">→</span>
                            </Link>
                        </div>

                        {/* Vitamin C Serum */}
                        <div className="relative rounded-lg overflow-hidden shadow-md">
                            <Link to="/vitamincserum">
                                <img src="https://cdn.shopify.com/s/files/1/0678/2517/2643/files/26.png?v=1736225073"
                                    alt="Vitamin C Serum" className="w-full h-full object-cover aspect-[4/3] sm:aspect-[5/4]" referrerPolicy="no-referrer" />
                                <div
                                    className="absolute bottom-0 w-full bg-[#E2A16F] text-white text-center py-2 font-bold text-lg sm:text-xl rounded-b-lg">
                                    <span className="block">
                                        Vitamin C Serum
                                    </span>
                                </div>
                            </Link>
                        </div>

                        {/* Animation */}
                        <div className="flex items-center justify-center">
                            <img src="https://cdn.shopify.com/s/files/1/0678/2517/2643/files/blissfull_animation_cdb43ffc-3bd4-4d3a-8c58-22cf1f966dda.gif?v=1736398441"
                                alt="You're in Naturally Skyn the Love" className="w-48 sm:w-56 md:w-60 h-auto" referrerPolicy="no-referrer" />
                        </div>

                    </div>
                </div>
            </div>


            {/* === BUNDLES SECTION === */}
            <div className="w-full text-center">
                <div className="bg-[#f2b8d1] py-4 sm:py-6 lg:py-8 w-full">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                        BUNDLES
                    </h2>
                </div>
                <p className="text-[#f2b8d1] font-bold text-sm sm:text-base lg:text-lg py-2 sm:py-3 lg:py-4">
                    GET MORE, PAY LESS
                </p>
            </div>

            {/* Product Grid */}
            <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 p-0 mt-5 mx-10">

                {/* Bundle 1 */}
                <div className="group border rounded-lg  p-2  flex flex-col justify-between h-full">
                    <Link to="/teenageskincarebundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/TeenageSkincareBundle_d423fd86-fc68-4829-ae67-7e90a22441d2.png?v=1738904140"
                                alt="Teenage Skincare Bundle"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Teenage Skincare Bundle</span>
                            <span className="text-gray-500 line-through text-xs">Rs.4,550.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800"></span>
                            <span className="text-red-700 font-bold text-sm">Rs.3,867.50</span>
                        </div>
                    </div>
                    <Link to="/teenageskincarebundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>

                {/* Bundle 2 */}
                <div className="group border rounded-lg p-2 flex flex-col justify-between h-full">
                    <Link to="/barrierrepairbundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/barrier_916b7f93-3a24-4a0c-9084-bc58e8e70dc5.png?v=1738904187"
                                alt="Barrier Repair Bundle"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Barrier Repair Bundle</span>
                            <span className="text-gray-500 line-through text-xs">Rs.7,250.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800"></span>
                            <span className="text-red-700 font-bold text-sm">Rs.6,162.50</span>
                        </div>
                    </div>
                    <Link to="/barrierrepairbundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>





                {/* Bundle 4 (Brightening) */}
                <div className="group border rounded-lg p-2 flex flex-col justify-between h-full">
                    <Link to="/brightskinbundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/Bright_GlowingSkinBundle_23678226-5747-413a-a24c-36ceefcdcec5.png?v=1738904154"
                                alt="Bright and Glowing Skin Bundle"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Bright and Glowing</span>
                            <span className="text-gray-500 line-through text-xs">Rs.4,000.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Skin Bundle</span>
                            <span className="text-red-700 font-bold text-sm">Rs.3,400.00</span>
                        </div>
                    </div>
                    <Link to="/brightskinbundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>

                {/* Bundle 4 - AM Oily */}
                <div className="group border rounded-lg p-2 flex flex-col justify-between h-full">
                    <Link to="/amoilybundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/AM_skincare_Oily_skin.jpg?v=1748250888"
                                alt="AM Skincare Oily/Combination"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">AM Skin Bundle (Oily)</span>
                            <span className="text-gray-500 line-through text-xs">Rs.11,050.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800"></span>
                            <span className="text-red-700 font-bold text-sm">Rs.6,460.00</span>
                        </div>
                    </div>
                    <Link to="/amoilybundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>

                {/* Bundle 5 - AM Dry */}
                <div className="group border rounded-lg p-2 flex flex-col justify-between h-full">
                    <Link to="/amdrysensitiveskinbundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/AMskincaredrysensitiveskin_9dd5e3dc-38a1-4a96-8fb5-7ae945e3a65a.jpg?v=1738904170"
                                alt="AM Skincare Dry/Sensitive"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">AM Skin Bundle (Dry)</span>
                            <span className="text-gray-500 line-through text-xs">Rs.11,000.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800"></span>
                            <span className="text-red-700 font-bold text-sm">Rs.9,350.00</span>
                        </div>
                    </div>
                    <Link to="/amdrysensitiveskinbundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>

                {/* Bundle 6 (Hydrating) */}
                <div className="group border rounded-lg p-2 flex flex-col justify-between h-full">
                    <Link to="/hydrateskinbundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/Hydrated_and_Plump_Skin_Bundle_9a140e0a-39ac-428a-bc24-c66bc2d2fb63.jpg?v=1738904151"
                                alt="Hydrated and Plump Skin Bundle"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Hydrated and Plump</span>
                            <span className="text-gray-500 line-through text-xs">Rs.7,600.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Skin Bundle</span>
                            <span className="text-red-700 font-bold text-sm">Rs.6,460.00</span>
                        </div>
                    </div>
                    <Link to="/hydrateskinbundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>

                {/* Bundle 7 (Glass Skin) */}
                <div className="group border rounded-lg p-2 flex flex-col justify-between h-full">
                    <Link to="/glassskinbundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/Bright_GlowingSkinBundle_23678226-5747-413a-a24c-36ceefcdcec5.png?v=1738904154"
                                alt="Glass Skin Bundle"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Glass Skin Bundle</span>
                            <span className="text-gray-500 line-through text-xs">Rs.8,000.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800"></span>
                            <span className="text-red-700 font-bold text-sm">Rs.6,800.00</span>
                        </div>
                    </div>
                    <Link to="/glassskinbundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>

                {/* Bundle 8 (Anti Aging) */}
                <div className="group border rounded-lg p-2 flex flex-col justify-between h-full">
                    <Link to="/antiagingbundle" className="block">
                        <div className="relative overflow-hidden bg-gray-100/50 aspect-[3/4]">
                            <div className="absolute top-2 right-2 bg-red-700 text-white text-xs font-semibold px-2 py-1 rounded-sm shadow-md z-10">
                                Sale 15%
                            </div>
                            <img src="https://shopblissfulbeauty.com/cdn/shop/files/AntiAgingBundle.png"
                                alt="Anti Aging Bundle"
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" referrerPolicy="no-referrer" />
                        </div>
                    </Link>
                    <div className="mt-3 space-y-1">
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800">Anti Aging Bundle</span>
                            <span className="text-gray-500 line-through text-xs">Rs.4,900.00</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm lg:text-base font-semibold text-gray-800"></span>
                            <span className="text-red-700 font-bold text-sm">Rs.4,165.00</span>
                        </div>
                    </div>
                    <Link to="/antiagingbundle"
                        className="w-full mt-3 flex items-center justify-between bg-[#f2b8d1] text-white text-sm py-2 px-3 hover:bg-pink-300 hover:text-gray-800 transition-colors duration-200">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <span>ADD TO CART</span>
                    </Link>
                </div>

            </div>




            {/* === BANNER 2 === */}
            <div className="w-full mt-5">
                <img src="https://shopblissfulbeauty.com/cdn/shop/files/banner2.jpg?v=1732079177&width=2000"
                    alt="Beach-themed skincare products" className="w-full h-auto object-cover" referrerPolicy="no-referrer" />
            </div>

            {/* === BLISSFUL JOURNEY === */}


            {/* === BLISSFUL JOURNEY === */}
            <h2 className="text-[#f4b8d1] mt-7 text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold mb-5 text-center">
                BLISSFUL JOURNEY
            </h2>

            {/* === REVIEWS SLIDER === */}
            <div className="relative w-full mt-4 mb-3 max-w-7xl mx-auto px-4">
                {/* Left Arrow */}
                <button
                    onClick={() => {
                        document.getElementById('slider').scrollBy({ left: -300, behavior: 'smooth' });
                    }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow hover:bg-white transition-colors"
                >
                    <i className="fa-solid fa-chevron-left text-gray-800"></i>
                </button>

                {/* Right Arrow */}
                <button
                    onClick={() => {
                        document.getElementById('slider').scrollBy({ left: 300, behavior: 'smooth' });
                    }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white/80 rounded-full shadow hover:bg-white transition-colors"
                >
                    <i className="fa-solid fa-chevron-right text-gray-800"></i>
                </button>

                <div id="slider" className="flex scroll-smooth snap-x snap-mandatory overflow-x-auto gap-6 pb-4 no-scrollbar">

                    {/* Review 1 */}
                    <div className="flex-shrink-0 snap-start w-full sm:w-1/2 lg:w-1/4 pl-6 sm:pl-8 lg:pl-10">
                        <div className="bg-[#f2b8d1] rounded-xl shadow-lg h-[420px] flex flex-col items-center p-4 justify-between">
                            <div className="flex flex-col items-center">
                                <img src="https://shopblissfulbeauty.com/cdn/shop/files/hyloronic_300x300.jpg?v=1738908715"
                                    alt="Hafsa Jafar" className="w-24 h-24 object-cover mt-4 mb-2" referrerPolicy="no-referrer" />
                                <h3 className="font-bold text-white text-xl">Hafsa Jafar</h3>
                                <div className="flex items-center justify-center gap-1 mt-1 mb-3">
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                </div>
                            </div>
                            <p className="text-base text-white text-center px-2">
                                "Finally found a skincare brand that aligns with my values and works brilliantly for my
                                skin. The Halal certification gives me peace of mind."
                            </p>
                            <button className="mt-4 px-4 py-2 bg-white text-[#f2b8d1] font-semibold rounded-full shadow-md">
                                Recommend
                            </button>
                        </div>
                    </div>

                    {/* Review 2 */}
                    <div className="flex-shrink-0 snap-start w-full sm:w-1/2 lg:w-1/4">
                        <div className="bg-[#f2b8d1] rounded-xl shadow-lg h-[420px] flex flex-col items-center p-4 justify-between">
                            <div className="flex flex-col items-center">
                                <img src="https://shopblissfulbeauty.com/cdn/shop/files/image-1_300x300.png?v=1732092732"
                                    alt="Noor Eman" className="w-24 h-24 object-cover mt-4 mb-2" referrerPolicy="no-referrer" />
                                <h3 className="font-bold text-white text-xl">Noor Eman</h3>
                                <div className="flex items-center justify-center gap-1 mt-1 mb-3">
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                </div>
                            </div>
                            <p className="text-base text-white text-center px-2">
                                "Ma Sha Allah, the products are so amazing! The packing, quality and results are better than
                                I could've imagined. A must-try!"
                            </p>
                            <button className="mt-4 px-4 py-2 bg-white text-[#f2b8d1] font-semibold rounded-full shadow-md">
                                Recommend
                            </button>
                        </div>
                    </div>

                    {/* Review 3 */}
                    <div className="flex-shrink-0 snap-start w-full sm:w-1/2 lg:w-1/4">
                        <div className="bg-[#f2b8d1] rounded-xl shadow-lg h-[420px] flex flex-col items-center p-4 justify-between">
                            <div className="flex flex-col items-center">
                                <img src="https://shopblissfulbeauty.com/cdn/shop/files/hydrating_cleanser_300x300.png?v=1738908577"
                                    alt="Hassan Mustafa" className="w-24 h-24 object-cover mt-4 mb-2" referrerPolicy="no-referrer" />
                                <h3 className="font-bold text-white text-xl">Hassan Mustafa</h3>
                                <div className="flex items-center justify-center gap-1 mt-1 mb-3">
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                </div>
                            </div>
                            <p className="text-base text-white text-center px-2">
                                "As someone with sensitive skin, I was hesitant to try new products. But this brand has been
                                a game-changer. Highly recommended it!"
                            </p>
                            <button className="mt-4 px-4 py-2 bg-white text-[#f2b8d1] font-semibold rounded-full shadow-md">
                                Recommend
                            </button>
                        </div>
                    </div>

                    {/* Review 4 */}
                    <div className="flex-shrink-0 snap-start w-full sm:w-1/2 lg:w-1/4">
                        <div className="bg-[#f2b8d1] rounded-xl shadow-lg h-[420px] flex flex-col items-center p-4 justify-between">
                            <div className="flex flex-col items-center">
                                <img src="https://shopblissfulbeauty.com/cdn/shop/files/acne_300x300.png?v=1738908645"
                                    alt="Maryam Salman" className="w-24 h-24 object-cover mt-4 mb-2" referrerPolicy="no-referrer" />
                                <h3 className="font-bold text-white text-xl">Maryam Salman</h3>
                                <div className="flex items-center justify-center gap-1 mt-1 mb-3">
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                </div>
                            </div>
                            <p className="text-base text-white text-center px-2">
                                "The natural ingredients are what drew me to this brand, and I'm so glad that I tried it.
                                My acne scars have faded significantly, Alhumdullilah."
                            </p>
                            <button className="mt-4 px-4 py-2 bg-white text-[#f2b8d1] font-semibold rounded-full shadow-md">
                                Recommend
                            </button>
                        </div>
                    </div>

                    {/* Review 5 (Zainab Tariq) */}
                    <div className="flex-shrink-0 snap-start w-full sm:w-1/2 lg:w-1/4 pr-6 sm:pr-8 lg:pr-10">
                        <div className="bg-[#f2b8d1] rounded-xl shadow-lg h-[420px] flex flex-col items-center p-4 justify-between">
                            <div className="flex flex-col items-center">
                                <img src="https://shopblissfulbeauty.com/cdn/shop/files/retinol_300x300.png?v=1738908667"
                                    alt="Zainab Tariq" className="w-24 h-24 object-cover mt-4 mb-2" referrerPolicy="no-referrer" />
                                <h3 className="font-bold text-white text-xl">Zainab Tariq</h3>
                                <div className="flex items-center justify-center gap-1 mt-1 mb-3">
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                    <i className="fa-solid fa-star text-white text-base"></i>
                                </div>
                            </div>
                            <p className="text-base text-white text-center px-2">
                                "I have received so many compliments on my glowing skin, since I started using these amazing
                                products. Highly recommended!"
                            </p>
                            <button className="mt-4 px-4 py-2 bg-white text-[#f2b8d1] font-semibold rounded-full shadow-md">
                                Recommend
                            </button>
                        </div>
                    </div>
                </div>
            </div>


            {/* === Feature Icons === */}
            <div className="flex items-center justify-between gap-6 mx-6 my-8 sm:gap-6 sm:mx-10 md:gap-4 md:mx-16 lg:gap-2 lg:mx-24">
                <div>
                    <img src="https://shopblissfulbeauty.com/cdn/shop/files/Vector_Smart_Object-1.png?v=1732079204"
                        alt="Vegan" referrerPolicy="no-referrer" />
                </div>
                <div>
                    <img src="https://shopblissfulbeauty.com/cdn/shop/files/Vector_Smart_Object-2.png?v=1732079204"
                        alt="Not tested on animals" referrerPolicy="no-referrer" />
                </div>
                <div>
                    <img src="https://shopblissfulbeauty.com/cdn/shop/files/cruelty_free.png?v=1738903311"
                        alt="Cruelty-free" referrerPolicy="no-referrer" />
                </div>
                <div>
                    <img src="https://shopblissfulbeauty.com/cdn/shop/files/Vector_Smart_Object.png?v=1732079204"
                        alt="Paraben-free" referrerPolicy="no-referrer" />
                </div>
                <div>
                    <img src="https://shopblissfulbeauty.com/cdn/shop/files/Untitled-3.png?v=1738903311"
                        alt="Lab-tested" referrerPolicy="no-referrer" />
                </div>
            </div>

        </div>
    );
};

export default Home;
