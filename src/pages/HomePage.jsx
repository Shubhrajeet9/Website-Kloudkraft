import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import PartnersSection from "../components/PartnersSection";
import FlagshipPrograms from "../components/FlagshipPrograms";
import TargetAudience from "../components/TargetAudience";
// import WhyKloudKraft from "../components/WhyKloudKraft";
// import HowItWorks from "../components/HowItWorks";
// import FeatureSection from "../components/FeatureSection";
import ProductSection from "../components/ProductSection";
import HomeTestimonials from "../components/HomeTestimonials";
import CTASection from "../components/CTASection";
import NewCTA from "../components/NewCTA";
// import AnimatedCards from "../components/animatedcards";
// import FAQSection from "../components/FAQSection";

const HomePage = () => {
  const location = useLocation();
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    // Disable browser restoring scroll position
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    } else {
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      }, 0);
    }
  }, [location]);

  return (
    <>
      <div id="hero-section">
        <Hero onOpen={() => setIsContactOpen(true)} />
      </div>
      <PartnersSection />
      <FlagshipPrograms />
      <TargetAudience />
      {/* <WhyKloudKraft />
            <HowItWorks />
            <FeatureSection /> */}
      {/* <AnimatedCards /> */}
      {/* Client Testimonials Section */}
      <HomeTestimonials />
      <NewCTA onOpen={() => setIsContactOpen(true)} />
      {/* <FAQSection /> */}
      <CTASection
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
};

export default HomePage;
