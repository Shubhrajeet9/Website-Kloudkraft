"use client";
import React from "react";
import { BookOpen, Zap, Users, BarChart3, Shield, Settings } from "lucide-react";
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
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-gray-50 to-transparent rounded-full blur-2xl group-hover:from-emerald-100/40 transition-colors duration-500" />
    </motion.div>
  );
};

const TaxilaFeatures = () => {
  const features = [
    {
      icon: <BookOpen />,
      title: "Interactive Courseware",
      description: "Multimedia-rich lessons with embedded quizzes, interactive simulations, and high-fidelity video content.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      gradient: "from-blue-50/50 to-indigo-50/30",
    },
    {
      icon: <Zap />,
      title: "Adaptive Learning Paths",
      description: "AI-driven curriculum that dynamically scales with each learner's unique pace, style, and progress.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      gradient: "from-emerald-50/50 to-teal-50/30",
    },
    {
      icon: <Users />,
      title: "Real-time Collaboration",
      description: "Dedicated virtual study rooms, live whiteboarding, and peer-to-peer discussion boards for social learning.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
      gradient: "from-purple-50/50 to-fuchsia-50/30",
    },
    {
      icon: <BarChart3 />,
      title: "Advanced Analytics",
      description: "Deep behavioral insights and predictive modeling to track student performance and identify skill gaps.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
      gradient: "from-orange-50/50 to-amber-50/30",
    },
    {
      icon: <Shield />,
      title: "Secure Assessments",
      description: "AI-proctored testing environments ensure academic integrity while maintaining a seamless user experience.",
      colSpan: "lg:col-span-4",
      iconBg: "bg-pink-50",
      iconColor: "text-pink-600",
      gradient: "from-pink-50/50 to-rose-50/30",
    },
    {
      icon: <Settings />,
      title: "Unified Resource Hub",
      description: "Centralized access to textbooks, recorded lectures, virtual labs, and supplementary materials in one click.",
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
            Modern Learning with{" "}
            <span className="bg-gradient-to-r from-blue-500 to-sky-600 bg-clip-text text-transparent">
              Taxila
            </span>
          </h2>
          <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            The most advanced, adaptive Learning Management System designed for modern institutions.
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

export default TaxilaFeatures;
