'use client';

import { motion } from 'framer-motion';

const projects = [
    {
        title: 'Alpha Engine',
        category: 'WebGL / Interactive',
        description: 'A custom WebGL rendering engine built for high-performance interactive experiences.',
    },
    {
        title: 'Nimbus Core',
        category: 'Next.js / 3D',
        description: 'E-commerce platform with real-time 3D product customization and AR preview.',
    },
    {
        title: 'Aura UI',
        category: 'Design Engineering',
        description: 'Open-source animated UI component library focused on micro-interactions.',
    },
    {
        title: 'Echo Labs',
        category: 'Creative Tech',
        description: 'Immersive storytelling experiment utilizing audio-reactive visualizers.',
    }
];

export default function Projects() {
    return (
        <section className="relative z-20 bg-[#121212] min-h-screen text-white pt-24 pb-32 px-6 sm:px-12 md:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <h2 className="text-5xl md:text-8xl tracking-tighter font-medium text-white/90">
                        Selected Work
                    </h2>
                    <div className="h-[1px] w-full bg-white/10 mt-12" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                            className="group relative backdrop-blur-md bg-white/[0.03] border border-white/[0.08] rounded-3xl p-8 md:p-12 hover:bg-white/[0.05] transition-colors duration-500 overflow-hidden"
                        >
                            {/* Subtle hover gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="h-48 md:h-64 mb-8 bg-white/[0.02] rounded-2xl border border-white/[0.05] flex items-center justify-center relative overflow-hidden">
                                {/* Placeholder for project image */}
                                <span className="text-white/20 uppercase tracking-widest text-xs">Project Preview</span>
                            </div>

                            <p className="text-sm tracking-widest uppercase text-white/40 mb-3">{project.category}</p>
                            <h3 className="text-3xl md:text-4xl tracking-tight font-medium mb-4">{project.title}</h3>
                            <p className="text-white/60 text-lg leading-relaxed max-w-sm">
                                {project.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
