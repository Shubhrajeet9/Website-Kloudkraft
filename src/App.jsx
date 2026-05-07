import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css"; // Import Tailwind and custom styles
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { motion } from "framer-motion";

// Pages
import Home from "./pages/HomePage";
import Taxila from "@/pages/Taxila";
import Labskraft from "@/pages/Labskraft";
import ContactPage from "@/pages/ContactUs";
import CSR from "./pages/CSR";
import Kruise360 from "./pages/Kruise360";
import About from "./pages/About";

import CTASection from "@/components/CTASection";
import LegalModal from "./components/LegalModal";
import { privacyContent, termsContent } from "./components/LegalContent";

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  const openPrivacy = (e) => {
    if (e) e.preventDefault();
    setActiveModal('privacy');
  };

  const openTerms = (e) => {
    if (e) e.preventDefault();
    setActiveModal('terms');
  };

  const closeModal = () => setActiveModal(null);

  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground overflow-hidden relative selection:bg-blue-100 selection:text-blue-900">
        <Navbar onOpen={() => setIsContactOpen(true)} />
        <Routes>
          <Route path="/" element={<Home onOpen={() => setIsContactOpen(true)} />} />
          <Route path="/products/taxila" element={<Taxila />} />
          <Route path="/products/labskraft" element={<Labskraft />} />
          <Route path="/products/kruise360" element={<Kruise360 />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<About />} />

          {/* Fixed the case sensitivity issue */}
          <Route path="/explore/csr" element={<CSR onOpen={() => setIsContactOpen(true)} />} />
        </Routes>
        <Footer onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />
        <Toaster />
        <CTASection
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          onOpenPrivacy={openPrivacy}
        />

        {/* Legal Modals */}
        <LegalModal
          isOpen={activeModal === 'privacy'}
          onClose={closeModal}
          title="Privacy Policy"
        >
          {privacyContent}
        </LegalModal>

        <LegalModal
          isOpen={activeModal === 'terms'}
          onClose={closeModal}
          title="Terms & Conditions"
        >
          {termsContent}
        </LegalModal>
      </div>
    </Router>
  );
}

export default App;
