"use client";

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    Terminal,
    Code2,
    Rocket,
    Server,
    ShieldCheck,
    Sparkles,
    GraduationCap,
    Layout,
    PlayCircle,
    Cloud,
    Database,
    Globe,
} from "lucide-react";

import awsLogo from "../assets/aws-logo.png";
import azureLogo from "../assets/azure-logo.png";
import gcpLogo from "../assets/gcp-logo.png";
import LabsKraftMockUI from "./LabsKraftMockUI";

/* ========================================
   CONSTANTS & ASSETS
======================================== */
const NOISE_PATTERN = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`,
};

/* ========================================
   ANIMATION VARIANTS
======================================== */
const textVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.35, ease: "easeInOut" } },
};

const visualVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, x: 20, transition: { duration: 0.35, ease: "easeInOut" } },
};

/* ========================================
   FLOATING PARTICLES (M3 EXPRESSIVE)
======================================== */
const FloatingParticles = ({ color }) => {
    const particles = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 6 + 2,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5,
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className={`absolute rounded-full opacity-30 mix-blend-multiply ${color}`}
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                    }}
                    animate={{
                        y: [0, -100, 0],
                        x: [0, Math.random() * 50 - 25, 0],
                        opacity: [0, 0.5, 0],
                        scale: [0.5, 1.5, 0.5],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: p.delay,
                    }}
                />
            ))}
        </div>
    );
};

/* ========================================
   BROWSER WINDOW (COLORFUL GLOW)
======================================== */
const BrowserWindow = ({ children, title, accent, glowColor, url }) => (
    <div className="relative w-full max-w-[90vw] sm:max-w-4xl mx-auto lg:ml-auto aspect-square sm:aspect-[16/10] perspective-1000">
        <motion.div
            className="absolute inset-0 glass-morphism rounded-2xl overflow-hidden z-10 flex flex-col"
            initial={{ rotateY: 5, rotateX: 2, opacity: 0 }}
            animate={{ rotateY: 0, rotateX: 0, opacity: 1 }}
            whileHover={{
                scale: 1.02,
                rotateY: -2,
                rotateX: 1,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
        >
            <div className="h-10 border-b border-slate-100 flex items-center px-4 justify-between bg-indigo-50/50">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="px-3 py-1 rounded-md bg-slate-50 border border-slate-100 flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${accent}`} />
                    {url ? (
                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-mono text-muted-foreground tracking-wide hover:text-blue-600 hover:underline transition-colors"
                        >
                            {url}
                        </a>
                    ) : (
                        <span className="text-[10px] font-mono text-muted-foreground tracking-wide">
                            https://{title.toLowerCase()}.com
                        </span>
                    )}
                </div>
                <div className="w-4" />
            </div>
            <div className="flex-1 relative overflow-hidden bg-slate-50/80">{children}</div>
        </motion.div>
        <div
            className="absolute -inset-8 -z-10 rounded-[40px] blur-3xl opacity-40 transition-colors duration-700"
            style={{ background: glowColor }}
        />
    </div>
);

/* ========================================
   CLOUD LOGO CARD (Enhanced Hover Effects)
======================================== */
const CloudLogoCard = ({
    src,
    alt,
    position,
    animationDelay,
    color = "#3b82f6",
    onHover,
}) => {
    const cardRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        setIsHovered(true);
        if (onHover) onHover();
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    return (
        <motion.div
            ref={cardRef}
            className="absolute max-lg:relative group cursor-pointer z-20 max-lg:flex-shrink-0"
            style={position}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0],
            }}
            transition={{
                opacity: {
                    duration: 0.8,
                    delay: parseFloat(animationDelay) || 0,
                    ease: "easeOut",
                },
                scale: {
                    duration: 0.8,
                    delay: parseFloat(animationDelay) || 0,
                    ease: "easeOut",
                },
                y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: parseFloat(animationDelay) || 0,
                },
            }}
            whileHover={{
                scale: 1.1,
                rotateY: 10,
                rotateX: 5,
                z: 50,
                transition: { duration: 0.3 },
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            tabIndex={0}
            role="button"
            aria-label={alt}
        >
            <motion.div className="relative w-36 sm:w-44 md:w-40 h-36 sm:h-44 md:h-40 max-lg:w-24 max-lg:h-24 sm:max-lg:w-28 sm:max-lg:h-28 md:max-lg:w-32 md:max-lg:h-32 bg-indigo-50/50 dark:bg-slate-800/90 backdrop-blur-xl rounded-3xl max-lg:rounded-2xl shadow-2xl border border-indigo-100 dark:border-slate-700/20 overflow-hidden">
                <motion.div
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{
                        background: `linear-gradient(135deg, ${color}20, transparent 70%)`,
                    }}
                    animate={{
                        opacity: isHovered ? 1 : 0,
                    }}
                />
                <div className="relative z-10 w-full h-full flex items-center justify-center p-4 max-lg:p-2">
                    <motion.img
                        src={src}
                        alt={alt}
                        className="w-full h-auto max-w-20 sm:max-w-24 md:max-w-24 max-lg:max-w-12 sm:max-lg:max-w-14 md:max-lg:max-w-16 object-contain filter drop-shadow-lg"
                        draggable="false"
                        whileHover={{
                            scale: 1.1,
                            rotate: 5,
                            transition: { duration: 0.3 },
                        }}
                        onError={(e) => {
                            console.error(`Failed to load image: ${src}`);
                            e.target.style.display = "none";
                        }}
                    />
                </div>
                <motion.div
                    className="absolute inset-0"
                    animate={{
                        opacity: isHovered ? 1 : 0,
                    }}
                    transition={{ duration: 0.7 }}
                >
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                        animate={{
                            x: isHovered ? ["-100%", "200%"] : "-100%",
                        }}
                        transition={{
                            duration: 0.8,
                            ease: "easeInOut",
                        }}
                    />
                </motion.div>
            </motion.div>

            <motion.div
                className="absolute inset-0 rounded-3xl max-lg:rounded-2xl blur-xl"
                style={{
                    background: `radial-gradient(circle, ${color}40, transparent 70%)`,
                    transform: "scale(1.5)",
                }}
                animate={{
                    opacity: isHovered ? 0.6 : 0,
                }}
                transition={{ duration: 0.5 }}
            />
        </motion.div>
    );
};

/* ========================================
   VISUAL MOCKUPS
======================================== */
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const LabskraftVisual = () => (
    <BrowserWindow
        title="Labskraft"
        accent="bg-blue-500"
        glowColor="linear-gradient(to bottom right, #3b82f6, #60a5fa)"
        url="https://labskraft.com"
    >
        <LabsKraftMockUI />
    </BrowserWindow>
);

const TaxilaVisual = () => (
    <BrowserWindow
        title="Taxila"
        accent="bg-violet-500"
        glowColor="linear-gradient(to bottom right, #8b5cf6, #c084fc)"
        url="https://taxila.labskraft.com"
    >
        <motion.div className="flex h-full bg-slate-50 font-sans" variants={containerVariants} initial="hidden" animate="visible">
            {/* Sidebar */}
            <div className="hidden sm:flex w-12 sm:w-14 border-r border-slate-200 bg-white flex-col items-center py-4 gap-3 flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-foreground flex items-center justify-center font-bold text-sm">T</div>
                <div className="w-full h-px bg-slate-100" />
                {[GraduationCap, Sparkles, Database, Globe].map((Icon, i) => (
                    <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === 0 ? "bg-violet-50 text-violet-600" : "text-muted-foreground hover:bg-slate-50"}`}>
                        <Icon size={14} />
                    </div>
                ))}
            </div>
            {/* Main Content */}
            <div className="flex-1 p-3 sm:p-4 overflow-hidden flex flex-col h-full">
                <motion.div variants={itemVariants} className="flex justify-between items-center mb-3 sm:mb-4 flex-shrink-0">
                    <div>
                        <h2 className="text-sm font-bold text-slate-900">Learning Dashboard</h2>
                        <p className="text-[10px] text-muted-foreground">AI-Powered Adaptive Learning</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center">
                            <Sparkles size={10} className="text-foreground" />
                        </div>
                    </div>
                </motion.div>
                {/* Stats Row */}
                <div className="grid grid-cols-2 min-[450px]:grid-cols-3 gap-2 mb-3 sm:mb-4 flex-shrink-0">
                    {[
                        { label: "Courses", val: "12", color: "text-violet-600" },
                        { label: "Hours", val: "48.5", color: "text-fuchsia-600" },
                        { label: "Streak", val: "7 🔥", color: "text-amber-600" },
                    ].map((stat, i) => (
                        <motion.div key={i} variants={itemVariants} className={`bg-white p-2 rounded-lg border border-slate-100 shadow-sm text-center ${i === 2 ? "min-[450px]:col-span-1 col-span-2" : ""}`}>
                            <div className="text-[9px] text-muted-foreground uppercase tracking-tighter sm:tracking-normal">{stat.label}</div>
                            <div className={`text-sm sm:text-base font-bold ${stat.color}`}>{stat.val}</div>
                        </motion.div>
                    ))}
                </div>
                {/* AI Recommendation Card */}
                <motion.div variants={itemVariants} className="bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-xl p-2 sm:p-3 mb-3 text-foreground shadow-lg flex-shrink-0">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles size={12} />
                        <span className="text-[10px] font-bold uppercase tracking-wide">AI Recommendation</span>
                    </div>
                    <p className="text-[11px] opacity-90">Based on your progress, try "Advanced Kubernetes" next!</p>
                    <div className="mt-2 flex gap-2">
                        <button className="text-[9px] bg-indigo-50/50 px-2 py-1 rounded-full hover:bg-indigo-50/50 transition">Start Now</button>
                        <button className="text-[9px] bg-indigo-50/50 px-2 py-1 rounded-full hover:bg-indigo-50/50 transition">Later</button>
                    </div>
                </motion.div>
                {/* Current Course */}
                <motion.div variants={itemVariants} className="bg-white rounded-xl border border-slate-100 shadow-sm flex-1 overflow-hidden flex flex-col min-h-0">
                    <div className="px-3 py-2 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="text-[10px] font-bold text-slate-800">Continue Learning</h3>
                        <span className="text-[9px] text-violet-600 font-medium">View All</span>
                    </div>
                    <div className="p-2 space-y-2 overflow-y-auto">
                        {[
                            { name: "AWS Solutions Architect", progress: 78, icon: "☁️" },
                            { name: "Docker & Containers", progress: 45, icon: "🐳" },
                        ].map((course, i) => (
                            <motion.div key={i} variants={itemVariants} className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] font-medium text-slate-700">{course.icon} {course.name}</span>
                                    <span className="text-[9px] text-violet-600 font-bold">{course.progress}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${course.progress}%` }}
                                        transition={{ duration: 1, delay: 0.5 + i * 0.2 }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    </BrowserWindow>
);

const KruiseVisual = () => (
    <BrowserWindow
        title="Kruise360"
        accent="bg-sky-500"
        glowColor="linear-gradient(to bottom right, #1cc2f3, #73ebd4)"
        url="https://kruise360.com"
    >
        <motion.div className="flex h-full bg-slate-50 font-sans" variants={containerVariants} initial="hidden" animate="visible">
            {/* Sidebar */}
            <div className="hidden sm:flex w-12 sm:w-14 border-r border-slate-200 bg-white flex-col items-center py-4 gap-3 flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-[linear-gradient(248.02deg,#86f3b5_0%,#0ebce0_48%,#0084ff_100%)] text-foreground flex items-center justify-center font-bold text-sm">K</div>
                <div className="w-full h-px bg-slate-100" />
                {[Rocket, Code2, PlayCircle, ShieldCheck].map((Icon, i) => (
                    <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === 0 ? "bg-sky-50 text-sky-600" : "text-muted-foreground hover:bg-slate-50"}`}>
                        <Icon size={14} />
                    </div>
                ))}
            </div>
            {/* Main Content */}
            <div className="flex-1 p-3 sm:p-4 overflow-hidden flex flex-col h-full">
                <motion.div variants={itemVariants} className="flex justify-between items-center mb-3 sm:mb-4 flex-shrink-0">
                    <div>
                        <h2 className="text-sm font-bold text-slate-900">Career Dashboard</h2>
                        <p className="text-[10px] text-muted-foreground">Cohort Jan 2025 • Week 4</p>
                    </div>
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                        <span className="text-[9px] text-sky-600 font-medium">Live Session</span>
                    </div>
                </motion.div>
                {/* Stats Row */}
                <div className="grid grid-cols-2 min-[450px]:grid-cols-3 gap-2 mb-3 sm:mb-4 flex-shrink-0">
                    {[
                        { label: "Mock Interviews", val: "8", color: "text-sky-600" },
                        { label: "Projects", val: "3/5", color: "text-blue-600" },
                        { label: "Job Ready", val: "72%", color: "text-cyan-600" },
                    ].map((stat, i) => (
                        <motion.div key={i} variants={itemVariants} className={`bg-white p-2 rounded-lg border border-slate-100 shadow-sm text-center ${i === 2 ? "min-[450px]:col-span-1 col-span-2" : ""}`}>
                            <div className="text-[9px] text-muted-foreground uppercase tracking-tighter sm:tracking-normal">{stat.label}</div>
                            <div className={`text-sm sm:text-base font-bold ${stat.color}`}>{stat.val}</div>
                        </motion.div>
                    ))}
                </div>
                {/* Upcoming Interview */}
                <motion.div variants={itemVariants} className="bg-[linear-gradient(248.02deg,#86f3b5_0%,#0ebce0_48%,#0084ff_100%)] rounded-xl p-2 sm:p-3 mb-3 text-foreground shadow-lg flex-shrink-0">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <PlayCircle size={12} />
                            <span className="text-[10px] font-bold uppercase tracking-wide">Next Mock Interview</span>
                        </div>
                        <span className="text-[9px] bg-indigo-50/50 px-2 py-0.5 rounded-full">Tomorrow, 3PM</span>
                    </div>
                    <p className="text-[11px] opacity-90">System Design - Scalable Chat Application</p>
                    <div className="mt-2 flex gap-2">
                        <button className="text-[9px] bg-indigo-50/50 px-2 py-1 rounded-full hover:bg-indigo-50/50 transition">Prepare</button>
                        <button className="text-[9px] bg-indigo-50/50 px-2 py-1 rounded-full hover:bg-indigo-50/50 transition">Reschedule</button>
                    </div>
                </motion.div>
                {/* Progress Tracker */}
                <motion.div variants={itemVariants} className="bg-white rounded-xl border border-slate-100 shadow-sm flex-1 overflow-hidden">
                    <div className="px-3 py-2 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="text-[10px] font-bold text-slate-800">Career Milestones</h3>
                        <span className="text-[9px] text-sky-600 font-medium">4/6 Complete</span>
                    </div>
                    <div className="p-2 space-y-2 overflow-y-auto">
                        {[
                            { name: "Resume Review", status: "done", icon: "✓" },
                            { name: "Cloud Certification", status: "done", icon: "✓" },
                            { name: "Portfolio Project", status: "current", icon: "→" },
                            { name: "Final Interview Prep", status: "pending", icon: "○" },
                        ].map((milestone, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                className={`flex items-center gap-2 p-2 rounded-lg ${milestone.status === "current" ? "bg-sky-50" : "hover:bg-slate-50"} transition-colors`}
                            >
                                <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${milestone.status === "done" ? "bg-sky-500 text-foreground" : milestone.status === "current" ? "bg-sky-100 text-sky-600 ring-2 ring-sky-500" : "bg-slate-100 text-muted-foreground"}`}>
                                    {milestone.icon}
                                </div>
                                <span className={`text-[10px] ${milestone.status === "current" ? "font-bold text-sky-700" : "text-slate-600"}`}>{milestone.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    </BrowserWindow>
);

/* ========================================
   CLOUD SOLUTIONS VISUAL - Interactive Hover Cards
======================================== */
const CloudLogosDesktop = () => {
    const handleCardHover = () => { };

    return (
        <div className="relative h-96 lg:h-[600px] z-20 flex justify-end items-center pr-8 max-lg:hidden">
            <div className="relative w-[450px] h-[450px]">
                <CloudLogoCard
                    src={awsLogo}
                    alt="AWS Partner"
                    position={{ top: "0%", left: "20%" }}
                    animationDelay="0"
                    color="#FF9900"
                    onHover={handleCardHover}
                />
                <CloudLogoCard
                    src={azureLogo}
                    alt="Microsoft Azure Partner"
                    position={{ top: "65%", left: "20%" }}
                    animationDelay="0.4"
                    color="#0078D4"
                    onHover={handleCardHover}
                />
                <CloudLogoCard
                    src={gcpLogo}
                    alt="Google Cloud Partner"
                    position={{ top: "35%", right: "-10%" }}
                    animationDelay="0.2"
                    color="#4285F4"
                    onHover={handleCardHover}
                />
            </div>
        </div>
    );
};

const CloudLogosMobile = () => {
    const handleCardHover = () => { };

    return (
        <motion.div
            className="hidden max-lg:flex max-lg:flex-row max-lg:justify-center max-lg:items-center max-lg:gap-4 sm:max-lg:gap-6 md:max-lg:gap-8 max-lg:w-full max-lg:px-4 max-lg:py-4 max-lg:mt-2 max-lg:mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.23, 1, 0.32, 1],
            }}
        >
            <CloudLogoCard
                src={awsLogo}
                alt="AWS Partner"
                position={{}}
                animationDelay="0"
                color="#FF9900"
                onHover={handleCardHover}
            />
            <CloudLogoCard
                src={azureLogo}
                alt="Microsoft Azure Partner"
                position={{}}
                animationDelay="0.2"
                color="#0078D4"
                onHover={handleCardHover}
            />
            <CloudLogoCard
                src={gcpLogo}
                alt="Google Cloud Partner"
                position={{}}
                animationDelay="0.4"
                color="#4285F4"
                onHover={handleCardHover}
            />
        </motion.div>
    );
};

const CloudSolutionsVisual = () => (
    <div className="flex flex-col items-center justify-center h-full w-full">
        {/* Desktop: Triangular layout */}
        <CloudLogosDesktop />
        {/* Mobile/Tablet: Horizontal layout */}
        <CloudLogosMobile />
    </div>
);

/* ========================================
   ANIMATED WORD
======================================== */
const AnimatedWord = ({ word }) => (
    <AnimatePresence mode="wait">
        <motion.span
            key={word}
            className="text-violet-600 inline-block font-black"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
            {word}
        </motion.span>
    </AnimatePresence>
);

/* ========================================
   SLIDES DATA
======================================== */
const SLIDES = [
    {
        id: "cloud-solutions",
        title: "Cloud Solutions",
        headline: (
            <>
                Get On The
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
                    Cloud Lane{" "}
                </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-600">

                </span>
            </>
        ),
        description:
            "KloudKraft delivers enterprise-grade cloud solutions that scale your business to new heights with AWS, Azure & Google Cloud expertise.",
        primaryCta: { text: "Get Started Today →", link: "/contact" },
        secondaryCta: { text: "Explore Services", link: "/#services" },
        visual: CloudSolutionsVisual,
        color: {
            pill: "bg-cyan-100 text-cyan-700 border-cyan-200",
            button: "bg-gradient-to-r from-cyan-500 to-blue-600 shadow-cyan-500/30",
            indicator: "bg-cyan-500",
            bgBlob: "from-cyan-100 to-blue-100",
        },
    },
    {
        id: "labskraft",
        title: "Labskraft",
        headline: (
            <>
                <a
                    href="https://labskraft.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-inherit hover:opacity-80 transition-opacity"
                >
                    LabsKraft
                </a>
                <br />
                Hands-on cloud labs in minutes.
            </>
        ),
        description:
            "LabsKraft is KloudKraft’s smart sandbox platform. Spin up pre-configured VM dashboards and labs for real-world practice instantly.",
        primaryCta: { text: "Book a Lab Demo", link: "/cta?product=labskraft" },
        secondaryCta: { text: "Explore Labskraft", link: "/products/labskraft" },
        visual: LabskraftVisual,
        color: {
            pill: "bg-blue-100 text-blue-700 border-blue-200",
            button: "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-500/30",
            indicator: "bg-blue-500",
            bgBlob: "from-blue-100 to-indigo-50",
        },
    },
    {
        id: "taxila",
        title: "Taxila LMS",
        headline: (
            <>
                <a
                    href="https://taxila.labskraft.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-inherit hover:opacity-80 transition-opacity"
                >
                    Taxila-LLM
                </a>
                <br />
                Adaptive learning
                <br />
                experiences.
            </>
        ),
        description:
            "Taxila is a modern LMS blending proven learning principles with AI personalization, adaptive paths, and cloud content.",
        primaryCta: { text: "Talk to Team", link: "/cta?product=taxila" },
        secondaryCta: { text: "Explore Taxila", link: "/products/taxila" },
        visual: TaxilaVisual,
        color: {
            pill: "bg-violet-100 text-violet-700 border-violet-200",
            button: "bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-violet-500/30",
            indicator: "bg-violet-500",
            bgBlob: "from-violet-100 to-fuchsia-50",
        },
    },
    {
        id: "kruise360",
        title: "Kruise360",
        headline: (
            <>
                <a
                    href="https://kruise360.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-inherit hover:opacity-80 transition-opacity"
                >
                    Kruise360
                </a>
                <br />
                Career acceleration
                <br />
                program.
            </>
        ),
        description:
            "Kruise360 combines live training, unlimited mock interviews, and hands-on projects to build industry-ready professionals.",
        primaryCta: { text: "Apply for Cohort", link: "/cta?product=kruise360" },
        secondaryCta: { text: "Explore Kruise360", link: "/products/kruise360" },
        visual: KruiseVisual,
        color: {
            pill: "bg-sky-100 text-sky-700 border-sky-200",
            button: "bg-[linear-gradient(248.02deg,#86f3b5_0%,#0ebce0_48%,#0084ff_100%)] shadow-sky-500/30",
            indicator: "bg-sky-500",
            bgBlob: "from-sky-100 to-cyan-50",
        },
    },
];

/* ========================================
   HERO SECTION
======================================== */
const HeroSection = ({ onOpen }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const navigate = useNavigate();

    const rotatingWords = [
        "Transformation",
        "Innovation",
        "Excellence",
        "Growth",
        "Success",
    ];

    useEffect(() => {
        const t = setInterval(
            () => setCurrentIndex((p) => (p + 1) % SLIDES.length),
            10000
        );
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        const interval = setInterval(
            () => setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length),
            2000
        );
        return () => clearInterval(interval);
    }, []);

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX / innerWidth) * 100;
        const y = (clientY / innerHeight) * 100;
        setMousePosition({ x, y });
    };

    const current = SLIDES[currentIndex];
    const Visual = current.visual;

    return (
        <section
            className="relative w-full min-h-screen overflow-hidden bg-[#fdfdf6] text-slate-900 font-sans"
            onMouseMove={handleMouseMove}
        >
            {/* Background system - unchanged */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                {/* ... existing background code unchanged ... */}
                <div className="absolute inset-0 bg-indigo-50/50" />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id + "bg-system"}
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                    >
                        <motion.div
                            className={`absolute top-[-20%] right-[-10%] w-[80vw] h-[80vw] rounded-full blur-[120px] opacity-40 mix-blend-multiply bg-gradient-to-br ${current.color.bgBlob}`}
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 10, 0],
                                x: [0, 50, 0],
                            }}
                            transition={{
                                duration: 15,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />
                        <motion.div
                            className="absolute top-[20%] left-[-10%] w-[60vw] h-[60vw] rounded-full blur-[100px] opacity-30 mix-blend-multiply bg-indigo-200"
                            animate={{
                                scale: [1, 1.2, 1],
                                x: [0, -30, 0],
                                y: [0, 50, 0],
                            }}
                            transition={{
                                duration: 18,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 2,
                            }}
                        />
                        <motion.div
                            className="absolute bottom-[-20%] right-[10%] w-[50vw] h-[50vw] rounded-full blur-[120px] opacity-30 mix-blend-multiply bg-slate-200"
                            animate={{
                                scale: [1, 1.15, 1],
                                y: [0, -40, 0],
                            }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 4,
                            }}
                        />
                    </motion.div>
                </AnimatePresence>

                <div
                    className="absolute inset-0 opacity-[0.03] mix-blend-hard-light pointer-events-none"
                    style={NOISE_PATTERN}
                />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id + "particles"}
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <FloatingParticles color="bg-sky-400" />
                    </motion.div>
                </AnimatePresence>

                <div
                    className="absolute inset-0 bg-[linear-gradient(to_right,#000000_1px,transparent_1px),linear-gradient(to_bottom,#000000_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.07] transition-opacity duration-300"
                    style={{
                        maskImage: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, black, transparent)`,
                        WebkitMaskImage: `radial-gradient(circle 600px at ${mousePosition.x}% ${mousePosition.y}%, black, transparent)`,
                    }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#000000_1px,transparent_1px),linear-gradient(to_bottom,#000000_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.02]" />
            </div>

            {/* Foreground content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 min-h-screen flex flex-col justify-center pt-20 pb-12">
                <div className={`flex flex-col lg:grid lg:grid-cols-2 ${current.id === "cloud-solutions" ? "gap-8" : "gap-14"} lg:gap-16 items-center`}>
                    {/* LEFT: Text Content */}
                    <div className="text-center lg:text-left space-y-8 w-full">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current.id + "-text"}
                                variants={textVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                            >
                                <div
                                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border shadow-sm ${current.color.pill}`}
                                >
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-current" />
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
                                    </span>
                                    <span className="text-sm font-bold uppercase tracking-widest">
                                        {current.title}
                                    </span>
                                </div>

                                <h1 className="mt-6 text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 leading-tight tracking-tight">
                                    {current.headline}{" "}
                                    {current.id === "cloud-solutions" && (
                                        <AnimatedWord word={rotatingWords[currentWordIndex]} />
                                    )}
                                </h1>

                                <p className="mt-5 text-xl text-slate-600 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                    {current.description}
                                </p>

                                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start w-full items-center sm:items-stretch">
                                    <motion.button
                                        whileHover="hover"
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => {
                                            if (onOpen) {
                                                onOpen();
                                            } else {
                                                navigate(current.primaryCta.link);
                                            }
                                        }}
                                        className={`relative px-8 py-4 rounded-2xl text-white font-bold text-base shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all active:translate-y-0 overflow-hidden ${current.color.button}`}
                                    >
                                        <span className="relative z-10">
                                            {current.primaryCta.text}
                                        </span>
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
                                            initial={{ x: "-150%" }}
                                            variants={{
                                                hover: {
                                                    x: "150%",
                                                    transition: { duration: 0.6, ease: "easeInOut" },
                                                },
                                            }}
                                        />
                                    </motion.button>

                                    <motion.button
                                        whileHover="hover"
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => navigate(current.secondaryCta.link)}
                                        className="px-8 py-4 rounded-2xl font-bold text-base border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 transition-all flex items-center gap-2 shadow-sm hover:shadow-md active:scale-95"
                                    >
                                        <span>{current.secondaryCta.text}</span>
                                        <motion.span
                                            variants={{
                                                hover: { x: 4 },
                                            }}
                                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                        >
                                            <Layout size={18} />
                                        </motion.span>
                                    </motion.button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* RIGHT: Visual */}
                    <div className={`relative ${current.id === "cloud-solutions" ? "min-h-[220px]" : "min-h-[280px]"} sm:h-[480px] lg:h-[600px] flex items-center justify-center w-full`}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current.id + "-visual"}
                                variants={visualVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="w-full h-full flex items-center justify-center"
                            >
                                <Visual />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Indicators */}
                <div className={`relative ${current.id === "cloud-solutions" ? "mt-2" : "mt-6"} lg:mt-0 lg:absolute lg:bottom-12 left-1/2 -translate-x-1/2 flex justify-center z-20`}>
                    <div className="flex gap-3 bg-indigo-50/50 backdrop-blur-md p-2 rounded-full border border-indigo-100 shadow-lg">
                        {SLIDES.map((s, i) => (
                            <button
                                key={s.id}
                                onClick={() => setCurrentIndex(i)}
                                className={`h-2 rounded-full transition-all duration-500 ${i === currentIndex
                                    ? `w-10 ${s.color.indicator}`
                                    : "w-2 bg-slate-300 hover:bg-slate-400"
                                    }`}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;