import React from "react";
import { motion } from "framer-motion";
import AwsLogo from "../assets/aws-logo.png";
import AzureLogo from "../assets/azure-logo.png";
import GcpLogo from "../assets/gcp-logo.png";
import DatabricksLogo from "../assets/databricks-logo.png";

const AnimatedCards = () => {
    // Apple-style smooth spring
    const transition = { type: "spring", stiffness: 200, damping: 20 };

    const partners = [
        {
            logo: AwsLogo,
            name: "AWS",
            tag: "Advanced Partner",
            desc: "Scalable, secure, and high-performance cloud infrastructure.",
            gradient: "from-orange-400/20 to-amber-300/20",
            hoverBorder: "group-hover:border-orange-200/50",
            iconBg: "bg-orange-50",
            link: "https://aws.amazon.com/partners/services-tiers/"
        },
        {
            logo: GcpLogo,
            name: "Google Cloud",
            tag: "Premier Partner",
            desc: "Advanced AI, ML, and data analytics for intelligent solutions.",
            gradient: "from-blue-400/20 to-cyan-300/20",
            hoverBorder: "group-hover:border-blue-200/50",
            iconBg: "bg-blue-50",
            link: "https://partners.cloud.google.com/"
        },
        {
            logo: AzureLogo,
            name: "Microsoft Azure",
            tag: "Solutions Partner",
            desc: "Enterprise-grade secure cloud services for digital transformation.",
            gradient: "from-sky-400/20 to-indigo-300/20",
            hoverBorder: "group-hover:border-sky-200/50",
            iconBg: "bg-sky-50",
            link: "https://partner.microsoft.com/en-US/"
        },
        {
            logo: DatabricksLogo,
            name: "Databricks",
            tag: "Data Partner",
            desc: "Unified data, analytics, and AI on lakehouse architecture.",
            gradient: "from-red-400/20 to-rose-300/20",
            hoverBorder: "group-hover:border-red-200/50",
            iconBg: "bg-red-50",
            link: "https://www.databricks.com/partners/partner-program"
        },
    ];

    return (
        <section className="relative py-24 lg:py-32 overflow-hidden">
            {/* Background Atmosphere - iOS style mesh gradients */}
            <div className="absolute inset-0 bg-[#F5F5F7] z-0">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/60 rounded-full blur-[120px] mix-blend-multiply filter animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-100/60 rounded-full blur-[120px] mix-blend-multiply filter animate-pulse" style={{ animationDuration: '10s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-50/50 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Title Section */}
                <div className="text-center mb-20 lg:mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={transition}
                        viewport={{ once: true }}
                        className="inline-block"
                    >
                        {/* iOS Pill Badge */}
                        <span className="px-4 py-1.5 rounded-full bg-indigo-50/50 backdrop-blur-md border border-indigo-100 text-slate-600 text-xs font-bold tracking-wider uppercase mb-6 inline-block shadow-sm">
                            Our Ecosystem
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-4xl sm:text-5xl lg:text-7xl font-black text-center mb-8 sm:mb-10 lg:mb-12 tracking-tight"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ ...transition, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-slate-900">World-Class </span>
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Partners
                        </span>
                    </motion.h2>

                    <motion.p
                        className="text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ ...transition, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Empowered by the industry's most advanced technology platforms.
                    </motion.p>
                </div>

                {/* Bento Grid with Glassmorphism */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            className="group relative h-full"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ ...transition, delay: index * 0.1 }}
                        >
                            {/* Card - iOS Glass Material */}
                            <div className={`
                                h-full rounded-[32px] p-8 
                                glass-morphism ${partner.hoverBorder}
                                shadow-[0_8px_30px_rgb(0,0,0,0.04)]
                                group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]
                                group-hover:bg-indigo-50/50
                                transition-all duration-500 ease-out
                                flex flex-col justify-between
                                relative overflow-hidden
                            `}>
                                {/* Subtle Inner Gradient highlight */}
                                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${partner.gradient}`} />

                                {/* Top Glare */}
                                <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/40 to-transparent pointer-events-none" />

                                {/* Content */}
                                <div className="relative z-10">
                                    {/* Logo Container */}
                                    <div className={`h-20 w-20 rounded-2xl ${partner.iconBg} flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                                        <img
                                            src={partner.logo}
                                            alt={partner.name}
                                            className="h-10 w-auto object-contain"
                                        />
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                                        {partner.name}
                                    </h3>

                                    <div className="inline-block px-3 py-1 rounded-full bg-slate-100/50 border border-slate-200/50 text-[11px] font-bold text-slate-600 uppercase tracking-wide mb-4 backdrop-blur-sm">
                                        {partner.tag}
                                    </div>

                                    <p className="text-[15px] text-muted-foreground leading-relaxed font-medium group-hover:text-slate-700">
                                        {partner.desc}
                                    </p>
                                </div>

                                {/* Floating Action Button */}
                                <div className="relative z-10 mt-8 flex justify-end">
                                    <a 
                                        href={partner.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-indigo-50/50 shadow-sm border border-white flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-45 transition-all duration-300 hover:bg-white"
                                    >
                                        <svg className="w-4 h-4 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AnimatedCards;
