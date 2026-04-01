import Link from 'next/link';
import { Instagram, Linkedin, Github } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="w-full bg-black/60 px-20 backdrop-blur-md border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-0 mb-16">
                    {/* Left Side - Logo */}
                    <div className="flex flex-col gap-2">
                        <Link href="#home" className="text-4xl font-bold tracking-tighter text-white hover:text-white/80 transition-colors">
                            Vinayak.
                        </Link>
                        <p className="text-white/60 text-sm max-w-xs">
                            Crafting digital experiences with code and creativity.
                        </p>
                    </div>

                    {/* Right Side - Socials */}
                    <div className="flex flex-col gap-4">
                        <h3 className="text-xl font-semibold text-white">Connect with me</h3>
                        <div className="flex gap-4">

                            <a
                                href="https://github.com/Viinayakk"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                                aria-label="GitHub"
                            >
                                <Github className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                            </a>
                            <a
                                href="https://www.instagram.com/i_am_vinayakk/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/vinayak-yadav-497a073bb/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                            </a>
                            
                        </div>
                    </div>
                </div>

                {/* Bottom - Copyright */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-center items-center text-center">
                    <p className="text-white/40 text-md">
                        &copy; {new Date().getFullYear()} Vinayak. &nbsp; |&nbsp; All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
