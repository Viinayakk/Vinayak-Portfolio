'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const projects = [
    { id: 1, image: "/p1.png", link: "https://edusphere-open.netlify.app/" },
    { id: 2, image: "/p2.png", link: "https://desi-freelancer.netlify.app/" },
    { id: 3, image: "/p3.png", link: "https://example.com/project3" },
    { id: 4, image: "/p4.png", link: "https://example.com/project4" },
    { id: 5, image: "/p5.png", link: "https://example.com/project5" },
    { id: 6, image: "/p6.png", link: "https://example.com/project6" },
];

export default function Projects() {
    return (
        <section id="work" className="relative z-10 bg-[#121212] py-32 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">My Previous Works</h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <Link
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-white/5"
                            >
                                {/* Image Placeholder */}
                                {project.image ? (
                                    <img src={project.image} alt={`Project ${project.id}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                ) : (
                                    <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
                                        <span className="text-white/20">Project {project.id}</span>
                                    </div>
                                )}

                                {/* Overlay with Button at Bottom */}
                                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button className="flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all self-start">
                                        View Full Project
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14" />
                                            <path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-15 flex justify-center">
                    <Link href="/projects" className="group flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors">
                        Show More
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
