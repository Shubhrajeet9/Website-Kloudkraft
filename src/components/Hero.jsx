import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform, useSpring } from "framer-motion";
import { Layout } from "lucide-react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

import awsLogo from "../assets/aws-logo.png";
import azureLogo from "../assets/azure-logo.png";
import gcpLogo from "../assets/gcp-logo.png";
import databricksLogo from "../assets/databricks-logo.png";

/* ─────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────── */
const tokens = {
    brand: "#126DFB",
    brandHover: "#0765E8",
    brandLight: "#E1EAF8",
    bgSurface: "#f5f5f5",
    bgCard: "#FFFFFF",
    textPrimary: "#000000",
    textMuted: "rgba(87,87,87,0.8)",
    border: "#E4E4E4",
};

const ease = [0.16, 1, 0.3, 1];

/* ─────────────────────────────────────────
   ANIMATED WORD
───────────────────────────────────────── */
const AnimatedWord = ({ word }) => (
    <AnimatePresence mode="wait">
        <motion.span
            key={word}
            style={{ color: tokens.brand, display: "inline-block" }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease }}
        >
            {word}
        </motion.span>
    </AnimatePresence>
);

/* ─────────────────────────────────────────
   FLOATING LOGO CARD
   Maintaining the style/placement from visual reference
───────────────────────────────────────── */
const FloatingLogoCard = ({ src, alt, position, rotation, animationDelay, size = "w-[96px] h-[96px]" }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: rotation - 10 }}
        animate={{ 
            opacity: 1, 
            scale: 1, 
            rotate: rotation,
            y: [0, -8, 0]
        }}
        transition={{
            opacity: { duration: 0.8, ease, delay: animationDelay },
            scale: { duration: 0.8, ease, delay: animationDelay },
            y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: animationDelay
            }
        }}
        whileHover={{ scale: 1.05, rotate: rotation + 2, transition: { duration: 0.2 } }}
        className={`absolute ${size} rounded-2xl flex items-center justify-center p-5 z-30 transition-shadow duration-300 hidden sm:flex`}
        style={{
            ...position,
            backgroundColor: "#f6f6f6",
            border: "4px solid #FFFFFF",
            boxShadow: "0 10px 25px -10px rgba(0,0,0,0.12), 0 4px 6px -4px rgba(0,0,0,0.05)",
            outline: "1px solid rgba(0,0,0,0.02)",
        }}
    >
        <img src={src} alt={alt} className="w-full h-full object-contain" />
    </motion.div>
);

/* ─────────────────────────────────────────
   ANIMATED BUTTON BASE
───────────────────────────────────────── */
const AnimatedButton = ({ text, onClick, variant = "primary", className = "", style = {} }) => {
    const [hovered, setHovered] = useState(false);
    
    const isPrimary = variant === "primary";
    
    const baseStyle = {
        background: isPrimary ? tokens.brand : "#FFFFFF",
        color: isPrimary ? "#FFFFFF" : tokens.textPrimary,
        border: isPrimary ? "none" : `1px solid ${tokens.border}`,
        padding: "10px 22px",
        borderRadius: "8px",
        fontFamily: "'Geist', sans-serif",
        fontWeight: 500,
        fontSize: "15px",
        cursor: "pointer",
        height: "44px",
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.3s ease",
        ...style
    };

    return (
        <motion.button
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={onClick}
            whileTap={{ scale: 0.97 }}
            className={className}
            style={baseStyle}
        >
            <div className="relative overflow-hidden h-full flex flex-col justify-center items-center">
                <span
                    style={{
                        display: "block",
                        transform: hovered ? "translateY(-150%)" : "translateY(0%)",
                        transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        whiteSpace: "nowrap"
                    }}
                >
                    {text}
                </span>
                <span
                    style={{
                        position: "absolute",
                        top: "150%",
                        display: "block",
                        transform: hovered ? "translateY(-150%)" : "translateY(0%)",
                        transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        whiteSpace: "nowrap"
                    }}
                >
                    {text}
                </span>
            </div>
        </motion.button>
    );
};

// Simplified aliases for existing code compatibility
const PrimaryButton = (props) => <AnimatedButton {...props} variant="primary" />;
const SecondaryButton = (props) => <AnimatedButton {...props} variant="secondary" />;

/* ─────────────────────────────────────────
   SLIDES DATA
───────────────────────────────────────── */
const SLIDES = [
    {
        id: "cloud-solutions",
        badge: "Cloud Solutions",
        headline: (
            <>
                Get On The
                <br />
                Cloud Lane
            </>
        ),
        description:
            "KloudKraft delivers enterprise-grade cloud solutions that scale your business to new heights with AWS, Azure & Google Cloud expertise.",
        primaryCta: { text: "Get Started Today →", link: "/contact" },
        secondaryCta: { text: "Explore Services", link: "/#services" },
        indicator: tokens.brand,
    },
    {
        id: "labskraft",
        badge: "LabsKraft Platform",
        headline: (
            <>
                Interactive Cloud
                <br />
                Labs in Minutes
            </>
        ),
        description:
            "LabsKraft is KloudKraft's smart sandbox platform. Spin up pre-configured VM dashboards and labs for real-world practice instantly and measure progress.",
        primaryCta: { text: "Book a Lab Demo", link: "/cta?product=labskraft" },
        secondaryCta: { text: "Explore Labskraft →", link: "/products/labskraft" },
        indicator: tokens.brand,
    },
    {
        id: "taxila",
        badge: "Taxila-LLM",
        headline: (
            <>
                Adaptive Learning
                <br />
                Experiences
            </>
        ),
        description:
            "Taxila is a modern LMS blending proven learning principles with AI personalization, adaptive paths, and cloud-native content.",
        primaryCta: { text: "Talk to Team", link: "/cta?product=taxila" },
        secondaryCta: { text: "Explore Taxila →", link: "/products/taxila" },
        indicator: tokens.brand,
    },
    {
        id: "kruise360",
        badge: "Kruise360",
        headline: (
            <>
                Career Acceleration
                <br />
                Made Simple
            </>
        ),
        description:
            "Kruise360 combines live training, unlimited mock interviews, and hands-on projects to build industry-ready professionals.",
        primaryCta: { text: "Apply for Cohort", link: "/cta?product=kruise360" },
        secondaryCta: { text: "Explore Kruise360 →", link: "/products/kruise360" },
        indicator: tokens.brand,
    },
];

import LabsKraftMockUI from "./LabsKraftMockUI";

/* ─────────────────────────────────────────
   TRUST BADGE (with avatars)
───────────────────────────────────────── */
const TrustBadge = ({ text }) => (
    <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0 }}
        className="flex items-center gap-2 px-1 py-1 pr-4 bg-[#E1EAF8] border border-[#d0def5] rounded-full"
        style={{ width: "fit-content" }}
    >
        <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
                <div
                    key={i}
                    className="w-6 h-6 rounded-full border-2 border-[#E1EAF8] bg-gray-300 overflow-hidden"
                >
                    <img
                        src={`https://i.pravatar.cc/100?img=${i + 14}`}
                        alt="User"
                        className="w-full h-full object-cover"
                    />
                </div>
            ))}
        </div>
        <span
            className="text-[11px] font-semibold tracking-tight text-[#0765E8] uppercase"
            style={{ fontFamily: "'Geist', sans-serif" }}
        >
            {text}
        </span>
    </motion.div>
);

/* ─────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────── */
const HeroSection = ({ onOpen }) => {
    const mockRef = React.useRef(null);

    // Track when Mock UI scrolls from below the fold up into view.
    // "end bottom" = bottom of card hits bottom of viewport (starts)
    // "center center" = card center hits viewport center (ends)
    const { scrollYProgress } = useScroll({
        target: mockRef,
        offset: ["start 1.1", "start 0.3"]
    });

    // Spring config: matches the feel of Vercel / Linear product reveals
    const springConfig = { stiffness: 60, damping: 20, restDelta: 0.0005 };

    const rawRotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
    const rawScale   = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
    const rawY       = useTransform(scrollYProgress, [0, 1], [60, 0]);
    // Shadow opacity gets stronger as it flattens, mimicking real lighting
    const rawShadow  = useTransform(
        scrollYProgress,
        [0, 1],
        [
            "0 80px 120px -20px rgba(0,0,0,0.22), 0 40px 60px -30px rgba(0,0,0,0.14)",
            "0 30px 60px -10px rgba(0,0,0,0.10), 0 10px 20px -10px rgba(0,0,0,0.06)",
        ]
    );

    const rotateX   = useSpring(rawRotateX, springConfig);
    const scale     = useSpring(rawScale,   springConfig);
    const y         = useSpring(rawY,       springConfig);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [init, setInit] = useState(false);
    const navigate = useNavigate();
    const shouldAnimate = !useReducedMotion();

    const rotatingWords = ["Transformation", "Innovation", "Excellence", "Growth", "Success"];

    // Initialize particles engine
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    useEffect(() => {
        const t = setInterval(() => setCurrentIndex((p) => (p + 1) % SLIDES.length), 10000);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        const interval = setInterval(
            () => setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length),
            2000
        );
        return () => clearInterval(interval);
    }, []);

    const current = SLIDES[currentIndex];

    return (
        <section
            className="relative w-full min-h-screen flex flex-col items-center pt-32 px-6 sm:px-10 overflow-hidden"
            style={{ backgroundColor: tokens.bgSurface }}
        >
            {/* ── BACKGROUND PARTICLES ── */}
            {init && (
                <Particles
                    id="tsparticles"
                    className="absolute inset-0 z-0"
                    options={{
                        fpsLimit: 120,
                        interactivity: {
                            events: {
                                onClick: { enable: false },
                                onHover: { enable: true, mode: "grab" },
                                resize: { enable: true },
                            },
                            modes: {
                                grab: {
                                    distance: 140,
                                    links: { opacity: 0.3 }
                                },
                            },
                        },
                        particles: {
                            color: { value: tokens.brand },
                            links: {
                                color: tokens.brand,
                                distance: 150,
                                enable: true,
                                opacity: 0.2,
                                width: 1,
                            },
                            move: {
                                direction: "none",
                                enable: true,
                                outModes: { default: "bounce" },
                                random: false,
                                speed: 0.6,
                                straight: false,
                            },
                            number: {
                                density: { enable: true, area: 800 },
                                value: 40,
                            },
                            opacity: { value: 0.2 },
                            shape: { type: "circle" },
                            size: { value: { min: 1, max: 3 } },
                        },
                        detectRetina: true,
                    }}
                />
            )}
            {/* ── FLOATING LOGOS ── */}
            <div className="absolute inset-0 max-w-[1100px] mx-auto pointer-events-none z-10">
                <FloatingLogoCard
                    src={awsLogo}
                    alt="AWS"
                    position={{ top: "160px", left: "20px" }}
                    rotation={-12}
                    animationDelay={0}
                />
                <FloatingLogoCard
                    src={gcpLogo}
                    alt="GCP"
                    position={{ top: "140px", right: "20px" }}
                    rotation={10}
                    animationDelay={0.3}
                />
                <FloatingLogoCard
                    src={azureLogo}
                    alt="Azure"
                    position={{ top: "380px", left: "0px" }}
                    rotation={-8}
                    animationDelay={0.6}
                />
                <FloatingLogoCard
                    src={databricksLogo}
                    alt="Databricks"
                    position={{ top: "400px", right: "0px" }}
                    rotation={14}
                    animationDelay={0.9}
                />
            </div>

            {/* ── CENTER CONTENT ── */}
            <div className="relative z-20 w-full max-w-[1440px] text-center flex flex-col items-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id}
                        initial={shouldAnimate ? { opacity: 0 } : false}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center"
                    >
                        {/* 1. Trust Badge */}
                        <TrustBadge text="Trusted by 500+ Enterprises" />

                        {/* 2. H1 Headline */}
                        <motion.h1
                            initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease, delay: 0.08 }}
                            className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-[72px]"
                            style={{
                                fontFamily: "'Geist', sans-serif",
                                fontWeight: 600,
                                lineHeight: 1.05,
                                letterSpacing: "-0.04em",
                                color: tokens.textPrimary,
                            }}
                        >
                            {current.headline}{" "}
                            {current.id === "cloud-solutions" && (
                                <AnimatedWord word={rotatingWords[currentWordIndex]} />
                            )}
                        </motion.h1>

                        {/* 3. Body Text */}
                        <motion.p
                            initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease, delay: 0.16 }}
                            className="mt-6 text-base sm:text-[17px] max-w-xl text-center"
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontWeight: 400,
                                lineHeight: 1.6,
                                color: tokens.textMuted,
                            }}
                        >
                            {current.description}
                        </motion.p>

                        {/* 4. CTA Row */}
                        <motion.div
                            initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease, delay: 0.24 }}
                            className="mt-8 flex flex-col items-center gap-4"
                        >
                            <div className="flex flex-row gap-3 items-center">
                                <PrimaryButton
                                    text={current.primaryCta.text}
                                    onClick={() => {
                                        if (onOpen) onOpen();
                                        else navigate(current.primaryCta.link);
                                    }}
                                />
                                <SecondaryButton
                                    text={current.secondaryCta.text}
                                    onClick={() => navigate(current.secondaryCta.link)}
                                />
                            </div>

                            {/* No credit card label */}
                            {/* <div className="flex items-center gap-1.5 opacity-60">
                                <span className="text-xs font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
                                    💳 No credit card required
                                </span>
                            </div> */}
                        </motion.div>
                    </motion.div>
                </AnimatePresence>

                {/* ── INDICATORS (Placed above the Mock UI) ── */}
                <div className="mt-12 mb-10 flex gap-3">
                    {SLIDES.map((s, i) => (
                        <button
                            key={s.id}
                            onClick={() => setCurrentIndex(i)}
                            style={{
                                height: "8px",
                                width: i === currentIndex ? "32px" : "8px",
                                background: i === currentIndex ? tokens.brand : tokens.border,
                                borderRadius: "999px",
                                border: "none",
                                cursor: "pointer",
                                transition: "all 0.4s ease",
                            }}
                        />
                    ))}
                </div>

                {/* ── MOCK UI WITH SCROLL-THROUGH 3D EFFECT ── */}
                <div 
                    ref={mockRef}
                    style={{ perspective: "1800px", width: "100%", maxWidth: "100%", display: "flex", justifyContent: "center", zIndex: 20 }}
                >
                    <motion.div
                        style={{ 
                            rotateX,
                            scale,
                            y,
                            boxShadow: rawShadow,
                            transformOrigin: "top center",
                            border: "6px solid #d6e6fd",
                            boxSizing: "border-box"
                        }}
                        className="w-full max-w-[1140px] aspect-video bg-white rounded-[20px] relative z-20 mb-20 overflow-hidden"

                    >
                        <LabsKraftMockUI />
                    </motion.div>
                </div>
            </div>

            {/* ── MOBILE LOGO ROW ── */}
            <div className="sm:hidden flex flex-row flex-wrap justify-center gap-4 mt-24 pb-8 z-20">
                {[awsLogo, gcpLogo, azureLogo, databricksLogo].map((logo, i) => (
                    <div
                        key={i}
                        className="w-14 h-14 rounded-xl flex items-center justify-center p-2"
                        style={{
                            backgroundColor: "#f6f6f6",
                            border: "4px solid #ffffff",
                            boxShadow: "0 6px 20px -4px rgba(0,0,0,0.08)",
                        }}
                    >
                        <img src={logo} alt="Cloud Logo" className="w-8 h-8 object-contain" />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HeroSection;