'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Me', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'My works', href: '#work' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState('Home');
    const [hoveredSection, setHoveredSection] = useState<string | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const sections = navLinks.map(link => link.href.replace('#', ''));

            let current = '';
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // Logic: If section top is within viewport or near top
                    if (rect.top <= 200 && rect.bottom >= 200) {
                        current = navLinks.find(link => link.href === `#${section}`)?.name || '';
                    }
                }
            }
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lock body scroll when menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);


    return (
        <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            className="fixed top-0 inset-x-0 w-full z-50 px-4 md:px-8 py-4"
        >
            <nav className="relative w-full max-w-7xl mx-auto min-h-[70px] px-6 md:px-8 py-3 bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] flex items-center justify-between z-50">
                {/* Logo - Left */}
                <Link href="#home" className="text-2xl md:text-3xl font-bold tracking-tighter text-white hover:text-white/80 transition-colors z-20 flex">
                    {Array.from("Vinayak.").map((letter, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.1, delay: 1.3 + index * 0.1 }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </Link>

                {/* Desktop Navigation - Center */}
                <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
                    {navLinks.filter(link => link.name !== 'Contact').map((link) => {
                        const isActive = activeSection === link.name;
                        const isHovered = hoveredSection === link.name;

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={clsx(
                                    "relative px-4 py-2 text-lg transition-colors duration-300 z-10",
                                    (isActive || isHovered) ? "text-white" : "text-white/60  hover:text-white/80"
                                )}
                                onMouseEnter={() => setHoveredSection(link.name)}
                                onMouseLeave={() => setHoveredSection(null)}
                                onClick={() => setActiveSection(link.name)}
                            >
                                {/* Smooth active/hover background pill */}
                                {(isActive || isHovered) && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-white/10 rounded-full -z-10"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                {link.name}
                            </Link>
                        )
                    })}
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4">
                    {/* Contact Button - Hidden on Mobile or simplified? keeping hidden on very small screens if needed, but let's keep it visible on desktop and hide on mobile to save space if needed, or keep it. Let's keep it generally but hide on mobile to prioritize menu */}
                    <motion.a
                        href="#contact"
                        initial="initial"
                        whileHover="hover"
                        onClick={() => setActiveSection('Contact')}
                        className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full bg-white text-black border border-white/10 transition-all text-base font-medium z-20 hover:scale-105 active:scale-95 overflow-hidden cursor-pointer"
                    >
                            <span className="relative z-10 cursor-pointer">Contact me</span>
                            <motion.span
                                variants={{
                                    initial: { width: 0, opacity: 0, x: 20 },
                                    hover: { width: "auto", opacity: 1, x: 0, }
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="flex items-center overflow-hidden"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                            </motion.span>
                    </motion.a>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-white p-2 z-50 relative"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? (
                            // X icon is handled by the overlay or here. Let's do it here for z-index stack.
                            // Actually, let's keep the button here.
                            <span className="sr-only">Close menu</span>
                        ) : (
                            <span className="sr-only">Open menu</span>
                        )}
                        <div className="flex flex-col gap-1.5 w-6">
                            <motion.span
                                animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                                className="w-full h-0.5 bg-white origin-center transition-all"
                            />
                            <motion.span
                                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                                className="w-full h-0.5 bg-white transition-all"
                            />
                            <motion.span
                                animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                                className="w-full h-0.5 bg-white origin-center transition-all"
                            />
                        </div>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-[80px] left-4 right-4 p-4 bg-black/90 backdrop-blur-3xl rounded-2xl border border-white/10 shadow-2xl md:hidden overflow-hidden"
                    >
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => {
                                            setActiveSection(link.name);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={clsx(
                                            "block px-4 py-3 rounded-xl text-lg font-medium transition-colors",
                                            activeSection === link.name
                                                ? "bg-white/10 text-white"
                                                : "text-white/60 hover:text-white hover:bg-white/5"
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
