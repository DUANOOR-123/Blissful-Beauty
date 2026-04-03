import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * MainLayout Component
 * 
 * This layout wrapper is used for all "Storefront" pages.
 * It ensures the Navbar is always at the top and Footer at the bottom.
 * The <Outlet /> renders the specific page content (Home, Shop, etc.).
 */
const MainLayout = () => {
    return (
        <div className="font-poppins">
            <Navbar />
            {/* Page Content */}
            <main className="min-h-screen">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
