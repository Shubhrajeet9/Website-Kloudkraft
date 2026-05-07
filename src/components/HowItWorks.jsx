import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BookOpen, MonitorPlay, Zap, ShieldCheck, Target, TerminalSquare, BadgeCheck } from "lucide-react";
import { Button } from "./ui/button";

// Illustrator for Step 1: Learn
const LearnIllustrator = () => {
    return (
        <div className="relative w-full h-[220px] flex items-end justify-center overflow-hidden pt-8 bg-gradient-to-b from-transparent to-white/50">
            {/* Concentric Circles */}
            <div className="absolute w-[500px] h-[500px] border border-gray-100 rounded-full bottom-[-250px] opacity-70" />
            <div className="absolute w-[400px] h-[400px] border border-gray-100 rounded-full bottom-[-200px] text-gray-100" />
            <div className="absolute w-[300px] h-[300px] border border-blue-50 rounded-full bottom-[-150px]" />
            <div className="absolute w-[200px] h-[200px] border-[1.5px] border-blue-100 bg-blue-50/20 rounded-full bottom-[-100px] flex items-top justify-center pt-8">
                <div className="w-16 h-16 bg-white rounded-full shadow-sm border border-blue-50 flex items-center justify-center mt-2 z-10">
                    <BookOpen size={24} className="text-[#126DFB]" />
                </div>
            </div>

            {/* Orbiting Elements */}
            <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-6 top-8 w-12 h-12 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center justify-center border border-gray-50"
            >
                <MonitorPlay size={20} className="text-gray-700" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute right-8 top-16 w-14 h-14 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center justify-center border border-gray-50"
            >
                <Zap size={24} className="text-orange-500" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute left-1/4 top-4 w-10 h-10 bg-[#126DFB] rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center"
            >
                <TerminalSquare size={18} className="text-white" />
            </motion.div>
        </div>
    );
};

// Illustrator for Step 2: Practice
const PracticeIllustrator = () => {
    return (
        <div className="relative w-full h-[220px] flex flex-col items-center justify-end overflow-hidden bg-gradient-to-b from-transparent to-white/50">
            {/* Status Pills */}
            <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute top-8 left-6 z-10"
            >
                <Button variant="outline" className="rounded-full shadow-sm gap-2 h-8 px-3 bg-white hover:bg-gray-50 border-gray-200 pointer-events-none">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">Env Ready</span>
                </Button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute top-16 right-6 z-10"
            >
                <Button variant="outline" className="rounded-full shadow-sm gap-2 h-8 px-3 bg-white hover:bg-gray-50 border-blue-100 pointer-events-none">
                    <Target size={12} className="text-[#126DFB]" />
                    <span className="text-[10px] font-bold text-[#126DFB] uppercase tracking-wider">Deploying</span>
                </Button>
            </motion.div>

            {/* Dashboard / Gauge Graphic */}
            <div className="relative w-[240px] h-[120px] translate-y-4">
                <div className="absolute inset-0 bg-[#E8F1FF] rounded-t-full" />
                <div className="absolute inset-[15px] bg-[#126DFB] rounded-t-full backdrop-blur-sm" />
                
                {/* Segments/Ticks inside gauge */}
                <div className="absolute inset-x-0 bottom-0 h-full flex justify-center items-end pb-2">
                    <div className="w-[120px] h-[60px] bg-white rounded-t-full shadow-inner flex justify-center items-end pb-4 z-10 border-b-0 border border-gray-100">
                        <span className="text-xs font-bold text-gray-800">VM 01</span>
                    </div>
                </div>

                {/* Needle */}
                <motion.div
                    animate={{ rotate: [-40, 20, 60, 45] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bg-gray-800 w-[4px] h-[60px] bottom-0 left-1/2 -ml-[2px] origin-bottom rounded-full z-20"
                >
                    <div className="w-3 h-3 rounded-full bg-gray-800 absolute -bottom-1 -left-1" />
                </motion.div>

                {/* Dashboard Base */}
                <div className="absolute bottom-0 w-[280px] h-[10px] bg-gray-100 -left-[20px] rounded-t-lg z-30" />
            </div>
        </div>
    );
};

// Illustrator for Step 3: Validate
const ValidateIllustrator = () => {
    return (
        <div className="relative w-full h-[220px] flex items-end justify-center overflow-hidden pb-4 bg-gradient-to-b from-transparent to-white/50">
            {/* Folder / Envelope Base */}
            <div className="relative w-[200px] h-[130px] z-10">
                {/* Envelope Back */}
                <div className="absolute inset-0 bg-gray-200 rounded-lg" />
                
                {/* Envelope Flap (Open) */}
                <div className="absolute -top-[60px] left-0 w-0 h-0 border-l-[100px] border-r-[100px] border-b-[60px] border-x-transparent border-b-gray-100 origin-bottom scale-y-[-1]" />

                {/* Flying Certifications / Pills using Shadcn Buttons */}
                <motion.div
                    animate={{ y: [-10, -25, -10], opacity: [0.9, 1, 0.9] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-12 left-1/2 -translate-x-1/2 z-0"
                >
                    <Button className="rounded-full shadow-lg shadow-blue-500/20 gap-2 h-10 px-5 bg-[#126DFB] hover:bg-[#126DFB]/90 text-white border-[2px] border-white pointer-events-none">
                        <BadgeCheck size={16} />
                        <span className="text-xs font-bold font-geist">Skill Verified</span>
                    </Button>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -15, 0], x: [-15, -25, -15], rotate: [-10, -5, -10] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute -top-4 -left-6 z-0"
                >
                    <Button variant="outline" className="rounded-full shadow-md gap-1.5 h-8 px-3 bg-white text-gray-700 pointer-events-none">
                        <ShieldCheck size={14} className="text-emerald-500" />
                        <span className="text-[10px] font-bold">100% Secure</span>
                    </Button>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -10, 0], x: [15, 25, 15], rotate: [10, 5, 10] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -top-2 -right-6 z-0"
                >
                    <Button variant="outline" className="rounded-full shadow-md h-8 px-3 bg-white text-gray-700 pointer-events-none">
                        <span className="text-[10px] font-bold font-mono text-gray-600">Score: 98/100</span>
                    </Button>
                </motion.div>


                {/* Envelope Front Panels */}
                <div className="absolute bottom-0 left-0 w-0 h-0 border-l-[100px] border-r-[100px] border-b-[70px] border-x-transparent border-b-gray-50 z-20 drop-shadow-[0_-4px_4px_rgba(0,0,0,0.02)]" />
                <div className="absolute inset-0 border-l-[100px] border-r-[100px] border-t-[80px] border-b-[50px] border-t-transparent border-b-transparent border-l-white border-r-white rounded-lg z-10 shadow-[inner_0_0_10px_rgba(0,0,0,0.1)]" />
            </div>
            
        </div>
    );
};

const HowItWorks = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Subtly move the cards up as you scroll down
    const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
    const y2 = useTransform(scrollYProgress, [0, 1], [80, -80]);
    const y3 = useTransform(scrollYProgress, [0, 1], [110, -110]);

    return (
        <section ref={sectionRef} className="bg-[#FAFBFD] py-24 lg:py-32 relative overflow-hidden font-geist">
            {/* Header */}
            <div className="max-w-4xl mx-auto px-6 text-center mb-16 lg:mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="inline-block px-5 py-1.5 rounded-full border border-[#126DFB]/30 bg-[#126DFB]/5 text-[#126DFB] font-medium text-sm mb-8"
                >
                    How It Works
                </motion.div>
                
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-black mb-6"
                    style={{ lineHeight: 1.1 }}
                >
                    Build Real Capability<br className="hidden sm:block" /> In 3 Simple Steps
                </motion.h2>
                
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-gray-500 max-w-xl mx-auto font-inter"
                >
                    From theoretical knowledge to proven capability—learn, practice, and validate skills in three simple steps.
                </motion.p>
            </div>

            {/* Cards Grid */}
            <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    
                    {/* Step 1 */}
                    <motion.div 
                        style={{ y: y1 }}
                        className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col h-[400px]"
                    >
                        <div className="p-8 pb-4 flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">
                                1. Learn
                            </h3>
                            <p className="text-gray-500 font-medium">
                                Interactive labs and scenarios
                            </p>
                        </div>
                        <LearnIllustrator />
                    </motion.div>

                    {/* Step 2 */}
                    <motion.div 
                        style={{ y: y2 }}
                        className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col h-[400px]"
                    >
                        <div className="p-8 pb-4 flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">
                                2. Practice
                            </h3>
                            <p className="text-gray-500 font-medium">
                                Real-world environments
                            </p>
                        </div>
                        <PracticeIllustrator />
                    </motion.div>

                    {/* Step 3 */}
                    <motion.div 
                        style={{ y: y3 }}
                        className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col h-[400px]"
                    >
                        <div className="p-8 pb-4 flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">
                                3. Validate
                            </h3>
                            <p className="text-gray-500 font-medium">
                                Automated skill evaluation
                            </p>
                        </div>
                        <ValidateIllustrator />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
