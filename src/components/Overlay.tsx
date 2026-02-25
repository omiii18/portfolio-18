'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function Overlay() {
    const { scrollYProgress } = useScroll();

    // Different text sections fading in and out at different scroll ranges.
    // We use the page's overall scroll, or the canvas scroll? 
    // It's often easier to map directly over [0,1] of the document, but since the
    // scrolly canvas takes 500vh, most of the doc is that. Let's map it across [0, 0.8].

    // Section 1 (0% to 20%)
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);

    // Section 2 (25% to 45%)
    const y2 = useTransform(scrollYProgress, [0.2, 0.45], [100, -100]);
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.45], [0, 1, 1, 0]);

    // Section 3 (50% to 70%)
    const y3 = useTransform(scrollYProgress, [0.45, 0.7], [100, -100]);
    const opacity3 = useTransform(scrollYProgress, [0.45, 0.55, 0.65, 0.7], [0, 1, 1, 0]);

    return (
        <div className="fixed inset-0 pointer-events-none z-10 flex flex-col items-center justify-center h-screen overflow-hidden text-white/90 px-6 sm:px-12 selection:bg-white selection:text-black">

            {/* SECTION 1: Center */}
            <motion.div
                style={{ y: y1, opacity: opacity1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center pb-20"
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">
                    Omkar Karne
                </h1>
                <p className="text-xl md:text-2xl tracking-widest uppercase text-white/60">
                    Creative Developer
                </p>
            </motion.div>

            {/* SECTION 2: Left aligned */}
            <motion.div
                style={{ y: y2, opacity: opacity2 }}
                className="absolute top-1/2 -translate-y-1/2 left-6 md:left-24 max-w-xl"
            >
                <h2 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
                    I build <br />
                    <span className="italic font-light text-white/50">digital experiences.</span>
                </h2>
            </motion.div>

            {/* SECTION 3: Right aligned */}
            <motion.div
                style={{ y: y3, opacity: opacity3 }}
                className="absolute top-1/2 -translate-y-1/2 right-6 md:right-24 max-w-xl text-right"
            >
                <h2 className="text-4xl md:text-6xl font-medium tracking-tight">
                    Bridging design <br />
                    <span className="font-serif italic text-white/50">and engineering.</span>
                </h2>
            </motion.div>

        </div>
    );
}
