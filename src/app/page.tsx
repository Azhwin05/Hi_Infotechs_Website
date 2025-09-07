"use client";

import ServicesSection from "@/components/ui/ServicesSection";
import PortfolioSection from "@/components/ui/PortfolioSection";
import DraggableCardDemo from "@/components/ui/draggable-card";
import ContactSection from "@/components/ui/ContactSection";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-5xl font-bold">
          Welcome to <span className="text-yellow-500">HI INFOTECHS</span>
        </h1>
        <p className="mt-4 text-lg text-gray-400 max-w-xl">
          We are a creative media company focused on storytelling through
          visuals, tech, and design.
        </p>
        <div className="mt-6 flex gap-4">
          <a
            href="#services"
            className="bg-yellow-400 text-black px-4 py-2 rounded-full font-medium hover:bg-yellow-300"
          >
            View Services
          </a>
          <a
            href="#contact"
            className="border border-white px-4 py-2 rounded-full font-medium hover:bg-white hover:text-black"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Pricing Section */}
      <section
        id="pricing"
        className="min-h-screen bg-white text-black px-4 py-16"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-extrabold text-center mb-12">
            Transparent Pricing for Quality Services
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            Choose the perfect package for your photography and videography
            needs with our professional service offerings.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <div className="border border-gray-200 p-6 rounded-lg shadow-sm">
              <h3 className="text-2xl font-semibold mb-2">Basic</h3>
              <p className="text-sm text-gray-500 mb-4">
                Perfect for small events
              </p>
              <p className="text-3xl font-bold text-black">₹20,000</p>
              <ul className="text-sm mt-4 space-y-2 text-gray-700">
                <li>✓ 6 hours of coverage</li>
                <li>✓ 1 photographer</li>
                <li>✓ 100 edited digital photos</li>
                <li>✓ Online gallery</li>
                <li>✗ Video coverage</li>
              </ul>
              <button className="mt-6 w-full bg-yellow-400 hover:bg-yellow-500 text-black py-2 px-4 rounded-lg font-medium">
                Book Now
              </button>
            </div>

            {/* Standard Plan */}
            <div className="border border-gray-200 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-2">Standard</h3>
              <p className="text-sm text-gray-500 mb-4">
                Ideal for medium-sized events
              </p>
              <p className="text-3xl font-bold text-black">₹35,000</p>
              <ul className="text-sm mt-4 space-y-2 text-gray-700">
                <li>✓ 8 hours of coverage</li>
                <li>✓ 2 photographers</li>
                <li>✓ 200 edited digital photos</li>
                <li>✓ Online gallery</li>
                <li>✓ Basic video highlights (3 min)</li>
              </ul>
              <button className="mt-6 w-full bg-yellow-400 hover:bg-yellow-500 text-black py-2 px-4 rounded-lg font-medium">
                Book Now
              </button>
            </div>

            {/* Premium Plan */}
            <div className="border border-gray-200 p-6 rounded-lg shadow-sm">
              <h3 className="text-2xl font-semibold mb-2">Premium</h3>
              <p className="text-sm text-gray-500 mb-4">
                For large events and weddings
              </p>
              <p className="text-3xl font-bold text-black">₹60,000</p>
              <ul className="text-sm mt-4 space-y-2 text-gray-700">
                <li>✓ Full day coverage (12 hours)</li>
                <li>✓ 3 photographers</li>
                <li>✓ 300+ edited digital photos</li>
                <li>✓ Online gallery with download</li>
                <li>✓ Full video coverage with highlights</li>
              </ul>
              <button className="mt-6 w-full bg-yellow-400 hover:bg-yellow-500 text-black py-2 px-4 rounded-lg font-medium">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="min-h-screen bg-white text-black py-20">
        <h2 className="text-4xl font-bold text-center mb-6">Gallery</h2>
        <p className="text-center text-gray-600 max-w-xl mx-auto mb-12">
          A creative showcase of some of our best visual stories and moments.
        </p>
        <DraggableCardDemo />
      </section>

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
