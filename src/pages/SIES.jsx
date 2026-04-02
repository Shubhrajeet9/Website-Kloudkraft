import React, { useEffect, useState, useRef } from "react";
import Swiper from "swiper";
import "swiper/css";
import AOS from "aos";
import "aos/dist/aos.css";
import "remixicon/fonts/remixicon.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import mou from "../assets/workshop.jpg";
import shubh from "../assets/shubh.jpg";
import abhisir from "../assets/abhisir.jpg";
import prasad from "../assets/prasad.jpg";
import suyash from "../assets/suyash.jpg";
import NewCTA from "../components/NewCTA";
import CTASection from "../components/CTASection";

// 2025 Modern CSS Styles with Enhanced Animations
const modernStyles = `
  /* CSS Custom Properties for 2025 Design System */
  :root {
    --primary-50: #f0f4ff;
    --primary-100: #e0ecff;
    --primary-200: #c7d2fe;
    --primary-300: #a5b4fc;
    --primary-400: #818cf8;
    --primary-500: #6080FF;
    --primary-600: #4f46e5;
    --primary-700: #4338ca;
    --primary-800: #3730a3;
    --primary-900: #312e81;
    
    --neutral-50: #f8fafc;
    --neutral-100: #f1f5f9;
    --neutral-200: #e2e8f0;
    --neutral-300: #cbd5e1;
    --neutral-400: #94a3b8;
    --neutral-500: #64748b;
    --neutral-600: #475569;
    --neutral-700: #334155;
    --neutral-800: #1e293b;
    --neutral-900: #0f172a;
    
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
    --spacing-xl: 3rem;
    --spacing-2xl: 4rem;
    --spacing-3xl: 6rem;
    
    --radius-sm: 0.5rem;
    --radius-md: 1rem;
    --radius-lg: 1.5rem;
    --radius-xl: 2rem;
    --radius-2xl: 3rem;
    
    --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
    --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
    --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
    
    --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-smooth: 700ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  /* Enhanced Keyframe Animations */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(40px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(40px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-40px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(2deg); }
  }
  
  @keyframes gentlePulse {
    0%, 100% { 
      box-shadow: 0 0 0 0 rgba(96, 128, 255, 0.7);
      transform: scale(1);
    }
    50% { 
      box-shadow: 0 0 0 10px rgba(96, 128, 255, 0);
      transform: scale(1.02);
    }
  }
  
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  
  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
  
  @keyframes morphBorder {
    0%, 100% { border-radius: var(--radius-xl); }
    25% { border-radius: var(--radius-2xl); }
    50% { border-radius: var(--radius-lg); }
    75% { border-radius: var(--radius-2xl); }
  }

  /* Modern Animation Classes */
  .animate-fade-in-up {
    animation: fadeInUp var(--transition-smooth) ease-out forwards;
  }
  
  .animate-scale-in {
    animation: scaleIn var(--transition-smooth) ease-out forwards;
  }
  
  .animate-slide-in-right {
    animation: slideInRight var(--transition-smooth) ease-out forwards;
  }
  
  .animate-slide-in-left {
    animation: slideInLeft var(--transition-smooth) ease-out forwards;
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animate-pulse-gentle {
    animation: gentlePulse 3s ease-in-out infinite;
  }
  
  .animate-shimmer {
    background: linear-gradient(
      90deg,
      var(--neutral-200) 0%,
      var(--primary-100) 50%,
      var(--neutral-200) 100%
    );
    background-size: 200% 100%;
    animation: shimmer 2s ease-in-out infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .animate-gradient {
    background: linear-gradient(
      45deg,
      var(--primary-400),
      var(--primary-600),
      var(--primary-500),
      var(--primary-700)
    );
    background-size: 400% 400%;
    animation: gradientShift 4s ease infinite;
  }
  
  .animate-morph {
    animation: morphBorder 8s ease-in-out infinite;
  }

  /* Modern Utility Classes */
  .glass-effect {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .soft-shadow {
    box-shadow: var(--shadow-lg);
  }
  
  .hover-lift {
    transition: all var(--transition-base);
  }
  
  .hover-lift:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: var(--shadow-2xl);
  }
  
  .modern-button {
    position: relative;
    overflow: hidden;
    transition: all var(--transition-base);
  }
  
  .modern-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left var(--transition-slow);
  }
  
  .modern-button:hover::before {
    left: 100%;
  }
  
  .modern-button:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-xl);
  }
  
  .text-gradient {
    background: linear-gradient(135deg, var(--primary-600), var(--primary-400));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .border-gradient {
    background: linear-gradient(var(--neutral-50), var(--neutral-50)) padding-box,
                linear-gradient(135deg, var(--primary-200), var(--primary-400)) border-box;
    border: 2px solid transparent;
  }

  /* Interactive Elements */
  .interactive-card {
    transition: all var(--transition-base);
    cursor: pointer;
  }

  .interactive-card:hover {
    transform: translateY(-12px) scale(1.03);
    box-shadow: var(--shadow-2xl);
  }

  .interactive-card:hover .card-content {
    transform: scale(1.05);
  }

  .card-content {
    transition: transform var(--transition-base);
  }

  /* Responsive Typography */
  .heading-xl {
    font-size: clamp(2.5rem, 5vw, 4rem);
    line-height: 1.1;
    font-weight: 800;
    letter-spacing: -0.02em;
  }
  
  .heading-lg {
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.2;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  
  .heading-md {
    font-size: clamp(1.5rem, 3vw, 2rem);
    line-height: 1.3;
    font-weight: 600;
  }
  
  .body-lg {
    font-size: clamp(1.125rem, 2vw, 1.25rem);
    line-height: 1.6;
  }
  
  .body-base {
    font-size: clamp(1rem, 1.5vw, 1.125rem);
    line-height: 1.5;
  }

  /* Modern Grid System */
  .modern-grid {
    display: grid;
    gap: var(--spacing-xl);
  }
  
  .modern-grid-auto {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
  
  .modern-grid-3 {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 768px) {
    .modern-grid-3 {
      grid-template-columns: 1fr;
    }
  }

  /* Enhanced Sections */
  .section-padding {
    padding: var(--spacing-3xl) 0;
  }
  
  .container-modern {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 var(--spacing-lg);
  }
  
  @media (max-width: 640px) {
    .container-modern {
      padding: 0 var(--spacing-md);
    }
  }
`;

// Enhanced Intersection Observer Hook
const useIntersectionObserver = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold,
        rootMargin: '50px 0px -50px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
};

// Fixed Hero Section
const Hero = () => {
  const [heroRef, isVisible] = useIntersectionObserver(0.3);

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex items-center section-padding bg-gradient-to-br from-white via-blue-50/30 to-white relative overflow-hidden"
    >
      {/* Floating Background Elements */}
      <div className="absolute inset-0 opacity-60">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div
          className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-br from-blue-200 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-float"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute -bottom-8 left-20 w-72 h-72 bg-gradient-to-br from-blue-50 to-blue-150 rounded-full mix-blend-multiply filter blur-3xl animate-float"
          style={{ animationDelay: '4s' }}
        ></div>
      </div>

      <div className="container-modern relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 lg:gap-28 items-center">
          {/* Text Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="space-y-4">
              <h1 className="text-3xl lg:text-6xl font-bold leading-tight">
                <span className="text-gradient animate-shimmer">KLOUDKRAFT</span>
                <span className="text-neutral-800 mx-4">×</span>
                <span className="text-neutral-800">SIES</span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
            </div>

            <p className="text-xl text-neutral-600 leading-relaxed max-w-2xl">
              A strategic collaboration sealed with a Memorandum of Understanding (MoU).
              KloudKraft and SIES have joined forces to empower students with cutting-edge
              technology skills for future-ready careers. This partnership aims to bridge
              the gap between academic learning and industry by offering{" "}
              <span className="whitespace-nowrap">hands-on experience</span>,{" "}
              <span className="whitespace-nowrap">expert-led sessions</span>, and{" "}
              <span className="whitespace-nowrap">real-world projects</span>.
            </p>



            <div className="flex flex-col sm:flex-row gap-6">
              <button className="modern-button bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold soft-shadow animate-gradient">
                <span className="relative z-10">Explore Partnership</span>
              </button>
              <button className="modern-button glass-effect border-gradient text-blue-700 px-8 py-4 rounded-2xl text-lg font-semibold">
                <span className="relative z-10">Learn More</span>
              </button>
            </div>
          </div>

          {/* Image Content - Shifted Right */}
          <div
            className={`${isVisible ? 'animate-scale-in' : 'opacity-0'}`}
            style={{ animationDelay: '300ms' }}
          >
            <div className="relative w-full lg:translate-x-6">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-200/50 to-blue-300/50 rounded-xl blur-lg animate-pulse-gentle"></div>
              <img
                src={mou}
                alt="KloudKraft x SIES Partnership"
                className="relative rounded-xl soft-shadow w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


// Enhanced Counter Component
const CountUp = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [counterRef, isVisible] = useIntersectionObserver(0.7);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = end / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [end, isVisible]);

  return <span ref={counterRef}>{count}{suffix}</span>;
};

// Modern Collaboration Card
const CollaborationCard = ({ icon, title, description, delay, index }) => {
  const [cardRef, isVisible] = useIntersectionObserver(0.3);
  const [isHovered, setIsHovered] = useState(false);

  const metrics = [
    { value: 50, suffix: "+" },
    { value: 150, suffix: "+" },
    { value: 25, suffix: "+" }
  ];

  return (
    <article
      ref={cardRef}
      className={`group interactive-card bg-white rounded-3xl p-8 border-gradient soft-shadow relative overflow-hidden ${isVisible ? 'animate-scale-in' : 'opacity-0'
        }`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-content space-y-6">
        <div className={`w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center soft-shadow transition-transform duration-300 ${isHovered ? 'scale-110 rotate-3' : ''
          }`}>
          <i className={`${icon} text-2xl text-white`}></i>
        </div>

        <h3 className="heading-md text-neutral-800 group-hover:text-gradient transition-all duration-300">
          {title}
        </h3>

        <p className="body-base text-neutral-600 leading-relaxed">
          {description}
        </p>

        <div className="text-4xl font-bold text-gradient">
          <CountUp end={metrics[index].value} suffix={metrics[index].suffix} />
        </div>
      </div>
    </article>
  );
};

// Enhanced Collaboration Section
const Collaboration = () => {
  const [sectionRef, isVisible] = useIntersectionObserver(0.2);

  return (
    <section ref={sectionRef} className="section-padding bg-white" id="collaboration">
      <div className="container-modern">
        <div className={`text-center space-y-6 mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="heading-lg text-neutral-800">
            Our Collaboration at a <span className="text-gradient">Glance</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="modern-grid modern-grid-3">
          <CollaborationCard
            icon="ri-user-voice-line"
            title="Workshops Conducted"
            description="Hands-on sessions on cloud computing, AWS, and edge technologies with real-world applications."
            delay={0}
            index={0}
          />
          <CollaborationCard
            icon="ri-user-star-line"
            title="Students Trained"
            description="Equipping students with industry-relevant skills for real-world challenges and career success."
            delay={100}
            index={1}
          />
          <CollaborationCard
            icon="ri-code-box-line"
            title="Advanced Lab Sessions"
            description="Practical challenges using the LabsKraft platform for hands-on learning and skill development."
            delay={200}
            index={2}
          />
        </div>
      </div>
    </section>
  );
};

// Enhanced Achievements Section
const Achievements = () => {
  const [sectionRef, isVisible] = useIntersectionObserver(0.2);

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-br from-neutral-50 to-blue-50/30" id="achievements">
      <div className="container-modern">
        <div className={`text-center space-y-6 mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="heading-lg text-neutral-800">
            What We've <span className="text-gradient animate-shimmer">Accomplished</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="modern-grid modern-grid-auto items-center">
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="glass-effect rounded-3xl p-8 soft-shadow hover-lift">
              <h3 className="heading-md text-neutral-800 mb-6 flex items-center">
                <span className="w-3 h-3 bg-blue-500 rounded-full mr-4"></span>
                Workshop Highlights
              </h3>
              <ul className="space-y-4 text-neutral-600 body-base">
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-500 text-xl mr-3 mt-1"></i>
                  Cloud Computing and AWS Hands-on Training
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-500 text-xl mr-3 mt-1"></i>
                  Real-time Problem Solving with LabsKraft
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-500 text-xl mr-3 mt-1"></i>
                  Cross-Department Engagement & Participation
                </li>
              </ul>
            </div>

            <div className="glass-effect rounded-3xl p-8 soft-shadow hover-lift">
              <h3 className="heading-md text-neutral-800 mb-6 flex items-center">
                <span className="w-3 h-3 bg-blue-600 rounded-full mr-4"></span>
                Advanced Labs
              </h3>
              <ul className="space-y-4 text-neutral-600 body-base">
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-500 text-xl mr-3 mt-1"></i>
                  CLI & Container-Based Lab Challenges
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-500 text-xl mr-3 mt-1"></i>
                  Certifications Awarded to Top Performers
                </li>
              </ul>
            </div>

            <a
              href="https://forms.gle/UKXbsbHoiSinSRmz7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block modern-button bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-8 rounded-2xl body-lg font-semibold soft-shadow animate-gradient"
            >
              <span className="relative z-10">
                Enroll Now <i className="ri-arrow-right-line ml-2"></i>
              </span>
            </a>
          </div>

          <div className={`${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
            <div className="modern-grid gap-6" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              <div className="space-y-6">
                <div className="hover-lift">
                  <img
                    src={abhisir}
                    alt="Abhisir - Workshop Session"
                    className="rounded-3xl w-full h-auto soft-shadow animate-morph"
                    loading="lazy"
                  />
                </div>
                <div className="hover-lift">
                  <img
                    src={shubh}
                    alt="Shubh - Interactive Session"
                    className="rounded-3xl w-full h-auto soft-shadow animate-morph"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-6 mt-8">
                <div className="hover-lift">
                  <img
                    src={suyash}
                    alt="Suyash - Lab Session"
                    className="rounded-3xl w-full h-auto soft-shadow animate-morph"
                    loading="lazy"
                  />
                </div>
                <div className="hover-lift">
                  <img
                    src={prasad}
                    alt="Prasad - Technical Discussion"
                    className="rounded-3xl w-full h-auto soft-shadow animate-morph"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Modern Special Card
const SpecialCard = ({ icon, title, description, delay, gradient }) => {
  const [cardRef, isVisible] = useIntersectionObserver(0.3);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      ref={cardRef}
      className={`group interactive-card glass-effect rounded-3xl p-8 border-gradient relative overflow-hidden ${isVisible ? 'animate-scale-in' : 'opacity-0'
        }`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-content space-y-6">
        <div className={`w-20 h-20 bg-gradient-to-br ${gradient} rounded-3xl flex items-center justify-center soft-shadow transition-transform duration-300 ${isHovered ? 'scale-110 rotate-6' : ''
          }`}>
          <i className={`${icon} text-3xl text-white`}></i>
        </div>

        <h3 className="heading-md text-neutral-800 group-hover:text-gradient transition-all duration-300">
          {title}
        </h3>

        <p className="body-base text-neutral-600 leading-relaxed">
          {description}
        </p>

        <div className={`transform transition-all duration-300 ${isHovered ? 'translate-x-2 opacity-100' : 'translate-x-0 opacity-0'
          }`}>
          <i className="ri-arrow-right-line text-2xl text-blue-500"></i>
        </div>
      </div>
    </article>
  );
};

// Enhanced Special Section
const Special = () => {
  const [sectionRef, isVisible] = useIntersectionObserver(0.2);

  return (
    <section ref={sectionRef} className="section-padding bg-white" id="special">
      <div className="container-modern">
        <div className={`text-center space-y-6 mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="heading-lg text-neutral-800">
            What's <span className="text-gradient animate-shimmer">Special</span> for SIES
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="modern-grid modern-grid-3">
          <SpecialCard
            icon="ri-user-voice-line"
            title="Industry Expert Mentorship"
            description="Personalized guidance from KloudKraft professionals to bridge academia and industry seamlessly."
            delay={0}
            gradient="from-blue-500 to-blue-600"
          />
          <SpecialCard
            icon="ri-tools-line"
            title="Live Execution Platform"
            description="Interactive labs for tackling real-world tech challenges with hands-on learning experiences."
            delay={100}
            gradient="from-blue-600 to-blue-700"
          />
          <SpecialCard
            icon="ri-briefcase-line"
            title="Placement Training Program"
            description="Comprehensive support to prepare students for top industry roles with guaranteed success."
            delay={200}
            gradient="from-blue-400 to-blue-500"
          />
        </div>
      </div>
    </section>
  );
};

// Modern Testimonial Card
const TestimonialCard = ({ quote, rating, author }) => (
  <div className="swiper-slide">
    <div className="glass-effect rounded-3xl p-8 border-gradient text-center flex flex-col min-h-[350px] justify-between group interactive-card">
      <div className="space-y-6">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto flex items-center justify-center soft-shadow group-hover:scale-110 transition-transform duration-300">
          <i className="ri-user-heart-line text-3xl text-white"></i>
        </div>

        <div>
          <i className="ri-double-quotes-l text-5xl text-blue-300 mb-4 block opacity-50"></i>
          <p className="body-base text-neutral-700 leading-relaxed italic font-medium">
            {quote}
          </p>
        </div>

        <div className="text-blue-400 text-2xl animate-shimmer">{rating}</div>
        <div className="border-t border-blue-100 pt-4">
          <span className="text-neutral-800 font-bold body-lg block">
            {author}
          </span>
          <span className="text-blue-500 text-sm font-medium mt-1 block">
            Verified Student
          </span>
        </div>
      </div>
    </div>
  </div>
);

// Enhanced Testimonials Section
const Testimonials = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [sectionRef, isVisible] = useIntersectionObserver(0.2);

  useEffect(() => {
    const swiper = new Swiper(".testimonial-swiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      centeredSlides: true,
      loop: true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
      },
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      effect: 'coverflow',
      coverflowEffect: {
        rotate: 15,
        stretch: 0,
        depth: 100,
        modifier: 1.5,
        slideShadows: false,
      },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 20 },
        640: { slidesPerView: 2, spaceBetween: 25 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
      },
    });

    setSwiperInstance(swiper);
    return () => swiper.destroy();
  }, []);

  const testimonials = [
    {
      quote: "Kloud Kraft's seminar was highly informative and well-structured. The speakers were knowledgeable, and the session was engaging with real-world insights. Highly recommended!",
      rating: "★★★★★",
      author: "Ishaa Wagh"
    },
    {
      quote: "It was an excellent session by Kloud Kraft. Very well demonstrated. Co-ordinators were quite interactive and helpful. Also the speakers were good.",
      rating: "★★★★☆",
      author: "Sahil Navale"
    },
    {
      quote: "Just everything was perfect the management, the flow of the class and the speakers too.",
      rating: "★★★★★",
      author: "Tanvi More"
    },
    {
      quote: "One-to-one hands on concept clearing session wonderful!!",
      rating: "★★★★★",
      author: "Aryan Singh"
    },
    {
      quote: "The practical labs were amazing! I learned more in one session than I did in months of theoretical classes. The KloudKraft platform made everything so interactive and easy to understand.",
      rating: "★★★★★",
      author: "Priya Sharma"
    },
    {
      quote: "Outstanding workshop experience! The instructors were patient and explained complex cloud concepts in a very simple way. I feel confident about pursuing cloud computing now.",
      rating: "★★★★★",
      author: "Rohan Patel"
    }
  ];

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-br from-neutral-50 to-blue-50/30 relative overflow-hidden" id="testimonials">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container-modern relative z-10">
        <div className={`text-center space-y-8 mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="heading-xl text-gradient animate-shimmer">
            Voices from SIES
          </h2>
          <p className="body-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Real experiences from our amazing students who have transformed their careers with KloudKraft
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="testimonial-slider">
          <div className="swiper testimonial-swiper">
            <div className="swiper-wrapper">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} />
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center gap-12 mt-16">
            <button
              className="swiper-button-prev group !text-white !w-16 !h-16 !bg-gradient-to-r !from-blue-500 !to-blue-600 !rounded-full hover:!from-blue-600 hover:!to-blue-700 !transition-all !duration-300 modern-button !soft-shadow !border-2 !border-white"
              onClick={() => swiperInstance && swiperInstance.slidePrev()}
            >
              <i className="ri-arrow-left-line text-xl group-hover:scale-110 transition-transform duration-300"></i>
            </button>

            <div className="swiper-pagination !position-static !flex !justify-center !gap-2"></div>

            <button
              className="swiper-button-next group !text-white !w-16 !h-16 !bg-gradient-to-r !from-blue-500 !to-blue-600 !rounded-full hover:!from-blue-600 hover:!to-blue-700 !transition-all !duration-300 modern-button !soft-shadow !border-2 !border-white"
              onClick={() => swiperInstance && swiperInstance.slideNext()}
            >
              <i className="ri-arrow-right-line text-xl group-hover:scale-110 transition-transform duration-300"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Card Component for What's Next (replacing timeline)
const NextCard = ({ icon, title, description, date, delay, isActive }) => {
  const [cardRef, isVisible] = useIntersectionObserver(0.3);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      ref={cardRef}
      className={`group interactive-card glass-effect rounded-3xl p-8 border-gradient relative overflow-hidden ${isVisible ? 'animate-scale-in' : 'opacity-0'
        }`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-content space-y-6">
        <div className="flex items-center justify-between">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center soft-shadow transition-all duration-500 ${isActive
            ? 'bg-gradient-to-br from-blue-500 to-blue-600 scale-110 animate-pulse-gentle'
            : 'bg-neutral-300'
            } ${isHovered ? 'rotate-6' : ''}`}>
            <i className={`${icon} text-2xl ${isActive ? 'text-white' : 'text-neutral-600'}`}></i>
          </div>

          {isActive && (
            <span className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-full text-sm font-medium soft-shadow">
              <i className="ri-time-line mr-1"></i>
              Ongoing
            </span>
          )}
          {!isActive && (
            <span className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-full text-sm font-medium soft-shadow">
              <i className="ri-time-line mr-1"></i>
              Coming Soon
            </span>
          )}
        </div>

        <div className="space-y-3">
          <h4 className="text-blue-600 font-semibold">{date}</h4>
          <h3 className="heading-md text-neutral-800 group-hover:text-gradient transition-all duration-300">
            {title}
          </h3>
          <p className="body-base text-neutral-600 leading-relaxed">
            {description}
          </p>
        </div>

        <div className={`transform transition-all duration-300 ${isHovered ? 'translate-x-2 opacity-100' : 'translate-x-0 opacity-0'
          }`}>
          <i className="ri-arrow-right-line text-2xl text-blue-500"></i>
        </div>
      </div>
    </article>
  );
};

// Enhanced WhatsNext Section (replacing timeline with cards)
const WhatsNext = () => {
  const [sectionRef, isVisible] = useIntersectionObserver(0.2);

  return (
    <section ref={sectionRef} className="section-padding bg-white" id="whats-next">
      <div className="container-modern">
        <div className={`text-center space-y-6 mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="heading-lg text-neutral-800">
            What's <span className="text-gradient animate-shimmer">Next</span> at SIES
          </h2>
          <p className="body-lg text-neutral-600 max-w-2xl mx-auto">
            Exciting opportunities and programs coming your way
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="modern-grid modern-grid-3">
          <NextCard
            icon="fas fa-briefcase"
            title="Premium Internships"
            description="Exclusive internship opportunities with leading tech companies for top performers and dedicated learners."
            date="Mar 2026"
            delay={200}
            isActive={true}
          />
          <NextCard
            icon="fas fa-handshake"
            title="Career Placement Program"
            description="Comprehensive placement support with guaranteed job opportunities through our extensive industry network."
            date="May 2026"
            delay={300}
            isActive={false}
          />
          <NextCard
            icon="fas fa-rocket"
            title="Advanced Bootcamps"
            description="Immersive training in DevOps & AI/ML with mentorship, real projects, and industry-recognized certification."
            date="June 2026"
            delay={100}
            isActive={false}
          />
        </div>
      </div>
    </section>
  );
};

// Simple and Elegant CTA/Footer Section
const Footer = () => {
  const [sectionRef, isVisible] = useIntersectionObserver(0.2);

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-br from-blue-50/30 to-white border-t border-blue-100">
      <div className="container-modern">
        {/* Simple CTA Section */}
        <div className={`text-center space-y-8 mb-20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="heading-lg text-neutral-800">
            Ready to <span className="text-gradient">Transform</span> Your Future?
          </h2>
          <p className="body-lg text-neutral-600 max-w-2xl mx-auto">
            Join thousands of students who have already started their journey with KloudKraft
          </p>

          <div className="pt-6">
            <a
              href="https://forms.gle/UKXbsbHoiSinSRmz7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block modern-button bg-gradient-to-r from-blue-500 to-blue-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold soft-shadow animate-gradient"
            >
              <span className="relative z-10">
                Start Your Journey Today
                <i className="ri-arrow-right-line ml-2"></i>
              </span>
            </a>
          </div>
        </div>

        {/* Contact Information */}
        <div className={`modern-grid modern-grid-3 mb-16 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
          <div className="text-center glass-effect rounded-2xl p-6 border-gradient">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <i className="ri-mail-line text-xl text-white"></i>
            </div>
            <h3 className="font-semibold text-neutral-800 mb-2">Email Us</h3>
            <a href="mailto:People@KloudKraft.in" className="text-blue-600 hover:text-blue-700 transition-colors">
              People@KloudKraft.in
            </a>
          </div>

          <div className="text-center glass-effect rounded-2xl p-6 border-gradient">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <i className="ri-chat-3-line text-xl text-white"></i>
            </div>
            <h3 className="font-semibold text-neutral-800 mb-2">Quick Inquiry</h3>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeC7YZKbZsqcRhaGafXPAazMXJ7u6jC6_QDCFjPWj7CXue4Rw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              Contact Form
            </a>
          </div>

          <div className="text-center glass-effect rounded-2xl p-6 border-gradient">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <i className="ri-phone-line text-xl text-white"></i>
            </div>
            <h3 className="font-semibold text-neutral-800 mb-2">Schedule Call</h3>
            <button className="text-blue-600 hover:text-blue-700 transition-colors">
              Book Consultation
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className={`glass-effect rounded-2xl p-8 border-gradient mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '400ms' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gradient">
                <CountUp end={500} suffix="+" />
              </div>
              <p className="text-neutral-600 font-medium">Students Trained</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gradient">
                <CountUp end={50} suffix="+" />
              </div>
              <p className="text-neutral-600 font-medium">Workshops</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gradient">
                <CountUp end={95} suffix="%" />
              </div>
              <p className="text-neutral-600 font-medium">Success Rate</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gradient">
                <CountUp end={25} suffix="+" />
              </div>
              <p className="text-neutral-600 font-medium">Partners</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main SIES Component
const SIES = () => {
  useEffect(() => {
    // Add modern styles to head
    const styleSheet = document.createElement("style");
    styleSheet.innerText = modernStyles;
    document.head.appendChild(styleSheet);

    // Initialize AOS with optimized settings
    AOS.init({
      once: true,
      duration: 800,
      easing: 'ease-out-cubic',
      offset: 50,
      delay: 0,
    });

    // Enhanced smooth scroll
    document.documentElement.style.scrollBehavior = 'smooth';

    // Cleanup
    return () => {
      if (document.head.contains(styleSheet)) {
        document.head.removeChild(styleSheet);
      }
      AOS.refresh();
    };
  }, []);

  return (
    <div className="overflow-x-hidden bg-white">
      <Hero />
      <Collaboration />
      <Achievements />
      <Special />
      <Testimonials />
      <WhatsNext />
      <Footer />
    </div>
  );
};

export default SIES;