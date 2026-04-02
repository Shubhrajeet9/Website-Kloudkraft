import React, { useState } from "react";
import CtaSection from "../components/CTASection";
import StackedTestimonials from "../components/Testimonials";
// import TechnologySection from "../components/Technology";
import LabsKraftFeatures from "../components/LabsKraftFeatures";
import HeroSection from "./../components/HeroSection";
import LabsKraftScrollSection from "../components/Technology";
import NewCTA from "../components/NewCTA";

const Labskraft = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="py-20 bg-white">
      <HeroSection />
      <LabsKraftFeatures />
      <LabsKraftScrollSection />
      <StackedTestimonials />
      <NewCTA onOpen={() => setIsContactOpen(true)} />
      <CtaSection isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      {/* Add more sections here */}
    </div>
  );
};

export default Labskraft;
