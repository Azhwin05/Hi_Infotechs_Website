"use client";
import React from "react";
import { FocusCards } from "./focus-cards";

const portfolioItems = [
    {
        title: "Corporate Events",
        src: "/images/corporate.jpg",
    },
    {
        title: "Photo Booth",
        src: "/images/photobooth.jpg",
    },
    {
        title: "Photoshoots",
        src: "/images/photoshoot.jpg",
    },
    {
        title: "Film Production",
        src: "/images/film-production.jpg",
    },
    {
        title: "Product Photo Shoots",
        src: "/images/product.jpg",
    },
];

export default function PortfolioSection() {
    return (
        <section id="portfolio" className="py-20 bg-neutral-100 text-black">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-6">Our Portfolio</h2>
                <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
                    Take a glimpse at our recent work in photography, film, and creative media production.
                </p>
                <FocusCards cards={portfolioItems} />
            </div>
        </section>
    );
}
