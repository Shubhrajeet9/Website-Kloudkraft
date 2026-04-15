import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/kloudkraft-logo.png";
import logo from "../assets/kloudkraft-logo.png";

// Menu button for mobile
const MenuButton = ({ isOpen, onClick }) => (
  <button
    className="md:hidden p-2 rounded-md hover:bg-gray-100 focus:outline-none transition-colors duration-200"
    onClick={onClick}
    aria-label={isOpen ? "Close menu" : "Open menu"}
    aria-expanded={isOpen}
  >
    <svg
      className="w-6 h-6 text-gray-700"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
      />
    </svg>
  </button>
);

// Dropdown arrow component
const DropdownArrow = ({ isOpen }) => (
  <svg
    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
      }`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

// Navbar component
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const [exploreDropdownOpen, setExploreDropdownOpen] = useState(false);
  const [exploreHovered, setExploreHovered] = useState(false);
  const [fontLoaded, setFontLoaded] = useState(false);
  const { pathname } = useLocation();

  // Load Averia Serif Libre from Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:wght@400;700&display=swap";
    link.rel = "stylesheet";
    link.onload = () => setFontLoaded(true);
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Define navigation items
  const productItems = [
    { label: "Labskraft", path: "/products/labskraft" },
    { label: "Taxila", path: "/products/taxila" },
    { label: "Kruise360", path: "/products/kruise360" },
  ];

  const exploreItems = [
    {
      name: "CSR",
      subOptions: [{ label: "SIES GST", path: "/explore/csr/sies" }],
    },
  ];

  // Helper function to check if current path matches
  const isActivePath = (path) => pathname === path;

  // Helper function to check if any product is active
  const isProductsActive = () => {
    return productItems.some((item) => pathname === item.path);
  };

  // Helper function to check if any explore item is active
  const isExploreActive = () => {
    return exploreItems.some((item) =>
      item.subOptions?.some((sub) => pathname === sub.path)
    );
  };

  // Toggle mobile menu
  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  // Close mobile menu
  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  // Close all dropdowns
  const closeAllDropdowns = useCallback(() => {
    setProductDropdownOpen(false);
    setExploreDropdownOpen(false);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Close mobile menu and dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    closeAllDropdowns();
  }, [pathname, closeAllDropdowns]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        closeAllDropdowns();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [closeAllDropdowns]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown-container")) {
        closeAllDropdowns();
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [closeAllDropdowns]);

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
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Navbar Background Layer - Seperate to allow dropdowns behind it */}
        <div className="absolute inset-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 z-20" />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[70px] flex items-center relative">
          {/* logo / brand */}
          <div className="flex-1 flex justify-start">
            <Link
              to="/"
              className="flex items-center gap-2.5 focus:outline-none py-1 group relative z-30"
              onClick={closeMobileMenu}
            >
              <img
                src={logo}
                alt="KloudKraft Logo"
                className="w-8 h-8 object-contain"
              />
              <span
                className="text-xl font-semibold text-gray-900"
                style={{
                  fontFamily: fontLoaded ? "'Averia Serif Libre', serif" : "serif",
                }}
              >
                KloudKraft
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Centered */}
          <nav
            className="hidden md:flex items-center justify-center space-x-2 lg:space-x-4 flex-grow"
            role="navigation"
          >
            {/* Home Link */}
            <Link
              to="/"
              className={`px-4 py-2 text-sm lg:text-[15px] transition-all duration-200 focus:outline-none relative group z-30 ${isActivePath("/")
                ? "text-blue-600 font-medium"
                : "text-[rgba(87,87,87,0.8)] hover:text-blue-600"
                }`}
              style={{ fontFamily: "'Geist', sans-serif", fontWeight: 500 }}
            >
              Home
            </Link>

            {/* Products Dropdown */}
            <div className="relative dropdown-container">
              <button
                onClick={() => {
                  setProductDropdownOpen(!productDropdownOpen);
                  setExploreDropdownOpen(false);
                }}
                className={`flex items-center gap-1.5 px-4 py-2 text-sm lg:text-[15px] transition-all duration-200 focus:outline-none relative z-30 ${isProductsActive()
                  ? "text-blue-600 font-medium"
                  : "text-[rgba(87,87,87,0.8)] hover:text-blue-600"
                  }`}
                style={{ fontFamily: "'Geist', sans-serif", fontWeight: 500 }}
                aria-expanded={productDropdownOpen}
                aria-haspopup="true"
              >
                Products
                <DropdownArrow isOpen={productDropdownOpen} />
              </button>
              <AnimatePresence>
                {productDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 bg-white shadow-2xl rounded-2xl border border-gray-100 z-10 overflow-hidden origin-top"
                  >
                    <div className="p-4">
                      <ul className="space-y-1" role="menu">
                        {productItems.map((item, index) => (
                          <li key={item.label} role="none">
                            <Link
                              to={item.path}
                              className={`group block p-3 rounded-xl transition-all duration-200 focus:outline-none ${pathname === item.path
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                }`}
                              onClick={() => setProductDropdownOpen(false)}
                              role="menuitem"
                            >
                              <div className="font-semibold text-[15px] tracking-tight">{item.label}</div>
                              <div className="text-[13px] text-gray-500 leading-snug font-medium">
                                {item.label === "Labskraft" && "Cloudlabs automation"}
                                {item.label === "Taxila" && "Modern LMS platform"}
                                {item.label === "Kruise360" && "Business solutions"}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* About Us Link */}
            <Link
              to="/contact"
              className={`px-4 py-2 text-sm lg:text-[15px] transition-all duration-200 focus:outline-none relative z-30 ${isActivePath("/contact")
                ? "text-blue-600 font-medium"
                : "text-[rgba(87,87,87,0.8)] hover:text-blue-600"
                }`}
              style={{ fontFamily: "'Geist', sans-serif", fontWeight: 500 }}
            >
              About Us
            </Link>
          </nav>

          {/* CTA / Sidebar Toggle */}
          <div className="flex-1 flex justify-end items-center gap-4">
            {/* Explore Button as Right-Aligned CTA */}
            <div className="hidden md:block relative dropdown-container" onMouseEnter={() => setExploreHovered(true)} onMouseLeave={() => setExploreHovered(false)}>
              <button
                onClick={() => {
                  setExploreDropdownOpen(!exploreDropdownOpen);
                  setProductDropdownOpen(false);
                }}
                className={`flex items-center gap-1.5 px-6 py-2.5 text-[15px] font-medium transition-all duration-300 focus:outline-none relative z-30 ${isExploreActive()
                  ? "text-white bg-[#126DFB] shadow-md"
                  : "text-white bg-[#126DFB] hover:bg-[#0765E8] shadow-sm hover:shadow-md"
                  }`}
                style={{ borderRadius: "8px", fontFamily: "'Inter', sans-serif", height: "44px", overflow: "hidden" }}
                aria-expanded={exploreDropdownOpen}
                aria-haspopup="true"
              >
                <div className="relative overflow-hidden h-full flex flex-col justify-center items-center">
                  <span
                    className="transition-transform duration-500 ease-[0.16,1,0.3,1]"
                    style={{
                      transform: exploreHovered ? "translateY(-150%)" : "translateY(0%)",
                      display: "block",
                      whiteSpace: "nowrap"
                    }}
                  >
                    Explore
                  </span>
                  <span
                    className="absolute top-[150%] transition-transform duration-500 ease-[0.16,1,0.3,1]"
                    style={{
                      transform: exploreHovered ? "translateY(-150%)" : "translateY(0%)",
                      display: "block",
                      whiteSpace: "nowrap"
                    }}
                  >
                    Explore
                  </span>
                </div>
                <DropdownArrow isOpen={exploreDropdownOpen} />
              </button>
              <AnimatePresence>
                {exploreDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full right-0 mt-3 w-64 bg-white shadow-2xl rounded-2xl border border-gray-100 z-10 overflow-hidden origin-top-right"
                  >
                    <div className="p-3">
                      {exploreItems[0].subOptions?.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.path}
                          onClick={() => setExploreDropdownOpen(false)}
                          className={`flex items-center p-3 rounded-xl transition-all duration-200 ${pathname === sub.path ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"}`}
                        >
                          <div className="font-semibold text-[15px]">SIES GST</div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Toggle Button */}
            <div className="md:hidden z-30">
              <MenuButton isOpen={mobileMenuOpen} onClick={toggleMobileMenu} />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Right-Aligned Sidebar Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] md:hidden"
              onClick={closeMobileMenu}
              aria-hidden="true"
            />

            {/* Right-Aligned Sidebar */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 bg-white z-[70] md:hidden shadow-2xl flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50 font-bold">
                <span>Menu</span>
                <button
                  type="button"
                  className="p-2 rounded-lg hover:bg-gray-200 focus:outline-none transition-colors"
                  onClick={closeMobileMenu}
                >
                  <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Sidebar Navigation */}
              <nav className="flex-1 overflow-y-auto px-4 py-6">
                <div className="space-y-3">
                  <Link
                    to="/"
                    className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${isActivePath("/") ? "text-blue-600 bg-blue-50 border border-blue-200" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                    onClick={closeMobileMenu}
                  >
                    Home
                  </Link>

                  <div className="pt-4 pb-2 px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Products</div>
                  {productItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.path}
                      className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${isActivePath(item.path) ? "text-blue-600 bg-blue-50 border border-blue-200" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  ))}

                  <div className="pt-4 pb-2 px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">More</div>
                  <Link
                    to="/contact"
                    className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${isActivePath("/contact") ? "text-blue-600 bg-blue-50 border border-blue-200" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                    onClick={closeMobileMenu}
                  >
                    About Us
                  </Link>
                  <Link
                    to="/explore/csr/sies"
                    className={`flex items-center px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${isActivePath("/explore/csr/sies") ? "text-blue-600 bg-blue-50 border border-blue-200" : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"}`}
                    onClick={closeMobileMenu}
                  >
                    SIES GST
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;