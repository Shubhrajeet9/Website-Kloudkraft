import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  TrendingUp,
  BookOpen,
  Users,
  Award,
  Clock,
  ChevronDown,
  Star,
  Building,
  Globe,
  Shield,
  Zap,
  Target,
  CheckCircle,
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Code,
  UserCheck,
} from "lucide-react";
import AwsLogo from "../assets/aws-logo.png";
import MetaLogo from "../assets/meta-logo.png";
import WindowsLogo from "../assets/windows-logo.png";
import NetflixLogo from "../assets/netflix-logo.png";
import LabsKraftDemo from "../assets/labskraft-demo.mp4";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Link } from "react-router-dom";
import CTASection from "../components/CTASection";
import NewCTA from "../components/NewCTA";
import Kruise360Testimonials from "../components/Kruise360Testimonials";


// All existing components remain the same (AnimatedSection, CountUp, Icon components)
const AnimatedSection = ({ children, className, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay);
            observer.unobserve(domRef.current);
          }
        });
      },
      { rootMargin: "0px", threshold: 0.1 }
    );

    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <section
      ref={domRef}
      className={`${className} transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
    >
      {children}
    </section>
  );
};

const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const increment = end / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current < end) {
        setCount(Math.ceil(current));
      } else {
        setCount(end);
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration, inView]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

// Icon components
const StarIcon = ({ className = "w-5 h-5", filled = true }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.27l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z" />
  </svg>
);

const PlayIcon = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 22V2l18 10L3 22z" />
  </svg>
);

const CheckIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const ChevronIcon = ({ direction = "right", className = "w-6 h-6" }) => (
  <svg
    className={`${className} transform ${direction === "left" ? "rotate-180" : ""
      }`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
);

// Enhanced Icon Components
const LiveTrainingIcon = ({ className = "w-12 h-12" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z"
    />
    <circle cx="9" cy="12" r="1" fill="currentColor" />
  </svg>
);

const MockInterviewIcon = ({ className = "w-12 h-12" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
    />
  </svg>
);

const HandsOnProjectIcon = ({ className = "w-12 h-12" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.25 6.75L22.5 12l-5.25 5.25M6.75 17.25L1.5 12l5.25-5.25M14.25 3l-4.5 18"
    />
  </svg>
);

// Simple Hero Section (Modernized)
const SimpleHeroSection = ({ onOpen }) => {
  return (
    <AnimatedSection className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-white"></div>
      <div className="absolute top-[10%] right-[10%] w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob"></div>
      <div className="absolute bottom-[10%] left-[10%] w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-left">
          <motion.div
            className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full mb-8 border border-blue-100/50 shadow-sm"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
            <span className="font-bold text-sm tracking-wide uppercase">🚀 Now Available </span>
          </motion.div>

          <motion.h1
            className="text-4xl lg:text-7xl font-extrabold font-apple leading-[1.15] mb-8 text-slate-900 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Launch Your Career with <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Kruise360</span>
          </motion.h1>

          <motion.p
            className="text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Transform from beginner to industry-ready professional through
            hands-on projects, live trainings, and unlimited mock interviews.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-5 items-center justify-center lg:justify-start mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <button
              onClick={onOpen}
              className="w-full sm:w-auto bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all hover:shadow-xl hover:-translate-y-1 active:translate-y-0 group flex items-center justify-center gap-2"
            >
              Get Started Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            className="flex items-center justify-center lg:justify-start space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex -space-x-3">
              {[
                "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
                "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
              ].map((src, index) => (
                <img
                  key={index}
                  className="inline-block h-12 w-12 rounded-full ring-4 ring-white shadow-md hover:scale-110 transition-transform cursor-pointer"
                  src={src}
                  alt={`Student ${index + 1}`}
                />
              ))}
              <div className="inline-block h-12 w-12 rounded-full ring-4 ring-white bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-md">
                +900
              </div>
            </div>
            <p className="text-muted-foreground font-semibold text-sm">
              <span className="text-slate-900">20k+</span> professionals enrolled
            </p>
          </motion.div>
        </div>

        <motion.div
          className="relative perspective-1000"
          initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="relative p-2 glass-morphism rounded-[2.5rem] shadow-2xl overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
              alt="Students learning"
              className="w-full h-[400px] object-cover rounded-[2rem] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent rounded-[2rem]"></div>

            <motion.div
              className="absolute -top-6 -right-6 glass-morphism p-5 rounded-2xl shadow-xl border-indigo-100 animate-float-premium"
              style={{ animationDelay: "1s" }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-bold text-slate-900">Live Session</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1 font-medium">12 students online</p>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 glass-morphism p-5 rounded-2xl shadow-xl border-indigo-100 animate-float-premium"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="text-sm font-bold text-slate-900">95% Success</p>
                  <p className="text-xs text-muted-foreground font-medium">Job Placement</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-5 h-8 border-2 border-slate-200 rounded-full flex justify-center p-1"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-1 h-1 bg-slate-300 rounded-full" />
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
};

// Enhanced Corporate Journey Showcase Component - matches the image design exactly
const CorporateJourneyShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <AnimatedSection
      className="py-20 px-6 bg-white relative overflow-hidden"
      delay={200}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-purple-400/10 to-emerald-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float-delayed"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100/50 rounded-full mb-6 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3">
              <Zap className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Enterprise-Grade Training Solutions
              </span>
            </div>
          </motion.div>

          <motion.h2
            className="text-4xl lg:text-6xl font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-gray-900">Why Leading Companies</span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
              Choose Kruise360
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Transform your workforce with our comprehensive platform that
            combines
            <span className="font-bold text-blue-600">
              {" "}
              expert-led training
            </span>
            ,
            <span className="font-bold text-purple-600">
              {" "}
              practical application
            </span>
            , and
            <span className="font-bold text-cyan-600"> measurable results</span>
            .
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Expert-Led Live Training */}
          <motion.div
            className="group relative h-full"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setActiveFeature(0)}
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 rounded-3xl blur-xl transition-all duration-700"></div>

            <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] overflow-hidden h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Corporate training session led by expert"
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="p-8 flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Expert-Led Live Training
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Interactive sessions with{" "}
                  <span className="font-semibold text-blue-600">
                    industry veterans
                  </span>{" "}
                  who bring real-world experience to your team's learning
                  journey.
                </p>

                <div className="space-y-3">
                  {[
                    "Weekly interactive sessions with Q&A",
                    "Industry-specific curriculum design",
                    "Recorded sessions for future reference",
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center group/item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                      <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interview Excellence Program */}
          <motion.div
            className="group relative h-full"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            onMouseEnter={() => setActiveFeature(1)}
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 rounded-3xl blur-xl transition-all duration-700"></div>

            <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] overflow-hidden h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=800&fit=crop"
                  alt="Professional interview handshake"
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <MessageSquare className="w-6 h-6" />
                </div>
              </div>

              <div className="p-8 flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Interview Excellence Program
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Build confidence through{" "}
                  <span className="font-semibold text-purple-600">
                    unlimited practice sessions
                  </span>{" "}
                  with realistic scenarios tailored to your industry.
                </p>

                <div className="space-y-3">
                  {[
                    "1-on-1 personalized feedback sessions",
                    "Technical & behavioral question banks",
                    "Industry-specific interview scenarios",
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center group/item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                      <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Real-World Project Portfolio */}
          <motion.div
            className="group relative h-full"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            onMouseEnter={() => setActiveFeature(2)}
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 rounded-3xl blur-xl transition-all duration-700"></div>

            <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 group-hover:scale-[1.02] overflow-hidden h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Team collaborating on project portfolio"
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Code className="w-6 h-6" />
                </div>
              </div>

              <div className="p-8 flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Real-World Project Portfolio
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Build an impressive portfolio with{" "}
                  <span className="font-semibold text-emerald-600">
                    industry-relevant projects
                  </span>{" "}
                  that showcase practical skills to potential employers.
                </p>

                <div className="space-y-3">
                  {[
                    "Portfolio-ready professional projects",
                    "Collaborative team-based assignments",
                    "Industry-standard tools and workflows",
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center group/item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                      <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

// Enhanced Statistics Section with Corporate Trust Indicators
const CorporateStatsSection = () => {
  return (
    <AnimatedSection
      className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white"
      delay={300}
    >
      <div className="max-w-7xl mx-auto">
        {/* Company Logos Section */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
        >
          {/* Enhanced heading with gradient text */}
          <motion.p
            className="text-slate-600 font-semibold mb-4 text-sm uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Trusted by industry leaders
          </motion.p>

          <motion.h3
            className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Join 10,000+ professionals at top companies
          </motion.h3>

          {/* Modern grid layout with larger company logos */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
            {[
              {
                name: "Microsoft",
                logo: (
                  <img
                    src={WindowsLogo}
                    alt="Wind"
                    className="w-14 h-8 object-contain"
                  />
                ),
                color: "from-blue-600 to-blue-400",
              },
              {
                name: "Google",
                logo: (
                  <svg viewBox="0 0 24 24" className="w-12 h-12">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                ),
                color: "from-red-500 to-yellow-500",
              },
              {
                name: "AWS",
                logo: (
                  <img
                    src={AwsLogo}
                    alt="AWS"
                    className="w-14 h-8 object-contain"
                  />
                ),
                color: "from-orange-500 to-yellow-400",
              },
              {
                name: "Meta",
                logo: (
                  <img
                    src={MetaLogo}
                    alt="meta"
                    className="w-14 h-8 object-contain"
                  />

                ),
                color: "from-blue-600 to-purple-600",
              },
              {
                name: "Apple",
                logo: (
                  <svg viewBox="0 0 24 24" className="w-12 h-12 fill-current">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                ),
                color: "from-gray-800 to-gray-600",
              },
              {
                name: "Netflix",
                logo: (
                  <img
                    src={NetflixLogo}
                    alt="netflix"
                    className="w-14 h-8 object-contain"
                  />
                ),
                color: "from-red-600 to-red-400",
              },
            ].map((company, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.05,
                  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
                }}
              >
                {/* Glassmorphism card with modern styling */}
                <div className="relative p-10 rounded-2xl bg-indigo-50/50 backdrop-blur-xl border border-indigo-100 shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-500 group-hover:bg-indigo-50/50 aspect-square flex items-center justify-center">
                  {/* Gradient background on hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${company.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  ></div>

                  {/* Subtle gradient border on hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${company.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-[1px]`}
                  >
                    <div className="w-full h-full rounded-2xl bg-indigo-50/50 backdrop-blur-xl"></div>
                  </div>

                  {/* Company logo with enhanced styling */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="text-slate-600 group-hover:text-slate-800 transition-all duration-300 transform group-hover:scale-110">
                      {company.logo}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Grid - matches the image layout */}
        {/* Stats Grid - matches the image layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {[
            {
              number: 20000,
              suffix: "+",
              label: "Professionals Trained",
              description: "Across 150+ companies",
              icon: <Users className="w-5 h-5 sm:w-8 sm:h-8" />,
              color: "blue",
              bg: "bg-blue-100",
              text: "text-blue-600"
            },
            {
              number: 97,
              suffix: "%",
              label: "Success Rate",
              description: "Career advancement within 6 months",
              icon: <Target className="w-5 h-5 sm:w-8 sm:h-8" />,
              color: "green",
              bg: "bg-green-100",
              text: "text-green-600"
            },
            {
              number: 4.9,
              suffix: "/5",
              label: "Average Rating",
              description: "From corporate clients",
              icon: <Star className="w-5 h-5 sm:w-8 sm:h-8" />,
              color: "purple",
              bg: "bg-purple-100",
              text: "text-gray-900" // Star usually dark or distinct
            },
            {
              number: 150,
              suffix: "+",
              label: "Enterprise Clients",
              description: "Fortune 500 companies",
              icon: <Building className="w-5 h-5 sm:w-8 sm:h-8" />,
              color: "purple",
              bg: "bg-purple-100",
              text: "text-purple-600"
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="group flex flex-col items-center justify-center p-4 sm:p-8 bg-white rounded-[1.2rem] sm:rounded-[2rem] border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div
                className={`w-12 h-12 sm:w-20 sm:h-20 rounded-[1rem] sm:rounded-[1.5rem] flex items-center justify-center mb-3 sm:mb-6 transition-transform duration-300 group-hover:scale-110 ${stat.bg} ${stat.text}`}
              >
                {stat.icon}
              </div>

              <div className="text-center">
                <h3 className={`text-2xl sm:text-4xl lg:text-5xl font-bold mb-1 sm:mb-2 tracking-tight ${stat.color === 'blue' ? 'text-blue-600' : stat.color === 'green' ? 'text-blue-600' : stat.color === 'purple' ? 'text-blue-600' : 'text-blue-600'}`}>
                  <CountUp end={stat.number} suffix={stat.suffix} />
                </h3>
                <p className="text-gray-900 font-bold text-xs sm:text-lg mb-1 sm:mb-2">{stat.label}</p>
                <p className="text-gray-500 text-[10px] sm:text-sm leading-relaxed max-w-[200px] mx-auto">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

// Enhanced LabsKraft Section Component with Video
/* ========================================
   LABSKRAFT SECTION (PREMIUM VERSION)
   Includes glassmorphism, 3D tilt frame, and animated aura
======================================== */
const BackgroundAtmosphere = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px] mix-blend-multiply animate-pulse" />
    <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-100/40 rounded-full blur-[120px] mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }} />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-slate-50/50" />
  </div>
);

const PremiumFrame = ({ children, url = "https://labskraft.com" }) => (
  <div className="relative w-full aspect-[1918/1018] perspective-1000 group/frame scale-[1.02]">
    <motion.div
      className="absolute inset-0 glass-morphism rounded-2xl overflow-hidden z-10 flex flex-col border border-indigo-100 shadow-2xl"
      initial={{ rotateY: 5, opacity: 0 }}
      whileInView={{ rotateY: 0, opacity: 1 }}
      whileHover={{
        scale: 1.02,
        rotateY: -2,
        rotateX: 1,
        boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)"
      }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* Pitch Black Top Bar with Mac Dots and URL */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-black z-20 border-b border-indigo-100 flex items-center px-4 justify-between">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-3 py-0.5 rounded-md bg-indigo-50/50 border border-indigo-100 text-[10px] font-mono text-slate-600 hover:text-foreground hover:bg-indigo-50/50 transition-all tracking-wider cursor-pointer text-center min-w-[150px]"
        >
          {url.replace('https://', '')}
        </a>
        <div className="w-10" />
      </div>
      
      <div className="flex-1 overflow-hidden relative bg-slate-900 rounded-b-2xl">
        {children}
      </div>
    </motion.div>
    {/* Frame Glow */}
    <div className="absolute -inset-4 bg-blue-400/20 blur-3xl rounded-[40px] opacity-0 group-hover/frame:opacity-100 transition-opacity duration-700 -z-10" />
  </div>
);

const LabsKraftSection = ({ isActive, onToggle }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  return (
    <motion.div
      ref={containerRef}
      className="relative bg-white px-6 py-24 lg:px-12 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          className="space-y-8 lg:pr-12"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* iOS Style Pill Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            viewport={{ once: true }}
          >
            <span className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold tracking-wider uppercase inline-flex items-center gap-2 border border-blue-100 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              Powering Hands-on Learning
            </span>
          </motion.div>

          {/* Main Heading */}
          <div className="space-y-4">
            <motion.h2
              className="text-4xl lg:text-5xl font-black leading-tight tracking-tight text-slate-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              LabsKraft: The Interactive
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Tech Ecosystem
              </span>
            </motion.h2>

            <motion.p
              className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-lg font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Practice in a high-fidelity environment with zero setup, simulated tools, and real-world workflows that ensure total mastery.
            </motion.p>
          </div>

          {/* Features - More Structured Cards */}
          <div className="grid grid-cols-1 gap-4">
            {[
              {
                title: "Live Peer Collaboration",
                description: "Real-time sync for shared engineering projects.",
                icon: Users,
                color: "text-blue-600",
                bg: "bg-blue-50",
                delay: 0.3
              },
              {
                title: "Intelligent Guidance",
                description: "Get instant validation and logic checks on the fly.",
                icon: Zap,
                color: "text-amber-600",
                bg: "bg-amber-50",
                delay: 0.4
              },
              {
                title: "Enterprise Toolstack",
                description: "Identical workflows used by top engineering teams.",
                icon: Code,
                color: "text-purple-600",
                bg: "bg-purple-50",
                delay: 0.5
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-slate-50/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: feature.delay }}
                viewport={{ once: true }}
              >
                <div className={`w-10 h-10 rounded-lg ${feature.bg} ${feature.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-xs font-medium">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>

        {/* Right Content - Demo Video Area with Premium Frame */}
        <motion.div
          className="relative lg:mt-0 mt-12 max-w-3xl lg:ml-auto w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1.05 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <PremiumFrame>
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              controls
              playsInline
            >
              <source
                src={LabsKraftDemo}
                type="video/mp4"
              />
            </video>

          </PremiumFrame>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Enhanced Taxila Section Component with Video
const TaxilaSection = ({ isActive, onToggle }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  return (
    <motion.div
      ref={containerRef}
      className="bg-white px-6 py-20 lg:px-12 overflow-hidden relative"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
        {/* Left Content - Now Matching LabsKraft Layout */}
        <motion.div
          className="space-y-8 lg:pr-12"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* iOS Style Pill Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            viewport={{ once: true }}
          >
            <span className="px-4 py-1.5 rounded-full bg-purple-50 text-purple-600 text-[10px] font-bold tracking-wider uppercase inline-flex items-center gap-2 border border-purple-100 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
              Ancient Wisdom, Modern Tech
            </span>
          </motion.div>

          {/* Main Heading */}
          <div className="space-y-4">
            <motion.h2
              className="text-4xl lg:text-5xl font-black leading-tight tracking-tight text-slate-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Taxila: The Adaptive
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Learning Workspace
              </span>
            </motion.h2>

            <motion.p
              className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-lg font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Combining ancient educational depth with cutting-edge AI to provide an immersive, self-paced learning journey that evolves with you.
            </motion.p>
          </div>

          {/* Features - Structured Cards */}
          <div className="grid grid-cols-1 gap-4">
            {[
              {
                title: "Curated Knowledge Paths",
                description: "Deep-dive curriculum designed for industry mastery.",
                icon: BookOpen,
                color: "text-purple-600",
                bg: "bg-purple-50",
                delay: 0.3
              },
              {
                title: "Collaborative Labs",
                description: "Work with peers on complex infrastructure scenarios.",
                icon: Users,
                color: "text-blue-600",
                bg: "bg-blue-50",
                delay: 0.4
              },
              {
                title: "Expert Mentorship",
                description: "On-demand guidance from seasoned engineering pros.",
                icon: Award,
                color: "text-amber-600",
                bg: "bg-amber-50",
                delay: 0.5
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-purple-200 hover:bg-slate-50/50 hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: feature.delay }}
                viewport={{ once: true }}
              >
                <div className={`w-10 h-10 rounded-lg ${feature.bg} ${feature.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 group-hover:text-purple-600 transition-colors text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-xs font-medium">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Content - Same Premium Frame as LabsKraft */}
        <motion.div
          className="relative lg:mt-0 mt-12 max-w-3xl lg:ml-auto w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1.05 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <PremiumFrame url="https://taxila.labskraft.com/">
            <video
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              controls
              playsInline
            >
              <source
                src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4"
                type="video/mp4"
              />
            </video>
          </PremiumFrame>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Combined Platform Showcase Component with Modern Switcher
const PlatformShowcase = () => {
  const [activeSection, setActiveSection] = useState("labskraft");

  const sections = [
    { id: "labskraft", label: "LabsKraft", icon: Code, color: "from-blue-600 to-indigo-600" },
    { id: "taxila", label: "Taxila LMS", icon: BookOpen, color: "from-purple-600 to-blue-600" }
  ];

  return (
    <AnimatedSection className="relative overflow-hidden py-10">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col items-center">
        {/* Modern Segmented Switcher */}
        <div className="relative p-1 bg-slate-100 rounded-2xl flex items-center shadow-inner">
          <motion.div
            className={`absolute h-[calc(100%-8px)] rounded-xl shadow-lg bg-gradient-to-r ${sections.find(s => s.id === activeSection)?.color}`}
            layoutId="activePill"
            initial={false}
            animate={{
              width: activeSection === "labskraft" ? "140px" : "140px",
              x: activeSection === "labskraft" ? 4 : 144
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
          
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`relative z-10 w-[140px] py-3 text-sm font-bold transition-colors duration-300 flex items-center justify-center gap-2 ${
                activeSection === section.id ? "text-foreground" : "text-muted-foreground hover:text-slate-800"
              }`}
            >
              <section.icon size={16} />
              {section.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeSection === "labskraft" ? (
          <motion.div
            key="labskraft"
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <LabsKraftSection isActive={true} />
          </motion.div>
        ) : (
          <motion.div
            key="taxila"
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <TaxilaSection isActive={true} />
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatedSection>
  );
};

// Corporate Testimonials with Real Professional Photos
const CorporateTestimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: "Kruise360 transformed our entire engineering team's capabilities. The ROI on professional development has been exceptional, with 85% of participants receiving promotions within 6 months.",
      name: "Sarah Chen",
      title: "VP of Engineering",
      company: "TechCorp Solutions",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "The comprehensive approach to skill development and career advancement has been game-changing for our organization. Our team's confidence and performance have improved dramatically.",
      name: "Michael Rodriguez",
      title: "Chief Technology Officer",
      company: "Innovation Labs",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    {
      text: "What sets Kruise360 apart is their focus on practical, real-world applications. Our developers are now more skilled, confident, and ready to tackle complex challenges.",
      name: "Jennifer Park",
      title: "Head of Talent Development",
      company: "Global Systems Inc",
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1594736797933-d0a9ba7b7e89?w=150&h=150&fit=crop&crop=face",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIcon key={i} className="w-6 h-6 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(
        <StarIcon key="half" className="w-6 h-6 text-yellow-400 opacity-50" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <StarIcon
          key={`empty-${i}`}
          className="w-6 h-6 text-gray-300"
          filled={false}
        />
      );
    }

    return stars;
  };

  return (
    <AnimatedSection
      className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50"
      delay={400}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center px-6 py-3 bg-white border border-blue-100 rounded-full mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Users className="w-5 h-5 text-blue-600 mr-2" />
            <span className="text-sm font-semibold text-blue-700">
              Client Success Stories
            </span>
          </motion.div>

          <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
            <span className="text-gray-900">What Industry Leaders</span>{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Are Saying
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real companies who've transformed their teams with
            Kruise360
          </p>
        </div>

        <div className="relative">
          <motion.div
            className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 hover:shadow-3xl transition-all duration-500"
            key={currentTestimonial}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col lg:flex-row items-center gap-8">
              {/* Professional Photo */}
              <div className="flex-shrink-0 relative">
                <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-gradient-to-r from-blue-500 to-purple-500 shadow-xl">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Company Badge */}
                <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Executive
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="flex-grow text-center lg:text-left">
                {/* Stars */}
                <div className="flex justify-center lg:justify-start mb-6">
                  {renderStars(testimonials[currentTestimonial].rating)}
                  <span className="ml-3 text-gray-700 font-semibold text-lg">
                    {testimonials[currentTestimonial].rating}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="text-xl lg:text-2xl text-gray-700 mb-8 leading-relaxed font-medium italic">
                  "{testimonials[currentTestimonial].text}"
                </blockquote>

                {/* Author Info */}
                <div className="border-t border-gray-200 pt-6">
                  <p className="font-bold text-gray-900 text-xl mb-1">
                    {testimonials[currentTestimonial].name}
                  </p>
                  <p className="text-blue-600 font-semibold mb-1">
                    {testimonials[currentTestimonial].title}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentTestimonial].company}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-center mt-8 space-x-4">
            <motion.button
              onClick={prevTestimonial}
              className="p-4 rounded-full bg-white shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronIcon direction="left" className="w-6 h-6 text-gray-600" />
            </motion.button>
            <motion.button
              onClick={nextTestimonial}
              className="p-4 rounded-full bg-white shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronIcon className="w-6 h-6 text-gray-600" />
            </motion.button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentTestimonial
                  ? "bg-blue-600 scale-125"
                  : "bg-gray-300 hover:bg-gray-400"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

// Main Kruise360 Component - NO NAVBAR
function CorporateKruise360() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-['Inter'] text-gray-900 antialiased">
      {/* Enhanced Corporate Styles */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
          
          .gradient-text {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .floating-animation {
            animation: floating 6s ease-in-out infinite;
          }
          
          @keyframes floating {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          .hover-lift {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .hover-lift:hover {
            transform: translateY(-8px);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
          
          .stagger-animation {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
            animation: staggerFadeInEnhanced 0.8s ease-out forwards;
          }
          
          @keyframes staggerFadeInEnhanced {
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          .magnetic-hover {
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .magnetic-hover:hover {
            transform: scale(1.05);
          }

          .animate-float {
            animation: animate-float 8s ease-in-out infinite;
          }
          
          .animate-float-delayed {
            animation: animate-float-delayed 8s ease-in-out infinite 2s;
          }
          
          @keyframes animate-float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-20px) rotate(2deg); }
            66% { transform: translateY(10px) rotate(-1deg); }
          }
          
          @keyframes animate-float-delayed {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(15px) rotate(-2deg); }
            66% { transform: translateY(-10px) rotate(1deg); }
          }
          
          .bg-grid-pattern {
            background-image: 
              linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
            background-size: 24px 24px;
          }

          .card-hover-effect {
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          }
          
          .card-hover-effect:hover {
            transform: translateY(-8px) rotateX(5deg);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          }

          .shadow-3xl {
            box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
          }
          
          @media (prefers-reduced-motion: reduce) {
            .animate-float,
            .animate-float-delayed,
            .stagger-animation,
            .floating-animation {
              animation: none;
            }
            
            .hover-lift:hover,
            .magnetic-hover:hover,
            .card-hover-effect:hover {
              transform: none;
            }
          }
        `}
      </style>

      {/* Simple Hero Section (No Navbar, Static Image) */}
      <SimpleHeroSection onOpen={() => setIsContactOpen(true)} />

      {/* Corporate Journey Showcase */}
      <CorporateJourneyShowcase />

      {/* Enhanced Statistics */}
      <CorporateStatsSection />

      {/* Platform sections */}
      <PlatformShowcase />

      {/* Success Stories */}
      <Kruise360Testimonials />

      {/* CTA Section */}
      <div id="cta-section">
        <NewCTA onOpen={() => setIsContactOpen(true)} />
        <CTASection isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      </div>
    </div>
  );
}

export default CorporateKruise360;
