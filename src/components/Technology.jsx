"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LabsKraftExpandingCards({
  title = "Cutting-Edge",
  highlight = "Infrastructure",
  subtitle = "Explore our suite of advanced tools designed to power your development, operations, and research workflows.",
  items: customItems,
}) {
  const defaultItems = useMemo(
    () => [
      {
        id: 0,
        title: "Cloud-Hosted Virtual Labs",
        desc: "Spin up fully configured VMs in seconds — Ubuntu, Windows, Kali, Docker hosts, Kubernetes clusters and more.",
        image:
          "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1600",
        tag: "Virtualization",
        color: "bg-blue-600",
      },
      {
        id: 1,
        title: "DevOps & Cloud Ecosystem",
        desc: "Seamlessly integrate Docker, Kubernetes, Jenkins, GitLab Runners, Terraform, and Ansible for robust CI/CD pipelines.",
        image:
          "https://images.pexels.com/photos/5380668/pexels-photo-5380668.jpeg?auto=compress&cs=tinysrgb&w=1600",
        tag: "Automation",
        color: "bg-indigo-600",
      },
      {
        id: 2,
        title: "AI/ML Training Workspace",
        desc: "Access GPU-powered notebooks and model training environments. Streamline your ML pipelines and dataset ingestion.",
        image:
          "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1600",
        tag: "Machine Learning",
        color: "bg-emerald-600",
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const items = customItems || defaultItems;

  return (
    <section className="w-full bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-slate-900">
            {title}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              {highlight}
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* EXPANDING CARDS CONTAINER */}
        <div className="flex flex-col lg:flex-row gap-4 h-[800px] lg:h-[600px]">
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              onMouseEnter={() => setActive(item.id)} // Trigger expansion on hover
              onClick={() => setActive(item.id)}      // Keep click for mobile/touch
              className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${active === item.id
                ? "flex-[3] lg:flex-[3.5]" // Active card takes up more space
                : "flex-[1] hover:flex-[1.2]" // Inactive cards are smaller
                }`}
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className={`absolute inset-0 bg-slate-900/40 transition-opacity duration-500 ${active === item.id ? "bg-slate-900/20" : "bg-slate-900/60 group-hover:bg-slate-900/50"
                }`} />

              {/* Gradient for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />

              {/* Content Container */}
              <div className="absolute inset-0 p-6 lg:p-10 flex flex-col justify-end">

                {/* Active State Content */}
                {active === item.id ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                  >
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-foreground mb-4 ${item.color}`}>
                      {item.tag}
                    </div>
                    <h3 className="text-2xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-slate-200 text-base md:text-lg leading-relaxed max-w-lg">
                      {item.desc}
                    </p>
                  </motion.div>
                ) : (
                  /* Inactive State Content (Vertical Text) */
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 lg:left-10 lg:translate-x-0 lg:bottom-10">
                    <h3 className="text-xl font-bold text-foreground/80 whitespace-nowrap lg:-rotate-90 lg:origin-bottom-left tracking-wider">
                      {item.title}
                    </h3>
                    <div className={`mt-4 w-2 h-2 rounded-full mx-auto lg:mx-0 ${item.color}`} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
