import React, { useState } from "react";
import TaxilaHero from "../components/TaxilaHero"; // Updated import
import TaxilaLibrary from "./../components/TaxilaLibrary";
import TaxilaFeatures from "../components/TaxilaFeatures";
// import TechnologySection from "./../components/Technology";
import StackedTestimonials from "../components/Testimonials";
import CtaSection from "../components/CTASection";
import NewCTA from "../components/NewCTA";
import LabsKraftScrollSection from "./../components/Technology";

const Taxila = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const taxilaTechItems = [
    {
      id: 0,
      title: "Learning Record Store (LRS)",
      desc: "High-performance data engine for tracking granular learner behavior and progress analytics.",
      image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tag: "Data Engine",
      color: "bg-blue-600",
    },
    {
      id: 1,
      title: "Global Content Delivery",
      desc: "Low-latency delivery of video lectures and assets worldwide via our optimized edge network.",
      image: "https://images.pexels.com/photos/5380668/pexels-photo-5380668.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tag: "Cloud Scale",
      color: "bg-indigo-600",
    },
    {
      id: 2,
      title: "Adaptive Learning Core",
      desc: "Intelligent micro-services that dynamically adjust difficulty based on student performance.",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1600",
      tag: "AI Powered",
      color: "bg-emerald-600",
    },
  ];

  return (
    <div className="py-20">
      <TaxilaHero />
      <TaxilaFeatures />
      <LabsKraftScrollSection 
        title="Intelligent Learning"
        highlight="Architecture"
        subtitle="A robust, data-driven foundation built to serve millions of concurrent learners with zero friction."
        items={taxilaTechItems}
      />
      <TaxilaLibrary />
      <StackedTestimonials />
      <NewCTA onOpen={() => setIsContactOpen(true)} />
      <CtaSection isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
};

export default Taxila;
