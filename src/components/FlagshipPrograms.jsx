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
            loading="lazy"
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

const TaxilaAnimation = () => {
    return (
        <div className="relative w-full h-full bg-[#0a0a0a] rounded-xl overflow-hidden border border-white/10 shadow-2xl flex flex-col font-sans">
            {/* Header / Nav */}
            <div className="h-12 border-b border-white/5 bg-white/[0.02] flex items-center justify-between px-4">
                <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
                    </div>
                    <div className="h-4 w-px bg-white/10 mx-2" />
                    <div className="text-[10px] text-white/40 font-medium tracking-[0.2em] uppercase">Taxila Platform</div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/10 border border-white/10" />
                </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar Mockup */}
                <div className="w-16 border-r border-white/5 bg-white/[0.01] flex flex-col items-center py-6 gap-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className={`w-8 h-8 rounded-lg border ${i === 1 ? 'bg-blue-500/20 border-blue-500/40 text-blue-400' : 'bg-white/5 border-white/5 text-white/20'} flex items-center justify-center`}>
                            <div className="w-4 h-4 bg-current rounded-sm opacity-50" />
                        </div>
                    ))}
                </div>

                {/* Main Content */}
                <div className="flex-1 p-6 space-y-8 overflow-hidden">
                    <div className="space-y-2">
                        <h4 className="text-xl font-bold text-white tracking-tight">Cloud Architecture Masterclass</h4>
                        <div className="flex items-center gap-2">
                            <div className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase tracking-wider">Module 4</div>
                            <div className="text-[10px] text-white/30 uppercase font-medium">8 Lessons Left</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-4">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <div className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Your Progress</div>
                                    <div className="text-2xl font-black text-white">85<span className="text-sm text-white/40 font-medium ml-1">%</span></div>
                                </div>
                                <motion.div 
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ repeat: Infinity, duration: 2 }}
                                    className="px-3 py-1 rounded-lg bg-[#27c93f]/20 border border-[#27c93f]/30 text-[10px] font-black text-[#27c93f] uppercase tracking-tighter"
                                >
                                    On Track
                                </motion.div>
                            </div>
                            <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: "0%" }}
                                    animate={{ width: "85%" }}
                                    transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            {[
                                { title: "Introduction to VPC", time: "12:40", active: false, done: true },
                                { title: "Subnetting Deep Dive", time: "24:15", active: true, done: false },
                                { title: "Gateways & Routing", time: "18:02", active: false, done: false }
                            ].map((lesson, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + (i * 0.2) }}
                                    className={`flex items-center justify-between p-3 rounded-lg border ${lesson.active ? 'bg-white/10 border-white/20' : 'bg-transparent border-transparent opacity-40'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${lesson.done ? 'bg-[#27c93f] text-black' : lesson.active ? 'bg-blue-500 text-white' : 'border border-white/20'}`}>
                                            {lesson.done ? <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                                        </div>
                                        <span className="text-xs font-semibold text-white/90">{lesson.title}</span>
                                    </div>
                                    <span className="text-[10px] font-mono text-white/40">{lesson.time}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const LabsKraftAnimation = () => {
    const [code, setCode] = useState("");
    const fullCode = "def validate_cluster(nodes):\n    return all(n.is_healthy for n in nodes)\n\n# Monitoring active VM metrics\nif __name__ == '__main__':\n    print(validate_cluster(vm_nodes))";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setCode(fullCode.slice(0, i));
            i++;
            if (i > fullCode.length) clearInterval(interval);
        }, 30);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-full bg-[#0d0d0d] rounded-xl overflow-hidden border border-white/10 shadow-2xl flex flex-col font-mono">
            {/* VS Code Style Title Bar */}
            <div className="h-9 bg-[#1a1a1a] flex items-center justify-between px-3">
                <div className="flex items-center gap-6">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56]/20 border border-[#ff5f56]/40" />
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]/20 border border-[#ffbd2e]/40" />
                        <div className="w-3 h-3 rounded-full bg-[#27c93f]/20 border border-[#27c93f]/40" />
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-[#0d0d0d] rounded-t-md border-x border-t border-white/5 text-[10px] text-white/60">
                        <div className="w-3 h-3 bg-[#306998] rounded-sm" />
                        solution.py
                    </div>
                </div>
                <div className="text-[10px] text-white/20 font-bold uppercase tracking-widest">LabsKraft IDE</div>
            </div>

            <div className="flex flex-1 overflow-hidden">
                {/* VS Code Side Bar */}
                <div className="w-12 bg-[#1a1a1a] border-r border-white/5 flex flex-col items-center py-4 gap-4">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className={`w-6 h-6 opacity-40 ${i === 1 ? 'text-white opacity-100' : 'text-white/20'}`}>
                            <div className="w-full h-full bg-current rounded opacity-20" />
                        </div>
                    ))}
                </div>

                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Editor */}
                    <div className="flex-1 p-4 relative">
                        <div className="absolute left-0 top-0 bottom-0 w-10 bg-white/[0.02] border-r border-white/5 flex flex-col items-center py-4 gap-1 text-[10px] text-white/10 font-mono">
                            {[1, 2, 3, 4, 5, 6, 7].map(i => <div key={i}>{i}</div>)}
                        </div>
                        <div className="pl-10">
                            <pre className="text-[11px] leading-relaxed whitespace-pre-wrap">
                                <span className="text-[#c678dd]">def</span> <span className="text-[#61afef]">validate_cluster</span>(<span className="text-[#d19a66]">nodes</span>):
                                <br />
                                <span className="text-white/80">{code.split('\n')[1] || ''}</span>
                                <br />
                                <span className="text-white/20">...</span>
                            </pre>
                        </div>
                    </div>

                    {/* Integrated Terminal */}
                    <motion.div 
                        initial={{ y: 20 }}
                        animate={{ y: 0 }}
                        className="h-32 bg-[#0a0a0a] border-t border-white/10 p-4 font-mono"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <div className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Terminal</div>
                            <div className="flex-1 h-px bg-white/5" />
                        </div>
                        <div className="space-y-1">
                            <div className="flex gap-2 text-[11px]">
                                <span className="text-green-500">➜</span>
                                <span className="text-blue-400">~/vm-cluster</span>
                                <span className="text-white/40">python solution.py</span>
                            </div>
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 2.5 }}
                                className="text-[11px] text-white/80"
                            >
                                <span className="text-green-400">Success:</span> Environment metrics validated.
                            </motion.div>
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 3 }}
                                className="flex items-center gap-2"
                            >
                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                <span className="text-[10px] text-red-500 font-bold uppercase">Live VM Session Active</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

const AssessmentAnimation = () => {
    const [command, setCommand] = useState("");
    const fullCommand = "sudo kloud-validate --env prod";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setCommand(fullCommand.slice(0, i));
            i++;
            if (i > fullCommand.length) clearInterval(interval);
        }, 60);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-full bg-[#050505] rounded-xl overflow-hidden border border-white/10 shadow-2xl flex flex-col font-mono">
            {/* Terminal Header */}
            <div className="h-10 bg-white/[0.03] border-b border-white/5 flex items-center justify-between px-4">
                <div className="flex items-center gap-6">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    </div>
                    <div className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Deployment Audit</div>
                </div>
                <div className="text-[10px] text-white/10">zsh — 80x24</div>
            </div>

            <div className="flex-1 p-6 space-y-6">
                <div className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold mt-0.5">➜</span>
                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <span className="text-purple-400 font-bold italic">main</span>
                            <span className="text-white border-r-2 border-white animate-pulse-fast pr-1">
                                {command}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="space-y-2 pl-6">
                    {[
                        { test: "Network Security Audit", time: "124ms" },
                        { test: "Storage Persistence Check", time: "89ms" },
                        { test: "IAM Least Privilege Audit", time: "256ms" }
                    ].map((item, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 2 + (i * 0.4) }}
                            className="flex items-center gap-3 text-[11px]"
                        >
                            <div className="w-4 h-4 rounded bg-[#27c93f]/20 flex items-center justify-center">
                                <svg className="w-2.5 h-2.5 text-[#27c93f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <span className="text-white/60">{item.test}</span>
                            <div className="flex-1 border-b border-white/5 border-dotted mx-2" />
                            <span className="text-white/20 font-mono italic">{item.time}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 4, type: "spring", damping: 12 }}
                    className="mt-4 p-4 rounded-xl bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 flex items-center justify-between shadow-inner"
                >
                    <div className="space-y-1">
                        <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Global Readiness</div>
                        <div className="text-3xl font-black text-white tracking-tighter">98<span className="text-sm text-white/40 font-medium">%</span></div>
                    </div>
                    <div className="w-12 h-12 rounded-full border-2 border-[#27c93f]/30 flex items-center justify-center relative">
                        <div className="absolute inset-0 rounded-full border-t-2 border-[#27c93f] animate-spin-slow" />
                        <svg className="w-6 h-6 text-[#27c93f]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const FlagshipPrograms = () => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [activeTab, setActiveTab] = useState("taxila");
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

                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <div className="w-full min-h-0 py-2">
                            {/* Tabs centered inside the container */}
                            <div className="flex justify-center mb-4">
                                <TabsList className="bg-transparent h-auto p-0 gap-8 flex-wrap justify-center border-none">
                                    <TabsTrigger
                                        value="taxila"
                                        className="relative rounded-full px-6 py-2 text-[15px] font-medium transition-all text-gray-500 bg-transparent hover:text-gray-700 shadow-none border-none overflow-hidden group"
                                    >
                                        {activeTab === "taxila" && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 bg-[#2563eb]"
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        <span className={`relative z-10 transition-colors duration-300 ${activeTab === "taxila" ? "text-white" : ""}`}>Taxila LMS</span>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="labskraft"
                                        className="relative rounded-full px-6 py-2 text-[15px] font-medium transition-all text-gray-500 bg-transparent hover:text-gray-700 shadow-none border-none overflow-hidden group"
                                    >
                                        {activeTab === "labskraft" && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 bg-[#2563eb]"
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        <span className={`relative z-10 transition-colors duration-300 ${activeTab === "labskraft" ? "text-white" : ""}`}>LabsKraft</span>
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="assessment"
                                        className="relative rounded-full px-6 py-2 text-[15px] font-medium transition-all text-gray-500 bg-transparent hover:text-gray-700 shadow-none border-none overflow-hidden group"
                                    >
                                        {activeTab === "assessment" && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 bg-[#2563eb]"
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        <span className={`relative z-10 transition-colors duration-300 ${activeTab === "assessment" ? "text-white" : ""}`}>AI Assessment</span>
                                    </TabsTrigger>
                                </TabsList>
                            </div>

                            <TabsContent value="taxila" className="w-full mt-0 outline-none">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                                    <div className="relative aspect-[4/3] lg:aspect-[4/3] rounded-none bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] p-4 flex items-center justify-center overflow-hidden shadow-2xl order-2 lg:order-1">
                                        <TaxilaAnimation />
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
                                    <div className="relative aspect-[4/3] lg:aspect-[4/3] rounded-none bg-gradient-to-br from-[#3b82f6] to-[#1e40af] p-4 flex items-center justify-center overflow-hidden shadow-2xl order-2 lg:order-1">
                                        <LabsKraftAnimation />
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
                                    <div className="relative aspect-[4/3] lg:aspect-[4/3] rounded-none bg-gradient-to-br from-[#10b981] to-[#047857] p-4 flex items-center justify-center overflow-hidden shadow-2xl order-2 lg:order-1">
                                        <AssessmentAnimation />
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
