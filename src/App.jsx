import React from "react";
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
import SIES from "./pages/SIES";
import Kruise360 from "./pages/Kruise360";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
        {/* Background glow with Framer Motion animation */}
        <motion.div
          className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] opacity-70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute top-[-300px] left-[-300px] hero-glow"></div>
          <div className="absolute bottom-[-400px] right-[-200px] hero-glow"></div>
        </motion.div>

        {/* Navigation and Content */}
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/taxila" element={<Taxila />} />
          <Route path="/products/labskraft" element={<Labskraft />} />
          <Route path="/products/kruise360" element={<Kruise360 />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Fixed the case sensitivity issue */}
          <Route path="/explore/csr/sies" element={<SIES />} />
        </Routes>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
