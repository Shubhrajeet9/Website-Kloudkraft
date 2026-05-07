import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import taxilaDashboard from "@/assets/taxila-dashboard.png";
import labskraftDashboard from "@/assets/labskraft-dashboard.png";

// Simple Image shim to support the requested snippet structure
const Image = ({ src, alt, className, fill }) => {
    return (
        <img
            src={src}
            alt={alt}
            className={`${className} ${fill ? 'absolute inset-0 w-full h-full' : ''}`}
        />
    );
};

// Helper components
const MaxWidthWrapper = ({ className, children }) => (
    <div className={`max-w-6xl mx-auto px-4 md:px-8 w-full ${className || ""}`}>
        {children}
    </div>
);

const MagicBadge = ({ title }) => (
    <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-black text-white text-[13px] font-medium tracking-wide mb-6 border border-[#2563eb] shadow-[0_0_15px_rgba(37,99,235,0.3)]">
        {title}
    </div>
);

// Glassmorphic card with blue tint on hover
const MagicCard = ({ className, children }) => (
    <div className={`bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-2xl overflow-hidden transition-colors duration-500 hover:bg-[#2563eb]/5 ${className || ""}`}>
        {children}
    </div>
);

// Animated button with CSS-only sliding text effect (triggered only on button hover)
const CardButton = ({ className, variant, children }) => {
    const base = "group/btn inline-flex items-center justify-center rounded-md text-sm font-semibold transition-all duration-500 h-10 px-4 py-2 relative overflow-hidden";
    const variants = {
        default: "bg-[#2563eb] text-white hover:bg-blue-700",
        secondary: "bg-transparent text-gray-900 border border-gray-200 hover:bg-black hover:text-white hover:border-black",
    };
    return (
        <div className={`${base} ${variants[variant || "default"]} font-default ${className || ""}`}>
            <div className="relative overflow-hidden h-full w-full flex flex-col justify-center items-center">
                <span className="block whitespace-nowrap transform translate-y-0 group-hover/btn:-translate-y-[150%] transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1)">
                    {children}
                </span>
                <span className="absolute block whitespace-nowrap top-[150%] transform group-hover/btn:-translate-y-[150%] transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1)">
                    {children}
                </span>
            </div>
        </div>
    );
};

// Animation Variants for cinematic scroll entry
const headerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
};

const cardContainerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3,
        },
    },
};

const cardEnterVariant = {
    hidden: { opacity: 0, y: 40, scale: 0.96, rotateX: -15 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
    },
};

const FlagshipPrograms = () => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const words = ["success", "growth", "transformation", "innovation"];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-16 bg-[#f5f5f5] relative overflow-hidden">
            {/* Background glowing orb entry animation */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
            />

            {/* Split Section - Offerings */}
            <MaxWidthWrapper className="pt-10 relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={headerVariants}
                    className="flex flex-col w-full items-center lg:items-center justify-center py-8"
                >
                    <motion.div variants={fadeUpVariant}>
                        <MagicBadge title="Our Offerings" />
                    </motion.div>
                    <motion.h2
                        variants={fadeUpVariant}
                        className="text-center lg:text-center text-3xl md:text-5xl !leading-[1.1] font-medium font-heading text-gray-900 mt-6"
                    >
                        Flagship Programs
                    </motion.h2>
                    <motion.p
                        variants={fadeUpVariant}
                        className="mt-4 text-center lg:text-center text-lg text-gray-600 font-default max-w-lg"
                    >
                        Choose the learning path that best suits your goals.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={cardContainerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 py-8 gap-8 md:gap-12"
                    style={{ perspective: 1000 }}
                >
                    {/* Card 1 */}
                    <motion.div variants={cardEnterVariant}>
                        <Link to="/corporate-training" className="gsap-card block h-full">
                            <MagicCard className="h-full hover:scale-[1.02] transition-transform duration-300">
                                <div className="flex flex-col p-8 h-full justify-between">
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-bold text-gray-900 font-heading">Corporate Training</h3>
                                        <p className="text-gray-600 font-default">Empower your team with cutting-edge skills tailored for enterprises.</p>
                                        <ul className="space-y-2 mt-4 text-sm text-gray-700 font-medium font-default">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" /> Customized Learning Paths</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" /> Hands-on Cloud Environments</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" /> Real-time Analytics & Tracking</li>
                                        </ul>
                                    </div>
                                    <div className="mt-8">
                                        <CardButton className="w-full">Explore KXP →</CardButton>
                                    </div>
                                </div>
                            </MagicCard>
                        </Link>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div variants={cardEnterVariant}>
                        <Link to="/kruise-360" className="gsap-card block h-full">
                            <MagicCard className="h-full hover:scale-[1.02] transition-transform duration-300">
                                <div className="flex flex-col p-8 h-full justify-between">
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-bold text-gray-900 font-heading">Kruise 360</h3>
                                        <p className="text-gray-600 font-default">Comprehensive, hands-on learning for students and professionals.</p>
                                        <ul className="space-y-2 mt-4 text-sm text-gray-700 font-medium font-default">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" /> Expert-led Sessions</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" /> 24/7 Lab Access</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" /> Certification Tracking</li>
                                        </ul>
                                    </div>
                                    <div className="mt-8">
                                        <CardButton variant="secondary" className="w-full">Explore Programs →</CardButton>
                                    </div>
                                </div>
                            </MagicCard>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Integrated Single-Container Platform/Use Cases Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-12 mb-8"
                >
                    <div className="text-center mb-6">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Platform</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-2 mb-2 leading-tight">
                            One ecosystem, complete learning
                        </h2>
                        <div className="text-gray-500 text-lg max-w-2xl mx-auto h-14 flex items-center justify-center">
                            <div className="relative h-14 w-full flex justify-center items-center overflow-hidden">
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={currentWordIndex}
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -20, opacity: 0 }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                        className="absolute font-bold text-[#2563eb] text-3xl md:text-5xl capitalize tracking-tighter"
                                    >
                                        {words[currentWordIndex]}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    <Tabs defaultValue="taxila" className="w-full">
                        <div className="w-full min-h-0 py-2">
                            {/* Tabs centered inside the container */}
                            <div className="flex justify-center mb-4">
                                <TabsList className="bg-transparent h-auto p-0 gap-8 flex-wrap justify-center">
                                    <TabsTrigger
                                        value="taxila"
                                        className="rounded-full px-6 py-2 text-[15px] font-medium transition-all data-[state=active]:bg-[#2563eb] data-[state=active]:text-white text-gray-500 bg-transparent hover:text-gray-700 shadow-none border-none"
                                    >
                                        Taxila LMS
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="labskraft"
                                        className="rounded-full px-6 py-2 text-[15px] font-medium transition-all data-[state=active]:bg-[#2563eb] data-[state=active]:text-white text-gray-500 bg-transparent hover:text-gray-700 shadow-none border-none"
                                    >
                                        LabsKraft
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="assessment"
                                        className="rounded-full px-6 py-2 text-[15px] font-medium transition-all data-[state=active]:bg-[#2563eb] data-[state=active]:text-white text-gray-500 bg-transparent hover:text-gray-700 shadow-none border-none"
                                    >
                                        AI Assessment
                                    </TabsTrigger>
                                </TabsList>
                            </div>

                            <TabsContent value="taxila" className="w-full mt-0 outline-none">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                                    <div className="relative aspect-[4/3] lg:aspect-[4/3] rounded-none bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] flex items-center justify-center overflow-hidden shadow-2xl order-2 lg:order-1">
                                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                                        <div className="relative w-[85%] h-[85%] rounded-none overflow-hidden shadow-2xl">
                                            <Image src={taxilaDashboard} alt="Taxila" fill className="object-cover" />
                                        </div>
                                    </div>
                                    <motion.div 
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ type: "spring", bounce: 0.6, duration: 0.8 }}
                                        className="space-y-4 order-1 lg:order-2"
                                    >
                                        <div>
                                            <span className="text-sm font-semibold text-[#2563eb] mb-1 block tracking-wide uppercase">Learning</span>
                                            <h3 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight">
                                                Structured courses <br /> built for teams
                                            </h3>
                                        </div>
                                        <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
                                            Curriculum designed to stick. Real scenarios, real outcomes, real progress.
                                        </p>
                                        <div className="flex items-center gap-2 text-[#00bfa5] font-bold text-lg">
                                            <div className="w-5 h-5 rounded-full bg-[#00bfa5] text-white flex items-center justify-center">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                                            </div>
                                            85% higher retention rates
                                        </div>
                                    </motion.div>
                                </div>
                            </TabsContent>

                            <TabsContent value="labskraft" className="w-full mt-0 outline-none">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                                    <div className="relative aspect-[4/3] lg:aspect-[4/3] rounded-none bg-gradient-to-br from-[#3b82f6] to-[#1e40af] flex items-center justify-center overflow-hidden shadow-2xl order-2 lg:order-1">
                                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                                        <div className="relative w-[85%] h-[85%] rounded-none overflow-hidden shadow-2xl">
                                            <Image src={labskraftDashboard} alt="LabsKraft" fill className="object-cover" />
                                        </div>
                                    </div>
                                    <motion.div 
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ type: "spring", bounce: 0.6, duration: 0.8 }}
                                        className="space-y-4 order-1 lg:order-2"
                                    >
                                        <div>
                                            <span className="text-sm font-semibold text-[#2563eb] mb-1 block tracking-wide uppercase">Practice</span>
                                            <h3 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight">
                                                Interactive Labs <br /> & Environments
                                            </h3>
                                        </div>
                                        <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
                                            Gain hands-on experience by building your skills on real-world sandboxes.
                                        </p>
                                        <div className="flex items-center gap-2 text-[#00bfa5] font-bold text-lg">
                                            <div className="w-5 h-5 rounded-full bg-[#00bfa5] text-white flex items-center justify-center">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                                            </div>
                                            100% sandboxed environments
                                        </div>
                                    </motion.div>
                                </div>
                            </TabsContent>

                            <TabsContent value="assessment" className="w-full mt-0 outline-none">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                                    <div className="relative aspect-[4/3] lg:aspect-[4/3] rounded-none bg-gradient-to-br from-[#10b981] to-[#047857] flex items-center justify-center overflow-hidden shadow-2xl order-2 lg:order-1">
                                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                                        <div className="relative w-[80%] h-[80%] bg-white rounded-none shadow-2xl p-8 flex flex-col gap-4">
                                            <div className="w-full h-4 bg-gray-100 rounded-none"></div>
                                            <div className="w-3/4 h-4 bg-gray-100 rounded-none"></div>
                                            <div className="w-full h-32 bg-purple-50 rounded-none border border-purple-100 flex items-center justify-center">
                                                <div className="w-12 h-12 rounded-none bg-purple-200 animate-pulse"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <motion.div 
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ type: "spring", bounce: 0.6, duration: 0.8 }}
                                        className="space-y-4 order-1 lg:order-2"
                                    >
                                        <div>
                                            <span className="text-sm font-semibold text-[#2563eb] mb-1 block tracking-wide uppercase">Assessment</span>
                                            <h3 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] leading-tight">
                                                Intelligent Skill <br /> Evaluation
                                            </h3>
                                        </div>
                                        <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
                                            Leverage AI-driven assessments to track growth, evaluate proficiency, and identify exact skill gaps.
                                        </p>
                                        <div className="flex items-center gap-2 text-[#00bfa5] font-bold text-lg">
                                            <div className="w-5 h-5 rounded-full bg-[#00bfa5] text-white flex items-center justify-center">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                                            </div>
                                            90% accuracy in skill gap analysis
                                        </div>
                                    </motion.div>
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </motion.div>
            </MaxWidthWrapper>
        </section>
    );
};

export default FlagshipPrograms;
