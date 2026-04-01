'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const skills = [
    { name: "Frontend Development", level: 90 },
    { name: "UI/UX Design", level: 75 },
    { name: "Backend Development", level: 60 },
    { name: "Content Management", level: 70 }
];

export default function About() {
    return (
        <section id="about" className="relative z-10 bg-[#121212] py-32 px-4 md:px-8 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                    {/* New Mobile Heading */}
                    <div className="md:col-span-12 block md:hidden mb-12 text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40"
                        >
                            About Me
                        </motion.h2>
                    </div>

                    {/* Left Column - Image (narrower) */}
                    <div className="md:col-span-4 relative group">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="aspect-[3/4] rounded-2xl overflow-hidden relative border border-white/10 bg-white/5 backdrop-blur-sm"
                        >
                            <Image
                                src="/profile pic.jpeg"
                                alt="Profile Picture"
                                fill
                                className="object-cover z-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                        </motion.div>
                    </div>

                    {/* Right Column - Content */}
                    <div className="md:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >

                            <h2 className="hidden md:block text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-3">
                                About Me
                            </h2>
                            
                            <p className="text-xl text-gray-400 leading-relaxed mb-8">I am pursuing my Bachelor of Computer Application (BCA) from K.P.B Hinduja College of Arts and Commerce, Mumbai. I am a passionate creative developer with a ability of building digital experiences through web development. My approach combines clean and efficient code with stunning visuals to create memorable user interactions.
                            </p>
                            <h1 className='text-3xl font-bold mb-5'>My skills Progress bar</h1>

                            <div className="space-y-6">
                                {skills.map((skill, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-white font-medium">{skill.name}</span>
                                            <span className="text-gray-400">{skill.level}%</span>
                                        </div>
                                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
