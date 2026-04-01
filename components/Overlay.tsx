'use client';

import { MotionValue, motion, useTransform } from 'framer-motion';

interface OverlayProps {
    scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {

    // Section 1: 0% - 20%
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

    // Section 2: 25% - 50%
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.55], [50, -50]);

    // Section 3: 55% - 80% (Leaving space for end)
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.85, 0.95], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.5, 0.95], [50, -50]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center items-center">
            {/* Section 1: Center */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
            >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-4 flex justify-center">
                    {Array.from("Vinayak").map((letter, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.1, delay: 1.3 + index * 0.1 }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </h1>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 2.2, ease: "easeIn" }}
                    className="text-xl md:text-2xl font-light text-gray-400"
                >
                    Creative Developer.
                </motion.p>
            </motion.div>

            {/* Section 2: Left */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute top-1/2 left-[10%] -translate-y-1/2 max-w-lg"
            >
                <h2 className="text-4xl md:text-5xl font-bold leading-tight text-white">
                    Not Just Another <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                        AI Guy.
                    </span>
                </h2>
            </motion.div>

            {/* Section 3: Right */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute top-1/2 right-[10%] -translate-y-1/2 max-w-lg text-right"
            >
                <h2 className="text-4xl md:text-5xl font-bold leading-tight text-white">
                    I Build Digital <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                        Experiences.
                    </span>
                </h2>
            </motion.div>
        </div>
    );
}
