"use client";
import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
    return (
        <section
            id="contact"
            className="min-h-screen bg-neutral-200 text-black py-20 px-4"
        >
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                {/* Left Info */}
                <div>
                    <h2 className="text-4xl font-bold mb-4">Let’s Work Together</h2>
                    <p className="text-gray-700 mb-6">
                        Have a project in mind or just want to say hi? Drop us a message and
                        we’ll get back to you soon.
                    </p>

                    <div className="space-y-4 text-sm text-gray-800">
                        <div className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-yellow-500" />
                            +91 98765 43210
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-yellow-500" />
                            contact@hiinfotechs.com
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-yellow-500" />
                            SRM University, Chennai – 603203
                        </div>
                    </div>
                </div>

                {/* Right Form */}
                <form
                    className="bg-white shadow-lg rounded-lg p-8 space-y-6"
                    onSubmit={(e) => {
                        e.preventDefault();
                        alert("Message Sent! (Connect backend to process it)");
                    }}
                >
                    <div>
                        <label className="block mb-1 font-medium">Name</label>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Email</label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Message</label>
                        <textarea
                            rows={5}
                            placeholder="Tell us about your project..."
                            className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 px-4 rounded-md transition"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}
