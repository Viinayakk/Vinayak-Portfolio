'use client';

import { motion } from 'framer-motion';

export default function SectionPlaceholder({ id, title, content }: { id: string, title: string, content: string }) {
    return (
        <section id={id} className="relative z-10 bg-[#121212] py-32 px-4 md:px-8 border-t border-white/5">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-8">{title}</h2>
                    <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">{content}</p>
                </motion.div>
            </div>
        </section>
    );
}
