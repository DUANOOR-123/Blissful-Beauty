import React from 'react';

/**
 * About Page Component
 * 
 * Renders the "About Us" page content.
 */
const About = () => {
    return (
        <div className="w-full">
            {/* Responsive full-width banner */}
            <div className="w-full mt-4">
                <img
                    src="https://shopblissfulbeauty.com/cdn/shop/files/category_banner.jpg?v=1738903311&width=1770"
                    alt="Beach-themed skincare products"
                    className="w-full h-80 sm:h-auto object-cover object-center"
                />
            </div>

            {/* Story Content Section */}
            <div className="overflow-hidden">
                <div className="py-16 font-sans">
                    <div className="w-full max-w-4xl mx-auto px-6 sm:px-8 lg:px-10">

                        <div className="space-y-6 text-gray-800 pt-8 pb-8">

                            {/* Main Heading */}
                            <p className="text-lg font-bold text-left text-gray-900">
                                Our story: From Passion to Legacy: The Blissful Journey
                            </p>

                            {/* Paragraph 1 */}
                            <p className="text-base leading-relaxed text-left">
                                In a small setup, with a big dream, Anya and Ali embarked on a journey to revolutionize the skincare
                                landscape in Pakistan. As a doctor and dermatology enthusiast, Anya's passion for skincare was
                                contagious, and soon, her husband Ali was equally invested in the vision.
                            </p>

                            {/* Paragraph 2 */}
                            <p className="text-base leading-relaxed text-left">
                                With unwavering dedication, they worked tirelessly, pouring their hearts and souls into creating a brand
                                that would make high-quality skincare accessible to all. Their relentless pursuit of excellence and
                                commitment to affordability resonated deeply with the Pakistani community.
                            </p>

                            {/* Paragraph 3 */}
                            <p className="text-base leading-relaxed text-left">
                                In less than a year, their small startup blossomed into one of Pakistan's leading skincare brands, with
                                an astonishing 160,000 orders and an impressive 75% customer return rate. The love and loyalty of their
                                customers humbled and fueled them to continue innovating and improving.
                            </p>

                            {/* Paragraph 4 */}
                            <p className="text-base leading-relaxed text-left">
                                Today, Anya and Ali's brainchild stands as a testament to the power of passion, hard work, and the
                                relentless pursuit of excellence. Their story serves as a beacon of inspiration, reminding us that even
                                the smallest beginnings can lead to extraordinary outcomes.
                            </p>

                            {/* Sub-Heading */}
                            <p className="text-lg font-bold pt-8 text-left text-gray-900">
                                Join the Blissful Family
                            </p>

                            {/* Paragraph 5 */}
                            <p className="text-base leading-relaxed text-left">
                                As we continue to grow and evolve, we remain committed to our core values: quality, affordability, and a
                                passion for empowering healthy, glowing skin. We're honored to have you as part of our journey and look
                                forward to helping you achieve your skincare goals.
                            </p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
