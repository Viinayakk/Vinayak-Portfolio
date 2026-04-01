'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValueEvent, motion } from 'framer-motion';
import Overlay from './Overlay';

interface ScrollyCanvasProps {
    imageUrls: string[];
}

export default function ScrollyCanvas({ imageUrls }: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const targetRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end end']
    });

    // Transform scroll progress to frame index
    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, imageUrls.length - 1]);

    useEffect(() => {
        // Preload images
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        // Maintain order
        imageUrls.forEach((url, index) => {
            const img = new Image();
            img.src = url;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === imageUrls.length) {
                    setIsLoaded(true);
                }
            };
            loadedImages[index] = img;
        });

        setImages(loadedImages);
    }, [imageUrls]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !isLoaded || images.length === 0) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Floor the index to get an integer
        const frameIndex = Math.min(
            Math.max(Math.floor(index), 0),
            images.length - 1
        );

        const img = images[frameIndex];
        if (!img) return;

        // Canvas sizing logic (Cover)
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        } else {
            drawWidth = canvasHeight * imgRatio;
            drawHeight = canvasHeight;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Re-render current frame
                renderFrame(currentIndex.get());
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Init size

        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, currentIndex]);

    // Animation Loop
    useMotionValueEvent(currentIndex, "change", (latest) => {
        renderFrame(latest);
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) renderFrame(0);
    }, [isLoaded]);

    return (
        <div ref={targetRef} className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover block"
                />

                <Overlay scrollYProgress={scrollYProgress} />

                {/* Loading Indicator */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black text-white mix-blend-difference z-50">
                        <p className="text-xl font-mono tracking-widest animate-pulse">LOADING EXPERIENCE...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
