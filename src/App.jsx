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
import About from "./pages/About";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground overflow-hidden relative selection:bg-blue-100 selection:text-blue-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/taxila" element={<Taxila />} />
          <Route path="/products/labskraft" element={<Labskraft />} />
          <Route path="/products/kruise360" element={<Kruise360 />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<About />} />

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
