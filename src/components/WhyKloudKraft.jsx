import React from "react";
import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import logo from "../assets/Kloudkraft-logo.png";

const WhyKloudKraft = () => {
    return (
        <section className="bg-[#FAFBFD] py-24 lg:py-32 relative overflow-hidden font-geist">
            {/* Header */}
            <div className="max-w-4xl mx-auto px-6 text-center mb-16 lg:mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-block px-4 py-1.5 rounded-full border border-[#126DFB]/30 bg-blue-50 text-[#126DFB] font-medium text-sm mb-8"
                >
                    Why KloudKraft
                </motion.div>
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-black mb-6"
                    style={{ lineHeight: 1.1 }}
                >
                    A Smarter Way To<br className="hidden sm:block" /> Deploy Real Talent
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-500 max-w-xl mx-auto font-inter"
                >
                    Turn passive learning into clear capability<br className="hidden sm:block" /> that helps you build better teams, faster.
                </motion.p>
            </div>

            <div className="max-w-5xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row relative"
                >
                    
                    {/* Left Side - Traditional */}
                    <div className="flex-1 p-10 lg:p-14">
                        <h3 className="text-2xl font-bold text-black mb-10 tracking-tight">
                            Traditional training doesn't prove skill.
                        </h3>
                        <ul className="space-y-5">
                            {[
                                "Video courses",
                                "MCQ exams",
                                "No real environments",
                                "No measurable skill proof",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center text-[#737373] font-medium text-lg leading-relaxed">
                                    <div className="flex-shrink-0 mr-4 flex items-center justify-center">
                                        <div className="w-[22px] h-[22px] rounded-full border border-gray-200 bg-[#f7f7f7] flex items-center justify-center">
                                            <X size={12} className="text-gray-400 stroke-[3]" />
                                        </div>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Side - KloudKraft */}
                    <div className="flex-1 p-10 lg:p-14 bg-white rounded-[2rem] border-[4px] border-[#126DFB] shadow-[0_0_40px_rgba(18,109,251,0.08)] md:-ml-[2px] md:-my-[2px] z-10 relative">
                        <h3 className="text-2xl font-bold text-black mb-10 tracking-tight flex items-center gap-3">
                            <img src={logo} alt="KloudKraft" className="w-8 h-8 object-contain" />
                            KloudKraft enables organizations to:
                        </h3>
                        <ul className="space-y-5">
                            {[
                                "Run hands-on labs",
                                "Automate skill validation",
                                "Track real capability",
                                "Deploy talent faster",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center text-[#737373] font-medium text-lg leading-relaxed">
                                    <div className="flex-shrink-0 mr-4 flex items-center justify-center">
                                        <div className="w-[22px] h-[22px] rounded-full bg-[#126DFB] flex items-center justify-center">
                                            <Check size={12} className="text-white stroke-[3]" />
                                        </div>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                </motion.div>
            </div>
        </section>
    );
};

export default WhyKloudKraft;
