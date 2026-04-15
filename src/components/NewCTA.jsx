import React from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import envelopeImg from "../assets/envelope-3d.png";

const NewCTA = ({ onOpen }) => {
    return (
        <section className="py-20 px-6 bg-[#f5f5f5]">
            <div className="container mx-auto max-w-6xl">
                <Card className="relative overflow-hidden bg-white rounded-[2.5rem] border-none shadow-xl shadow-gray-200/50 min-h-[400px] flex items-center justify-center">
                    {/* Background SVG Arcs matching the reference */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        {/* Top Left Arc */}
                        <svg
                            className="absolute -top-24 -left-20 w-[400px] h-[400px] opacity-100 text-[#126DFB]"
                            viewBox="0 0 200 200"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M-50 150C-50 50 50 -50 150 -50"
                                stroke="currentColor"
                                strokeWidth="25"
                                strokeLinecap="round"
                            />
                        </svg>

                        {/* Bottom Right Arc */}
                        <svg
                            className="absolute -bottom-24 -right-20 w-[400px] h-[400px] opacity-100 text-[#126DFB]"
                            viewBox="0 0 200 200"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M50 250C50 150 150 50 250 50"
                                stroke="currentColor"
                                strokeWidth="25"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>

                    {/* Floating 3D Envelopes */}
                    <motion.div
                        animate={{ 
                            y: [0, -20, 0],
                            rotate: [-5, 5, -5]
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute left-10 md:left-24 top-1/2 -translate-y-1/2 w-24 md:w-40 z-20 pointer-events-none hidden sm:block"
                    >
                        <img 
                            src={envelopeImg} 
                            alt="3D Envelope" 
                            className="w-full h-auto drop-shadow-2xl opacity-90 blur-[0.5px]" 
                        />
                    </motion.div>

                    <motion.div
                        animate={{ 
                            y: [0, 20, 0],
                            rotate: [5, -5, 5]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.5
                        }}
                        className="absolute right-10 md:right-24 top-1/2 -translate-y-1/2 w-24 md:w-40 z-20 pointer-events-none hidden sm:block"
                    >
                        <img 
                            src={envelopeImg} 
                            alt="3D Envelope" 
                            className="w-full h-auto drop-shadow-2xl opacity-90 blur-[0.5px] scale-x-[-1]" 
                        />
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-30 text-center px-6 max-w-2xl">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 font-geist tracking-tight leading-tight"
                        >
                            Subscribe To The<br />
                            KloudKraft Newsletter!
                        </motion.h2>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-500 text-lg md:text-xl mb-10 font-inter leading-relaxed max-w-lg mx-auto"
                        >
                            Get expert tips, updates, and smart infrastructure insights delivered straight to your inbox.
                        </motion.p>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <Button 
                                onClick={onOpen}
                                className="bg-[#126DFB] hover:bg-[#0765E8] text-white px-10 h-14 rounded-xl text-lg font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
                            >
                                Subscribe Now
                            </Button>
                        </motion.div>
                    </div>
                </Card>
            </div>
        </section>
    );
};

export default NewCTA;
