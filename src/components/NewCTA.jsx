import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "./ui/lamp";

const NewCTA = ({ onOpen }) => {
    return (
        <section className="relative w-full bg-[#0a0a0a]">
            <LampContainer>
                <motion.h2
                    initial={{ opacity: 0.5, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 0.3,
                        duration: 0.8,
                        ease: "easeInOut",
                    }}
                    className="mt-8 bg-gradient-to-b from-white to-gray-400 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl font-heading"
                >
                    Build Teams. <br className="md:hidden" />Grow Careers.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
                    className="text-gray-400 text-[15px] md:text-[17px] mt-6 max-w-2xl mx-auto font-medium leading-relaxed text-center"
                >
                    Hands-on, immersive training designed to elevate technical skills, accelerate individual careers, and drive real-world impact at scale.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4"
                >
                    <button
                        onClick={onOpen}
                        className="bg-[#1a56db] hover:bg-[#1e429f] text-white px-8 py-3 rounded text-[15px] font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/20 flex items-center justify-center"
                    >
                        Start Your Transformation <span className="ml-2 font-normal text-lg leading-none">&rarr;</span>
                    </button>
                </motion.div>
            </LampContainer>
        </section>
    );
};

export default NewCTA;
