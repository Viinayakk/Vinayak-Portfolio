'use client';

import { motion } from 'framer-motion';

const services = [
    {
        title: "Frontend Development",
        description: "Building responsive, high-performance web applications using React, Next.js, and Tailwind CSS.",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        title: "UI/UX Designer",
        description: "Designing intuitive and accessible user interfaces with a focus on user experience and visual hierarchy.",
        gradient: "from-purple-500 to-pink-500"
    },
    {
        title: "SEO (Search Engine Optimization)",
        description: "Optimizing websites for search engines to improve visibility, ranking, and organic traffic growth.",
        gradient: "from-red-500 to-rose-500"
    },
    {
        title: "Content Writer",
        description: "Crafting compelling, SEO-optimized content that engages audiences and drives brand storytelling.",
        gradient: "from-amber-500 to-orange-500"
    },
    {
        title: "Deployment",
        description: "Streamlining deployment pipelines with Vercel, AWS, and modern CI/CD practices for reliable scaling.",
        gradient: "from-emerald-500 to-teal-500"
    },
    
    {
        title: "Content Manager",
        description: "Architecting robust server-side solutions, APIs, and database structures using Node.js and modern databases.",
        gradient: "from-indigo-500 to-violet-500"
    }
];

export default function Services() {
    return (
        <section id="services" className="relative z-10 bg-[#121212] py-15 px-4 md:px-8 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-15 text-center"
                >
                    <h2 className="text-4xl mb-3 md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40  py-3">
                        My Services
                    </h2>
                    <div className="h-1 mb-20 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto" />
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                       This are my some Professional digital services tailored as per your needs,  <a href="#contact" className="underline bg-gradient-to-r from-purple-500 to-blue-500 font-bold text-transparent bg-clip-text">contact me</a> for more details.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden hover:border-white/20 transition-colors h-full flex flex-col"
                        >
                            {/* Blooming Light Effect */}
                            <div className={`absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-gradient-to-br ${service.gradient} opacity-20 blur-3xl group-hover:opacity-60 transition-opacity`} />

                            <div className="relative z-10 flex-grow">
                                <h3 className="text-2xl font-bold text-white mb-8">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{service.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
