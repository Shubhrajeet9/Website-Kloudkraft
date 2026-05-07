import React from "react";
import { motion } from "framer-motion";


const NewCTA = ({ onOpen, title, description }) => {
    return (
        <section className="relative w-full py-24 lg:py-32 overflow-hidden bg-white">
            {/* Background Texture & Patterns */}
            <div className="absolute inset-0 z-0">
                {/* Dotted Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" 
                     style={{ backgroundImage: 'radial-gradient(#126DFB 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
                
                {/* Mesh Gradients / Blobs */}
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-100/30 rounded-full blur-[120px]" />
                <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-blue-50/50 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.2,
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                    className="bg-gradient-to-b from-slate-950 to-slate-500 py-4 bg-clip-text text-center text-4xl font-semibold tracking-tight text-transparent md:text-7xl font-heading"
                >
                    {title || <>Build Teams. <br className="md:hidden" />Grow Careers.</>}
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="text-slate-600 text-[16px] md:text-[18px] mt-6 max-w-2xl mx-auto font-medium leading-relaxed text-center antialiased"
                >
                    {description || "Hands-on, immersive training designed to elevate technical skills, accelerate individual careers, and drive real-world impact at scale."}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-4"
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
