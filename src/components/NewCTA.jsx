import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CTA_B = ({ onOpen }) => {
  return (
    <section className="relative bg-white py-28 overflow-hidden font-sans">
      {/* Background Circuit Lines - SVG Pattern */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1440 600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left Circuit Pattern */}
          <motion.path
            d="M-50 150 H100 L160 210 V450"
            stroke="#0047FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.path
            d="M-50 450 H160 L220 390 V150"
            stroke="#0047FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1 }}
          />
          <circle cx="160" cy="210" r="4" fill="#0047FF" />
          <circle cx="220" cy="390" r="4" fill="#0047FF" />

          {/* Right Circuit Pattern */}
          <motion.path
            d="M1490 150 H1340 L1280 210 V450"
            stroke="#0047FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear", delay: 0.5 }}
          />
          <motion.path
            d="M1490 450 H1280 L1220 390 V150"
            stroke="#0047FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear", delay: 1.5 }}
          />
          <circle cx="1280" cy="210" r="4" fill="#0047FF" />
          <circle cx="1220" cy="390" r="4" fill="#0047FF" />

          {/* Center Connections */}
          <motion.path
            d="M500 550 V450 H940 V550"
            stroke="#0047FF"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="500" cy="450" r="3" fill="#0047FF" fillOpacity="0.5" />
          <circle cx="940" cy="450" r="3" fill="#0047FF" fillOpacity="0.5" />
        </svg>
      </div>

      {/* Horizon Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-100 via-white via-45% to-white pointer-events-none opacity-80"></div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-tight mb-6"
        >
          Stop Learning Theory.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Start Deploying.
          </span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
        >
          Level up with guided labs on AWS, Azure & Kubernetes.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <button
            onClick={onOpen}
            className="bg-[#0B0F19] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-900/10 hover:bg-slate-800 hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto group"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA_B;
