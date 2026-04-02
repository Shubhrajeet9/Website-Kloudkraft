import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Cloud,
  Code,
  Cpu,
  Database,
  Shield,
  Zap,
  Globe,
  Award,
  ArrowRight,
  BookOpen,
  Target,
  Compass,
  Layers,
} from "lucide-react";
import contactImage from "../assets/contact.jpg"; // Keeping existing asset
import CtaSection from "./CTASection";

const AboutUs = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

  // **HERO PARALLAX**
  const heroRef = useRef(null);
  const { scrollYProgress: heroScrollY } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScrollY, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(heroScrollY, [0, 0.8], [1, 0]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#1d1d1f] font-sans selection:bg-blue-100 selection:text-blue-900 overflow-hidden">
      {/* 1. HERO SECTION - COMPACT & STRUCTURED */}
      <section
        ref={heroRef}
        className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 bg-white overflow-hidden"
      >
        {/* Advanced Background - Tighter Aurora */}
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-gradient-to-br from-blue-50/80 via-indigo-50/50 to-transparent rounded-full blur-[100px] mix-blend-multiply opacity-60" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-gradient-to-tr from-cyan-50/60 via-blue-50/40 to-transparent rounded-full blur-[80px] mix-blend-multiply opacity-60" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Hero Text Content - Tighter Vertical Rhythm */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-[45%] text-center lg:text-left"
            >
              <h1 className="text-5xl lg:text-[4.8rem] font-bold text-slate-900 mb-8 leading-[1.1] tracking-tight">
                Cloud-Native Innovation <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 pb-2 inline-block">
                  for the Future of EdTech.
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-light text-balance">
                Bridging the divide between academic theory and enterprise execution with immersive, real-world cloud labs.
              </p>



              {/* Verified Badge - Tighter Spacing */}
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-semibold text-muted-foreground">
                    ISO 27001 Certified
                  </span>
                </div>
                <div className="w-px h-3 bg-slate-300" />
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-muted-foreground" />
                  <span className="text-xs font-semibold text-muted-foreground">
                    Top Cloud Agency 2024
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Hero Visual - Compact & Impactful */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:w-[55%] w-full relative group perspective-1000"
            >
              <div className="relative">
                {/* Tighter Decorative Glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-[2rem] transform rotate-1 scale-[1.02] blur-sm opacity-50" />

                {/* Main Card Container */}
                <div className="relative rounded-[1.5rem] shadow-xl bg-white p-2 border border-indigo-100">
                  <div className="relative rounded-[1.2rem] overflow-hidden">
                    <img
                      src={contactImage}
                      alt="Corporate Team"
                      className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE - MODERN UI REFLECTION */}
      <section className="py-24 bg-white border-b border-gray-100 relative overflow-hidden">
        {/* Subtle Modern Texture */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-b from-blue-50/40 to-transparent rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left Column: Narrative */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="w-8 h-[2px] bg-blue-600"></div>
                <span className="text-[11px] font-bold text-muted-foreground tracking-[0.2em] uppercase">
                  Who We Are
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tighter"
              >
                Architects of the <br />
                <span className="text-blue-600">Modern Edutech Landscape.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-md font-light"
              >
                KloudKraft is a premier technology partner for enterprises
                demanding effortless scale. We specialize in navigating
                high-complexity environments, transforming legacy infrastructure
                into resilient, cloud-native ecosystems.
              </motion.p>

              <motion.a
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                href="#our-story"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("our-story")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center text-blue-700 font-semibold text-sm group"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            {/* Right Column: Premium Active Bento Grid */}
            <div className="relative pt-10 lg:pt-0">
              <div className="absolute inset-0 bg-blue-50/50 blur-3xl -z-10 rounded-full opacity-60 pointer-events-none" />

              <div className="grid grid-cols-2 gap-4">
                {/* Main Card - Global Scale (Blue Theme) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    delay: 0.2,
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    default: { duration: 0.2 },
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    boxShadow: "0 20px 40px -10px rgba(37, 99, 235, 0.1)",
                  }}
                  className="col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                      <Globe className="w-6 h-6 text-foreground" />
                    </div>
                    <div className="px-3 py-1 bg-white rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest border border-blue-100 shadow-sm">
                      Global
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-blue-600 mb-2 relative z-10">
                    50+
                  </div>
                  <div className="font-bold text-slate-900 mb-1 relative z-10">
                    Enterprise Transformations
                  </div>
                  <p className="text-sm text-muted-foreground font-light relative z-10">
                    Delivering impact across 10+ countries worldwide.
                  </p>
                </motion.div>

                {/* Sub Card 1 - Secure Data (Indigo Theme) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    delay: 0.3,
                    y: {
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    },
                    default: { duration: 0.2 },
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.1)",
                  }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group relative overflow-hidden"
                >
                  <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 border border-indigo-100 relative z-10">
                    <Database className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1 relative z-10">
                    500TB+
                  </div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest relative z-10">
                    Secure Data
                  </div>
                </motion.div>

                {/* Sub Card 2 - System Uptime (Emerald Theme) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    delay: 0.4,
                    y: {
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5,
                    },
                    default: { duration: 0.2 },
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    boxShadow: "0 20px 40px -10px rgba(16, 185, 129, 0.1)",
                  }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group relative overflow-hidden"
                >
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center mb-4 border border-emerald-100 relative z-10">
                    <Zap className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1 relative z-10">
                    99.99%
                  </div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest relative z-10">
                    System Uptime
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* 5. OUR IMPACT */}
      <section className="py-24 bg-[#1d1d1f] text-foreground overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-2 md:gap-12 text-center divide-x divide-gray-800">
            {[
              { value: "2000+", label: "Successful Cohorts" },
              { value: "200k+", label: "Professionals Trained" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="px-1 md:px-0"
              >
                <div className="text-2xl sm:text-4xl md:text-6xl font-bold mb-1 md:mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                  {stat.value}
                </div>
                <div className="text-gray-400 font-medium tracking-wide uppercase text-[10px] sm:text-xs md:text-sm leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR STORY (BLUE YEARS - PREMIUM POLISH) */}
      <section
        id="our-story"
        className="py-20 bg-[#f8f9fa] relative overflow-hidden"
      >
        {/* Subtle Background Gradient Blob */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-violet-100/50 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-full">
          <div className="text-center mb-10 px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Our Journey
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
              A decade of innovation, transforming challenges into digital
              milestones.
            </p>
          </div>

          {/* Horizontal Scroll Container - Pro UX */}
          <div
            ref={targetRef}
            className="relative w-full overflow-x-auto pb-6 cursor-grab active:cursor-grabbing snap-x snap-mandatory"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)"
            }}
            onMouseDown={(e) => {
              const slider = targetRef.current;
              let isDown = true;
              let startX = e.pageX - slider.offsetLeft;
              let scrollLeft = slider.scrollLeft;

              slider.style.cursor = 'grabbing';
              slider.style.scrollSnapType = 'none'; // Disable snap during drag

              const onMouseLeave = () => {
                isDown = false;
                slider.style.cursor = 'grab';
                slider.style.scrollSnapType = 'x mandatory';
              };

              const onMouseUp = () => {
                isDown = false;
                slider.style.cursor = 'grab';
                slider.style.scrollSnapType = 'x mandatory';
              };

              const onMouseMove = (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - slider.offsetLeft;
                const walk = (x - startX) * 2; // Scroll-fast multiplier
                slider.scrollLeft = scrollLeft - walk;
              };

              slider.addEventListener('mouseleave', onMouseLeave);
              slider.addEventListener('mouseup', onMouseUp);
              slider.addEventListener('mousemove', onMouseMove);

              // Cleanup to prevent leaks
              slider.onmouseup = () => {
                slider.removeEventListener('mouseleave', onMouseLeave);
                slider.removeEventListener('mouseup', onMouseUp);
                slider.removeEventListener('mousemove', onMouseMove);
                slider.onmouseup = null;
              };
            }}
          >
            {/* Hide Scrollbar Style */}
            <style>{`
              .hide-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            <div className="flex gap-6 sm:gap-10 px-6 lg:px-20 w-max py-10">
              {[
                {
                  year: "2019",
                  title: "The Beginning",
                  desc: "KloudKraft is founded in Pune, Maharashtra with a mission to simplify cloud adoption for businesses through expert consulting and multi-cloud solutions.",
                },
                {
                  year: "2020",
                  title: "Building Trust",
                  desc: "Successfully delivered cloud migrations and cost-optimization projects for SMEs, helping customers unlock real value from GCP and AWS.",
                },
                {
                  year: "2021",
                  title: "Scaling Cloud Expertise",
                  desc: "Expanded into professional cloud training, enabling IT teams and working professionals to gain hands-on, industry-ready skills.",
                },
                {
                  year: "2022",
                  title: "High-Impact Career Development",
                  desc: "Launched precision-engineered career acceleration programs, successfully placing hundreds of engineers into top-tier tech roles through rigorous, industry-aligned preparation.",
                },
                {
                  year: "2023",
                  title: "Enterprise Cloud Expansion",
                  desc: "Solidified our position as a trusted cloud partner, delivering complex infrastructure modernization, DevOps automation, and multi-cloud strategies for a rapidly growing enterprise portfolio.",
                },
                {
                  year: "2024",
                  title: "Platforms Launched",
                  desc: "LabsKraft: Real cloud sandbox for practical labs. Taxila: Learning platform for structured upskilling. Transitioned from a pure consultancy into a solutions + education-focused organization.",
                },
                {
                  year: "2025",
                  title: "Expanding Ecosystem",
                  desc: "Partnering with global institutions to implement cloud-ready academic programs and build sustainable talent pipelines powered by our proprietary LabsKraft platform.",
                },
                {
                  year: "2026",
                  title: "Empowering the Future",
                  desc: "Scaling our vision with Kruise360 and advanced AI-driven enablement tools, supporting organizations end-to-end — from talent onboarding to resilient cloud operations.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="relative flex flex-col gap-6 w-[320px] md:w-[450px] snap-center group select-none"
                >
                  {/* Year & Line */}
                  <div className="flex flex-col items-start gap-4 px-2">
                    <span className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-blue-300 drop-shadow-sm opacity-90 leading-none tracking-tighter">
                      {item.year}
                    </span>
                    <div className="w-full h-[2px] bg-gradient-to-r from-blue-200 to-transparent rounded-full origin-left group-hover:scale-x-110 transition-transform duration-500 delay-75" />
                  </div>

                  {/* Glass Card - Updated for deeper depth */}
                  <div className="relative p-8 md:p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] group-hover:shadow-[0_30px_60px_-15px_rgba(37,99,235,0.15)] transition-all duration-500 group-hover:-translate-y-2 h-full">
                    {/* Subtle Gradient Shine */}
                    <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <h3 className="relative text-2xl md:text-3xl font-bold text-slate-900 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="relative text-lg text-muted-foreground leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation Arrows (Pro UX) */}
          <div className="flex justify-center gap-6 mt-4 mb-12">
            <button
              onClick={() => {
                if (targetRef.current) {
                  targetRef.current.scrollBy({ left: -400, behavior: 'smooth' });
                }
              }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              aria-label="Scroll left"
            >
              <svg
                className="w-6 h-6 text-gray-400 group-hover:text-gray-900 transition-colors duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              onClick={() => {
                if (targetRef.current) {
                  targetRef.current.scrollBy({ left: 400, behavior: 'smooth' });
                }
              }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              aria-label="Scroll right"
            >
              <svg
                className="w-6 h-6 text-gray-400 group-hover:text-gray-900 transition-colors duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="mt-10 text-center max-w-4xl mx-auto px-6">
            <p className="text-2xl md:text-3xl font-medium text-gray-900 leading-normal">
              From Pune to the Cloud — KloudKraft continues to build a future
              where organizations innovate{" "}
              <span className="text-blue-600">faster</span>,{" "}
              <span className="text-blue-600">smarter</span>, and without
              complexity.
            </p>
          </div>
        </div>
      </section>



      {/* 7.5 PRODUCTS (The Ecosystem) */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-2 block">Our Ecosystem</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              The Engines of <span className="text-blue-600">Innovation.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Labskraft */}
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 rounded-[2rem] bg-indigo-50 border border-indigo-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200 rounded-bl-[2rem] opacity-20 transition-all duration-500 group-hover:scale-150" />
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-indigo-600">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">LabsKraft</h3>
              <p className="text-slate-600 mb-6">The Practice Engine.</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                An immersive, browser-based cloud sandbox that provides instant access to AWS, Azure, and GCP environments for risk-free experimentation.
              </p>
              <a href="https://labskraft.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-indigo-700 font-semibold text-sm hover:underline">
                Explore Labs <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </motion.div>

            {/* Taxila */}
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 rounded-[2rem] bg-amber-50 border border-amber-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200 rounded-bl-[2rem] opacity-20 transition-all duration-500 group-hover:scale-150" />
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-amber-600">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Taxila</h3>
              <p className="text-slate-600 mb-6">The Knowledge Core.</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                AI-driven Learning Management System that adapts to your pace, delivering personalized content and real-time performance analytics.
              </p>
              <a href="https://taxila.labskraft.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-amber-700 font-semibold text-sm hover:underline">
                Start Learning <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </motion.div>

            {/* Kruise360 */}
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 rounded-[2rem] bg-blue-50 border border-blue-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-bl-[2rem] opacity-20 transition-all duration-500 group-hover:scale-150" />
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 text-blue-600">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Kruise360</h3>
              <p className="text-slate-600 mb-6">The Career Compass.</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Holistic career acceleration program connecting talent with top-tier enterprises through mentorship, mock interviews, and placement support.
              </p>
              <a href="https://kruise360.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-blue-700 font-semibold text-sm hover:underline">
                Accelerate Career <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA (Future Ready) - Redesigned */}
      <section className="py-32 relative overflow-hidden bg-[#0A0A0B]">
        {/* Animated Background Orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[40vw] h-[40vw] rounded-full blur-[120px] bg-blue-600/30 mix-blend-screen pointer-events-none animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full blur-[120px] bg-indigo-600/30 mix-blend-screen pointer-events-none animate-pulse" style={{ animationDelay: "2s" }} />
        
        {/* Star Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-12 md:py-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-tight relative z-10"
          >
            Ready to shape <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400">
              the Future?
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="text-xl text-slate-300 mb-12 font-light max-w-2xl mx-auto relative z-10"
          >
            Join the ecosystem of innovators, builders, and leaders transforming the digital world. Let's build what's next, together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="relative inline-flex items-center justify-center px-10 py-5 overflow-hidden font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full group shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0A0A0B] transition-all duration-300 hover:shadow-[0_0_60px_-15px_rgba(37,99,235,0.7)]"
            >
              <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black" />
              <span className="relative flex items-center gap-2">
                Partner with Us
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      <CtaSection isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default AboutUs;
