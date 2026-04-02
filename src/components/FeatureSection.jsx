import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Headphones,
  Cloud,
  BarChart3,
  ShieldCheck,
  BookOpen,
  ClipboardList
} from "lucide-react";

const ServiceCard = ({ service, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const IconComponent = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group relative h-full"
    >
      <div
        className={`h-full bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col relative overflow-hidden ${service.borderColorClass}`}
      >
        {/* Hover Gradient Background */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${service.gradient}`}
        />

        {/* Icon Container */}
        <div
          className={`relative z-10 w-16 h-16 rounded-2xl ${service.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}
        >
          {/* Use explicit text color class from data */}
          <IconComponent className={`w-8 h-8 ${service.iconColorClass}`} strokeWidth={1.5} />
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-black transition-colors">
            {service.title}
          </h3>
          <ul className="space-y-2.5">
            {service.description.map((point, i) => (
              <li
                key={i}
                className="flex items-start text-[15px] font-medium text-gray-500 group-hover:text-gray-700 transition-colors"
              >
                {/* Use explicit bg color class from data */}
                <span className={`mr-2 mt-1.5 w-1.5 h-1.5 rounded-full ${service.dotColorClass} flex-shrink-0`} />
                {point}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Spacer to maintain card height (previously arrow) */}
        <div className="h-10 mt-6" />

      </div>
    </motion.div>
  );
};

const FeatureSection = () => {
  const services = [
    {
      title: "Support & Maintenance",
      description: [
        "24×7 technical support",
        "Dedicated program coordinators",
        "Robust issue tracking",
      ],
      iconBg: "bg-blue-50",
      iconColorClass: "text-blue-600",
      dotColorClass: "bg-blue-400",
      borderColorClass: "group-hover:border-blue-200", // New
      gradient: "from-blue-50 to-indigo-50/50",
      icon: Headphones,
    },
    {
      title: "Virtual Labs Deployment",
      description: [
        "Cloud-hosted, secure VMs",
        "Custom lab environments",
        "Browser-based access",
      ],
      iconBg: "bg-purple-50",
      iconColorClass: "text-purple-600",
      dotColorClass: "bg-purple-400",
      borderColorClass: "group-hover:border-purple-200", // New
      gradient: "from-purple-50 to-fuchsia-50/50",
      icon: Cloud,
    },
    {
      title: "Analytics & Reporting",
      description: [
        "Real-time learner progress",
        "Skill-gap insights",
        "Customizable dashboards",
      ],
      iconBg: "bg-emerald-50",
      iconColorClass: "text-emerald-600",
      dotColorClass: "bg-emerald-400",
      borderColorClass: "group-hover:border-emerald-200", // New
      gradient: "from-emerald-50 to-green-50/50",
      icon: BarChart3,
    },
    {
      title: "Assessment & Proctoring",
      description: [
        "Secure online testing",
        "AI-powered proctoring",
        "Automated scoring & reports",
      ],
      iconBg: "bg-orange-50",
      iconColorClass: "text-orange-600",
      dotColorClass: "bg-orange-400",
      borderColorClass: "group-hover:border-orange-200", // New
      gradient: "from-orange-50 to-amber-50/50",
      icon: ShieldCheck,
    },
    {
      title: "Curriculum Design",
      description: [
        "Custom course creation",
        "Industry-aligned modules",
        "Real-world use cases",
      ],
      iconBg: "bg-rose-50",
      iconColorClass: "text-rose-600",
      dotColorClass: "bg-rose-400",
      borderColorClass: "group-hover:border-rose-200", // New
      gradient: "from-rose-50 to-pink-50/50",
      icon: BookOpen,
    },
    {
      title: "Guided Handouts",
      description: [
        "Structured reference materials",
        "Supports self-paced reinforcement",
        "Easy to access and review",
      ],
      iconBg: "bg-cyan-50",
      iconColorClass: "text-cyan-600",
      dotColorClass: "bg-cyan-400",
      borderColorClass: "group-hover:border-cyan-200", // New
      gradient: "from-cyan-50 to-sky-50/50",
      icon: ClipboardList,
    },
  ];

  return (
    <section id="services" className="bg-gray-50 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Standardized Homepage Title */}
        <motion.div
          className="text-center mb-16 lg:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="text-black">Our  </span>
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            End-to-end solutions designed to empower your learning ecosystem.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
