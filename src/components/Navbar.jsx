import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/Kloudkraft-logo.png";

// Menu button for mobile
const MenuButton = ({ isOpen, onClick }) => (
  <button
    className="md:hidden p-2 rounded-full hover:bg-gray-100/50 focus:outline-none transition-all duration-300"
    onClick={onClick}
    aria-label={isOpen ? "Close menu" : "Open menu"}
    aria-expanded={isOpen}
  >
    <div className="w-5 h-5 flex flex-col justify-center items-center relative">
      <span className={`w-5 h-[1.5px] bg-gray-900 rounded-full transition-all duration-300 absolute ${isOpen ? "rotate-45" : "-translate-y-1.5"}`} />
      <span className={`w-5 h-[1.5px] bg-gray-900 rounded-full transition-all duration-300 absolute ${isOpen ? "opacity-0" : "opacity-100"}`} />
      <span className={`w-5 h-[1.5px] bg-gray-900 rounded-full transition-all duration-300 absolute ${isOpen ? "-rotate-45" : "translate-y-1.5"}`} />
    </div>
  </button>
);

// Animated Demo Button for Navbar
const NavbarDemoButton = ({ onOpen }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="hidden md:flex items-center justify-center px-5 py-2 text-[14px] font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-md hover:shadow-lg shadow-blue-600/20 transition-all duration-300 relative overflow-hidden"
      style={{ fontFamily: "'Geist', sans-serif", height: "36px" }}
    >
      <div className="relative overflow-hidden h-full w-full flex flex-col justify-center items-center">
        <span
          className="block whitespace-nowrap"
          style={{
            transform: hovered ? "translateY(-150%)" : "translateY(0%)",
            transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          Free Consultation →
        </span>
        <span
          className="absolute block whitespace-nowrap"
          style={{
            top: "150%",
            transform: hovered ? "translateY(-150%)" : "translateY(0%)",
            transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          Book a Call →
        </span>
      </div>
    </button>
  );
};

const Navbar = ({ onOpen }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const { pathname } = useLocation();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "KXP", path: "/products/kxp" },
    { label: "Kruise 360", path: "/products/kruise360" },
    { label: "Explore CSR", path: "/explore/csr" },
    { label: "About Us", path: "/contact" },
  ];

  // Helper function to check if current path matches
  const isActivePath = (path) => pathname === path;

  // Toggle mobile menu
  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  // Close mobile menu
  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className="fixed top-0 inset-x-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/20 shadow-[0_1px_12px_rgba(0,0,0,0.04)]"
      >
        <div
          className="flex items-center justify-between w-full max-w-[1200px] mx-auto py-3 px-4 sm:px-6"
        >
          {/* Logo Section */}
          <Link
            to="/"
            className="flex items-center gap-2 focus:outline-none pl-2 group relative z-30"
          >
            <div className="relative w-9 h-9 flex items-center justify-center bg-white border border-gray-100 shadow-sm rounded-xl overflow-hidden group-hover:shadow-md transition-all duration-300">
              <img
                src={logo}
                alt="KloudKraft Logo"
                className="w-5 h-5 object-contain transition-transform duration-500 group-hover:scale-110 relative z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <span
              className="text-lg font-bold tracking-tight text-gray-900 hidden sm:block"
              style={{ fontFamily: "'Geist', sans-serif" }}
            >
              Kloud<span className="text">Kraft</span>
            </span>
          </Link>

          {/* Desktop Navigation - Modern Floating Pill Style */}
          <nav
            className={`hidden md:flex items-center justify-center relative gap-1`}
            role="navigation"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {navLinks.map((link, index) => {
              const isActive = isActivePath(link.path);
              const isHovered = hoveredIndex === index;

              return (
                <Link
                  key={link.label}
                  to={link.path}
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`relative px-4 py-2 text-[14px] font-medium transition-colors duration-300 rounded-full z-10 ${isActive
                    ? "text-blue-600"
                    : isHovered
                      ? "text-gray-900"
                      : "text-gray-600"
                    }`}
                  style={{ fontFamily: "'Geist', sans-serif" }}
                >
                  {link.label}

                  {/* Active Indicator Background */}
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-blue-50/80 rounded-full -z-10 border border-blue-100/50"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}

                  {/* Hover Indicator Background */}
                  {isHovered && !isActive && (
                    <motion.div
                      layoutId="hover-pill"
                      className="absolute inset-0 bg-gray-100/50 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-2 pr-1">
            <NavbarDemoButton onOpen={onOpen} />

            {/* Mobile Toggle */}
            <MenuButton isOpen={mobileMenuOpen} onClick={toggleMobileMenu} />
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] md:hidden"
              onClick={closeMobileMenu}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[300px] bg-white/90 backdrop-blur-2xl border-l border-white/20 z-[70] md:hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                  <span className="text-xl font-bold" style={{ fontFamily: "'Geist', sans-serif" }}>Menu</span>
                  <button
                    onClick={closeMobileMenu}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors bg-white shadow-sm"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-2 flex-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.path}
                      onClick={closeMobileMenu}
                      className={`px-5 py-4 rounded-2xl text-lg font-medium transition-all duration-300 ${isActivePath(link.path)
                        ? "bg-blue-50 text-blue-600 shadow-inner"
                        : "text-gray-700 hover:bg-white hover:shadow-sm"
                        }`}
                      style={{ fontFamily: "'Geist', sans-serif" }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                {/* Footer CTA */}
                <div className="mt-auto pt-6 border-t border-gray-200/50">
                  <button
                    onClick={() => {
                      closeMobileMenu();
                      onOpen();
                    }}
                    className="w-full flex items-center justify-center px-6 py-4 text-lg font-bold text-white bg-gray-900 hover:bg-blue-600 rounded-2xl shadow-xl shadow-gray-900/20 transition-colors"
                  >
                    Book Demo
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
