"use client";
import React from "react";
import { Cloud, Cpu, Shield, BarChart3, Users, Settings } from "lucide-react";
import { motion } from "framer-motion";

const FeatureCard = ({ feature, i }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: i * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        group relative h-full flex flex-col 
        col-span-1 md:col-span-1 ${feature.colSpan}
        bg-white rounded-[32px] p-8 
        border border-gray-100 shadow-sm 
        hover:shadow-2xl hover:-translate-y-2 
        transition-all duration-500 ease-out 
        overflow-hidden
      `}
    >
      {/* Premium Hover Gradient */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${feature.gradient}`}
      />

      {/* Icon Container */}
      <div
        className={`relative z-10 w-16 h-16 rounded-2xl ${feature.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-sm`}
      >
        {React.cloneElement(feature.icon, {
          className: `w-8 h-8 ${feature.iconColor}`,
          strokeWidth: 1.5
        })}
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-black transition-colors">
          {feature.title}
        </h3>
        <p className="text-[15px] font-medium text-gray-500 group-hover:text-gray-700 leading-relaxed transition-colors">
          {feature.description}
        </p>
      </div>

      {/* Decorative Corner Light */}
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-gray-50 to-transparent rounded-full blur-2xl group-hover:from-blue-100/40 transition-colors duration-500" />
    </motion.div>
  );
};

const LabsKraftFeatures = () => {
  const features = [
    {
      icon: <Cloud />,
      title: "Browser-Based Cloud Labs",
      description: "Access fully functional virtual labs directly from your browser — no complex installation or hardware requirements.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      gradient: "from-blue-50/50 to-indigo-50/30",
    },
    {
      icon: <Cpu />,
      title: "AI & Data Science Ready",
      description: "Optimized environments for Cybersecurity, AI/ML, and intensive Data Science experiments in one secure cloud ecosystem.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      gradient: "from-emerald-50/50 to-teal-50/30",
    },
    {
      icon: <Settings />,
      title: "Instant Virtual Machines",
      description: "Deploy preconfigured, industry-standard VMs in seconds. Designed for maximum reliability and peak performance.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      gradient: "from-purple-50/50 to-fuchsia-50/30",
    },
    {
      icon: <Shield />,
      title: "Enterprise-Grade Security",
      description: "Advanced encryption and granular RBAC controls ensure institutional-level protection of all data and lab environments.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
      gradient: "from-orange-50/50 to-amber-50/30",
    },
    {
      icon: <BarChart3 />,
      title: "Rich Learner Analytics",
      description: "Comprehensive tracking of student progress, interaction metrics, and performance benchmarks with real-time reporting.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-pink-50",
      iconColor: "text-pink-600",
      gradient: "from-pink-50/50 to-rose-50/30",
    },
    {
      icon: <Users />,
      title: "Unlimited Cohort Scaling",
      description: "Seamlessly manage large-scale institutions with dynamic resource allocation that scales alongside your student base.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-indigo-50",
      iconColor: "text-indigo-600",
      gradient: "from-indigo-50/50 to-blue-50/30",
    },
  ];

  return (
    <section
      className="py-24 lg:py-32 bg-gray-50"
      id="features"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16 lg:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            Hands-On Modern Labs with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              LabsKraft
            </span>
          </h2>
          <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Empower institutions with secure, scalable, and AI-powered virtual labs accessible from any device.
          </p>
        </motion.div>

        {/* Responsive Bento Grid */}
        <div
          className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-12 
          gap-6 
          lg:gap-8
        "
        >
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LabsKraftFeatures;
