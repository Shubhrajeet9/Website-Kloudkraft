import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Layout, ArrowRight } from "lucide-react";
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
const FloatingLogoCard = ({
  src,
  alt,
  position,
  rotation,
  animationDelay,
  size = "w-[96px] h-[96px]",
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, rotate: rotation - 10 }}
    animate={{
      opacity: 1,
      scale: 1,
      rotate: rotation,
      y: [0, -8, 0],
    }}
    transition={{
      opacity: { duration: 0.8, ease, delay: animationDelay },
      scale: { duration: 0.8, ease, delay: animationDelay },
      y: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
        delay: animationDelay,
      },
    }}
    whileHover={{
      scale: 1.05,
      rotate: rotation + 2,
      transition: { duration: 0.2 },
    }}
    className={`absolute ${size} rounded-2xl flex items-center justify-center p-5 z-30 transition-shadow duration-300 hidden sm:flex`}
    style={{
      ...position,
      backgroundColor: "#f6f6f6",
      border: "4px solid #FFFFFF",
      boxShadow:
        "0 10px 25px -10px rgba(0,0,0,0.12), 0 4px 6px -4px rgba(0,0,0,0.05)",
      outline: "1px solid rgba(0,0,0,0.02)",
    }}
  >
    <img src={src} alt={alt} className="w-full h-full object-contain" />
  </motion.div>
);

/* ─────────────────────────────────────────
   ANIMATED BUTTON BASE
───────────────────────────────────────── */
const AnimatedButton = ({
  text,
  hoverText,
  onClick,
  variant = "primary",
  className = "",
  style = {},
}) => {
  const [hovered, setHovered] = useState(false);

  const isPrimary = variant === "primary";

  const baseStyle = {
    background: isPrimary ? tokens.brand : "#FFFFFF",
    color: isPrimary ? "#FFFFFF" : tokens.textPrimary,
    border: isPrimary ? "none" : `1px solid ${tokens.border}`,
    padding: "8px 20px",
    borderRadius: "8px",
    fontFamily: "'Geist', sans-serif",
    fontWeight: 500,
    fontSize: "14px",
    cursor: "pointer",
    height: "38px",
    position: "relative",
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease",
    ...style,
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
            whiteSpace: "nowrap",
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
            whiteSpace: "nowrap",
          }}
        >
          {hoverText || text}
        </span>
      </div>
    </motion.button>
  );
};

// Simplified aliases for existing code compatibility
const PrimaryButton = (props) => (
  <AnimatedButton {...props} variant="primary" />
);
const SecondaryButton = (props) => (
  <AnimatedButton {...props} variant="secondary" />
);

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
import { BorderBeam } from "./BorderBeam";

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
  const { scrollYProgress } = useScroll({
    target: mockRef,
    offset: ["start 1.1", "start 0.3"],
  });

  // Spring config: matches the feel of Vercel / Linear product reveals
  const springConfig = { stiffness: 60, damping: 20, restDelta: 0.0005 };

  const rawOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const rawShadow = useTransform(
    scrollYProgress,
    [0, 1],
    [
      "0 80px 120px -20px rgba(0,0,0,0.22), 0 40px 60px -30px rgba(0,0,0,0.14)",
      "0 30px 60px -10px rgba(0,0,0,0.10), 0 10px 20px -10px rgba(0,0,0,0.06)",
    ],
  );

  const opacity = useSpring(rawOpacity, springConfig);
  const scale = useSpring(rawScale, springConfig);
  const y = useSpring(rawY, springConfig);

  const navigate = useNavigate();
  const shouldAnimate = !useReducedMotion();

  return (
    <section
      className="relative w-full min-h-screen flex flex-col items-center pt-32 px-6 sm:px-10 overflow-hidden"
      style={{ backgroundColor: tokens.bgSurface }}
    >
      {/* ── BACKGROUND PARTICLES ── */}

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
      <div className="relative z-20 w-full max-w-[1440px] text-center flex flex-col items-center mb-16">
        <AnimatePresence mode="wait">
          <motion.div
            initial={shouldAnimate ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            {/* 1. Trust Badge */}
            <motion.div
              initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0 }}
              className="mb-6"
            >
              <button className="group relative grid overflow-hidden rounded-full px-4 py-1 shadow-[0_1000px_0_0_hsl(0_0%_20%)_inset] transition-colors duration-200">
                <span>
                  <span className="spark mask-gradient absolute inset-0 h-[100%] w-[100%] animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:animate-rotate before:bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
                </span>
                <span className="backdrop absolute inset-[1px] rounded-full bg-neutral-950 transition-colors duration-200 group-hover:bg-neutral-900" />
                <span className="h-full w-full blur-md absolute bottom-0 inset-x-0 bg-gradient-to-tr from-[#126DFB]/20"></span>
                <span className="z-10 py-0.5 text-sm text-neutral-100 flex items-center justify-center gap-1 font-medium" style={{ fontFamily: "'Geist', sans-serif" }}>
                  ✨ Master Cloud & DevOps
                  <ArrowRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
                </span>
              </button>
            </motion.div>

            {/* 2. H1 Headline */}
            <motion.h1
              initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.08 }}
              className="mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-[90px] font-heading tracking-tight"
              style={{
                fontWeight: 600,
                lineHeight: 1.1,
                letterSpacing: "-0.04em",
                color: tokens.textPrimary,
              }}
            >
              Build <span style={{ color: tokens.brand }}>Cloud Talent</span><br />
              That Actually Works
            </motion.h1>

            {/* 3. Body Text */}
            <motion.p
              initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.16 }}
              className="mt-8 text-lg sm:text-[22px] max-w-4xl text-center font-default"
              style={{
                fontWeight: 400,
                lineHeight: 1.7,
                color: "#555555",
              }}
            >
              KloudKraft provides premier Corporate Training and Kruise 360 programs.<br />
              Elevate your tech career with expert-led, hands-on learning.
            </motion.p>

            {/* 4. CTA Row */}
            <motion.div
              initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.24 }}
              className="mt-10 flex flex-col items-center gap-4"
            >
              <div className="flex flex-row gap-4 items-center">
                <PrimaryButton
                  text="Explore Corporate →"
                  hoverText="Explore KXP →"
                  onClick={() => navigate("/products/labskraft")}
                />
                <SecondaryButton
                  text="Start Your Career →"
                  hoverText="Kruise360 →"
                  onClick={() => navigate("/products/kruise360")}
                  style={{ backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0" }}
                />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── MOCK UI WITH SCROLL-THROUGH 3D EFFECT ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative pt-12 pb-20 md:pt-16 md:pb-32 px-4 bg-transparent w-full flex justify-center z-20"
      >
        {/* Glow Background */}
        <div className="absolute md:top-[15%] left-1/2 w-3/4 -translate-x-1/2 h-1/4 md:h-1/3 inset-0 blur-[8rem] bg-gradient-to-r from-purple-500/15 to-blue-500/15 animate-pulse pointer-events-none"></div>

        <motion.div
          ref={mockRef}
          className="relative w-full max-w-[1140px] -m-2 rounded-xl p-2 ring-1 ring-inset ring-white/20 lg:-m-4 lg:rounded-2xl bg-white/5 backdrop-blur-3xl overflow-hidden [mask-image:linear-gradient(to_bottom,white_60%,transparent_100%)]"
          style={{
            scale,
            y,
            opacity,
            boxShadow: rawShadow,
            transformOrigin: "bottom center",
          }}
        >
          {/* Border Beam Animation */}
          <BorderBeam
            size={250}
            duration={12}
            delay={9}
          />

          <div className="w-full aspect-video bg-[#0F0F0F] rounded-md lg:rounded-xl overflow-hidden ring-1 ring-white/10">
            <LabsKraftMockUI />
          </div>
        </motion.div>
      </motion.div>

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
            <img
              src={logo}
              alt="Cloud Logo"
              className="w-8 h-8 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
