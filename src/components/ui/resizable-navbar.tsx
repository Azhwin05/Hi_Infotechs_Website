"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export const Navbar = ({ children }: { children: React.ReactNode }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{
                width: "95%",
                padding: "1.5rem 2rem",
            }}
            animate={{
                width: scrolled ? "90%" : "95%",
                maxWidth: scrolled ? "600px" : "100%",
                padding: scrolled ? "0.75rem 1.5rem" : "1.5rem 2rem",
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(16px)",
            }}
            transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1], // Use a smooth cubic-bezier ease-out
            }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-2xl border border-white/10 shadow-md"
        >
            {children}
        </motion.nav>
    );
};

export const NavBody = ({ children }: { children: React.ReactNode }) => {
    return <div className="flex items-center justify-between">{children}</div>;
};

export const NavbarLogo = () => (
    <Link href="#hero" className="text-lg font-bold text-yellow-400 tracking-wide">
        HI INFOTECHS
    </Link>
);

export const NavItems = ({
    items,
}: {
    items: { name: string; link: string }[];
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <div className="relative">
            {/* Desktop Nav */}
            <ul className="hidden md:flex gap-6 text-white font-medium text-sm">
                {items.map((item) => (
                    <li key={item.name}>
                        <a href={item.link} className="hover:text-yellow-400 transition">
                            {item.name}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Mobile Toggle */}
            <button className="md:hidden text-white" onClick={toggleMenu}>
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Mobile Dropdown */}
            {isOpen && (
                <motion.ul
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 w-40 bg-black/80 backdrop-blur rounded-md shadow-lg p-4 flex flex-col gap-3 text-white z-50"
                >
                    {items.map((item) => (
                        <li key={item.name}>
                            <a
                                href={item.link}
                                className="hover:text-yellow-400"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </motion.ul>
            )}
        </div>
    );
};
