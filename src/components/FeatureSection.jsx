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
        className="h-full bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col relative overflow-hidden"
      >
        {/* Dotted Grid Background on Hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 dotted-grid pointer-events-none" />

        {/* Icon Container */}
        <div
          className="relative z-10 w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500"
        >
          <IconComponent className="w-8 h-8 text-[#126DFB]" strokeWidth={1.5} />
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors font-geist">
            {service.title}
          </h3>
          <ul className="space-y-3">
            {service.description.map((point, i) => (
              <li
                key={i}
                className="flex items-start text-[15px] font-medium text-gray-500 group-hover:text-gray-700 transition-colors leading-relaxed"
              >
                <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Decorative subtle blue glow on hover */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-400/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
      icon: Headphones,
    },
    {
      title: "Virtual Labs Deployment",
      description: [
        "Cloud-hosted, secure VMs",
        "Custom lab environments",
        "Browser-based access",
      ],
      icon: Cloud,
    },
    {
      title: "Analytics & Reporting",
      description: [
        "Real-time learner progress",
        "Skill-gap insights",
        "Customizable dashboards",
      ],
      icon: BarChart3,
    },
    {
      title: "Assessment & Proctoring",
      description: [
        "Secure online testing",
        "AI-powered proctoring",
        "Automated scoring & reports",
      ],
      icon: ShieldCheck,
    },
    {
      title: "Curriculum Design",
      description: [
        "Custom course creation",
        "Industry-aligned modules",
        "Real-world use cases",
      ],
      icon: BookOpen,
    },
    {
      title: "Guided Handouts",
      description: [
        "Structured reference materials",
        "Supports self-paced reinforcement",
        "Easy to access and review",
      ],
      icon: ClipboardList,
    },
  ];

  return (
    <section id="services" className="bg-[#f5f5f5] py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 dotted-grid opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-20 lg:mb-28"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-8 tracking-tight font-geist">
            Our <span className="text-[#126DFB]">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-500 font-medium max-w-3xl mx-auto leading-relaxed">
            Scalable, secure, and end-to-end solutions designed to empower your learning ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;


