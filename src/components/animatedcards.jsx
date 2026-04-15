import React from "react";
import { motion } from "framer-motion";
import AwsLogo from "../assets/aws-logo.png";
import AzureLogo from "../assets/azure-logo.png";
import GcpLogo from "../assets/gcp-logo.png";
import DatabricksLogo from "../assets/databricks-logo.png";

const AnimatedCards = () => {
    const transition = { type: "spring", stiffness: 200, damping: 20 };

    const partners = [
        {
            logo: AwsLogo,
            name: "AWS",
            tag: "Advanced Partner",
            desc: "Scalable, secure, and high-performance cloud infrastructure.",
            iconBg: "bg-orange-50",
            link: "https://aws.amazon.com/partners/services-tiers/"
        },
        {
            logo: GcpLogo,
            name: "Google Cloud",
            tag: "Premier Partner",
            desc: "Advanced AI, ML, and data analytics for intelligent solutions.",
            iconBg: "bg-blue-50",
            link: "https://partners.cloud.google.com/"
        },
        {
            logo: AzureLogo,
            name: "Microsoft Azure",
            tag: "Solutions Partner",
            desc: "Enterprise-grade secure cloud services for digital transformation.",
            iconBg: "bg-sky-50",
            link: "https://partner.microsoft.com/en-US/"
        },
        {
            logo: DatabricksLogo,
            name: "Databricks",
            tag: "Data Partner",
            desc: "Unified data, analytics, and AI on lakehouse architecture.",
            iconBg: "bg-red-50",
            link: "https://www.databricks.com/partners/partner-program"
        },
    ];

    return (
        <section className="relative py-24 lg:py-32 bg-[#f5f5f5] overflow-hidden">
            {/* Subtle background texture */}
            <div className="absolute inset-0 dotted-grid opacity-[0.03] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Title Section */}
                <div className="text-center mb-16 lg:mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={transition}
                        viewport={{ once: true }}
                        className="inline-block"
                    >
                        <span className="px-4 py-2 rounded-xl bg-white border border-gray-100 text-gray-400 text-[10px] font-bold tracking-[0.2em] uppercase mb-6 inline-block shadow-sm font-geist">
                            Our Ecosystem
                        </span>
                    </motion.div>

                    <motion.h2
                        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-6 tracking-tight font-geist text-gray-900"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ ...transition, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        World-Class Partners
                    </motion.h2>

                    <motion.p
                        className="text-base sm:text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ ...transition, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Empowered by the industry's most advanced technology platforms.
                    </motion.p>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={index}
                            className="group relative h-full"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ ...transition, delay: index * 0.1 }}
                        >
                            <div className="h-full bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col justify-between relative overflow-hidden">
                                {/* Dotted Grid Background on Hover */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 dotted-grid pointer-events-none" />

                                <div className="relative z-10">
                                    {/* Logo Container */}
                                    <div className={`h-20 w-20 rounded-2xl ${partner.iconBg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-inner overflow-hidden border border-gray-50`}>
                                        <img
                                            src={partner.logo}
                                            alt={partner.name}
                                            className="h-10 w-auto object-contain"
                                        />
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 mb-3 font-geist">
                                        {partner.name}
                                    </h3>

                                    <div className="inline-block px-3 py-1 rounded-lg bg-gray-50 border border-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">
                                        {partner.tag}
                                    </div>

                                    <p className="text-[15px] text-gray-500 leading-relaxed font-medium group-hover:text-gray-700 transition-colors">
                                        {partner.desc}
                                    </p>
                                </div>

                                {/* Floating Action Button */}
                                <div className="relative z-10 mt-10 flex justify-end">
                                    <a 
                                        href={partner.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-2xl bg-gray-50 shadow-sm border border-gray-100 flex items-center justify-center group-hover:bg-[#126DFB] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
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
