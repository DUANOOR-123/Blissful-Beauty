import React from 'react';

/**
 * Contact Page Component
 * 
 * Renders the "Contact Us" form and info.
 */
const Contact = () => {
    return (
        <main className="bg-white flex justify-center py-12 px-4 sm:px-6 lg:px-8">

            {/* Main Contact Container */}
            <div className="w-full max-w-2xl">

                {/* Main Heading */}
                <h1 className="text-xl sm:text-2xl font-bold tracking-widest text-gray-900 mb-6">CONTACT</h1>

                {/* Instructions */}
                <p className="line-height-0 text-sm text-gray-700 mb-6">
                    Have a question or comment?
                </p>
                <p className="text-sm mt-0 p-0 text-gray-700 mb-8">
                    Use the form below to send us a message or contact us by mail at:
                </p>

                {/* Form Structure */}
                <form className="space-y-6">
                    <div>
                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" id="name" name="name"
                                className="mt-1 block w-full border border-gray-300 h-10 px-3 py-2 focus:ring-0 focus:border-black" />
                        </div>

                        {/* Phone Number Field */}
                        <div className="mt-6">
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input type="tel" id="phone" name="phone"
                                className="mt-1 block w-full border border-gray-300 h-10 px-3 py-2 focus:ring-0 focus:border-black" />
                        </div>

                        {/* Email Field (Required) */}
                        <div className="mt-6">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email *</label>
                            <input type="email" id="email" name="email" required
                                className="mt-1 block w-full border border-gray-300 h-10 px-3 py-2 focus:ring-0 focus:border-black" />
                        </div>

                        {/* Comment Field (Required) */}
                        <div className="mt-6">
                            <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Comment *</label>
                            <textarea id="comment" name="comment" rows="6" required
                                className="mt-1 block w-full border border-gray-300 px-3 py-2 focus:ring-0 focus:border-black"></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4 pb-12">
                            <button type="submit"
                                className="bg-[#f2b8d1] text-gray-800 text-sm font-semibold tracking-wider px-6 py-3 w-48 text-center transition hover:bg-pink-300">
                                SUBMIT CONTACT
                            </button>
                        </div>

                    </div>
                </form>
            </div>
        </main>
    );
};

export default Contact;
