import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const NewCTA = ({ onOpen }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "center center"]
    });

    const lineWidth = useTransform(scrollYProgress, [0, 1], ["4rem", "32rem"]);
    const lineOpacity = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

    return (
        <section ref={containerRef} className="relative flex min-h-[40vh] flex-col items-center justify-center overflow-hidden w-full py-16 bg-white">
            {/* Background glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[40rem] h-[12rem] bg-gradient-to-br from-blue-500/10 via-blue-400/5 to-cyan-400/5 rounded-full blur-[70px]" />
            </div>

            {/* Animated decorative top line linked to scroll */}
            <div className="relative z-10 mb-14 flex items-center justify-center h-2">
                <motion.div
                    style={{
                        width: lineWidth,
                        opacity: lineOpacity,
                        boxShadow: '0 0 16px rgba(59,130,246,0.6), 0 0 60px rgba(59,130,246,0.3)',
                    }}
                    className="h-[4px] rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                />
            </div>

            <div className="flex flex-col items-center justify-center relative w-full text-center z-10 px-4">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-gradient-to-b from-neutral-800 to-neutral-600 py-4 bg-clip-text text-center text-4xl md:text-7xl !leading-[1.15] font-medium font-heading tracking-tight text-transparent"
                >
                    Build Teams. Grow Careers.
                </motion.h2>
                
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-gray-500 text-[15px] md:text-[17px] mt-6 max-w-2xl mx-auto font-medium leading-relaxed"
                >
                    Hands-on, immersive training designed to elevate technical skills, accelerate individual careers, and drive real-world impact at scale.
                </motion.p>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4"
                >
                    <button 
                        onClick={onOpen}
                        className="bg-[#1a56db] hover:bg-[#1e429f] text-white px-8 py-3 rounded text-[15px] font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/20 flex items-center justify-center"
                    >
                        Start Your Transformation <span className="ml-2 font-normal text-lg leading-none">&rarr;</span>
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default NewCTA;
