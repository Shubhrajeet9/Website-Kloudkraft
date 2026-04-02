import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
        
        <div className="container mx-auto px-4 sm:px-6 py-2 relative">
          <div className="flex items-center justify-between relative">
            {/* Logo + Brand Name - Improved Showcase */}
            <Link
              to="/"
              className="flex items-center gap-2 focus:outline-none p-1 group relative z-30"
              onClick={closeMobileMenu}
            >
              <div className="relative">
                <div className="relative w-8 h-8 bg-white rounded-full shadow-md ring-4 ring-white p-1 transition-all duration-300 group-hover:ring-white group-hover:shadow-2xl group-hover:scale-110">
                  <img
                    src={logo}
                    alt="KloudKraft Logo"
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </div>
              </div>
              <span
                className="text-lg sm:text-xl lg:text-xl xl:text-2xl font-semibold text-gray-900"
                style={{
                  fontFamily: fontLoaded ? "'Averia Serif Libre', serif" : "serif",
                  transition: "font-family 0.3s ease"
                }}
              >
                KloudKraft
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden md:flex items-center space-x-2 lg:space-x-4"
              role="navigation"
            >
              {/* Home Link */}
              <Link
                to="/"
                className={`px-4 py-2 text-sm lg:text-base transition-all duration-200 focus:outline-none relative group z-30 ${isActivePath("/")
                  ? "text-blue-600 font-medium"
                  : "text-gray-700 hover:text-blue-600"
                  }`}
              >
                Home
                {isActivePath("/") && (
                  <motion.div 
                    layoutId="navbar-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" 
                  />
                )}
              </Link>

              {/* Products Dropdown */}
              <div className="relative dropdown-container">
                <button
                  onClick={() => {
                    setProductDropdownOpen(!productDropdownOpen);
                    setExploreDropdownOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm lg:text-base transition-all duration-200 focus:outline-none relative z-30 ${isProductsActive()
                    ? "text-blue-600 font-medium"
                    : "text-gray-700 hover:text-blue-600"
                    }`}
                  aria-expanded={productDropdownOpen}
                  aria-haspopup="true"
                >
                  Products
                  <DropdownArrow isOpen={productDropdownOpen} />
                  {isProductsActive() && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"></div>
                  )}
                </button>
                <AnimatePresence>
                  {productDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -40, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute top-full left-0 mt-2 w-80 bg-white shadow-2xl rounded-2xl border border-gray-200 z-10 overflow-hidden origin-top"
                    >
                      <div className="p-6">
                        <div className="text-sm font-bold text-gray-800 mb-4 flex items-center tracking-tight">
                          <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                            <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                            </svg>
                          </div>
                          Our Products
                        </div>
                        <ul className="space-y-3" role="menu">
                          {productItems.map((item, index) => (
                            <li key={item.label} role="none">
                              <Link
                                to={item.path}
                                className={`group block p-4 rounded-xl border transition-all duration-200 focus:outline-none ${pathname === item.path
                                  ? "text-blue-600 border-blue-200 shadow-sm"
                                  : "text-gray-700 border-gray-100 hover:text-blue-600 hover:border-blue-200 hover:shadow-sm"
                                  }`}
                                onClick={() => setProductDropdownOpen(false)}
                                role="menuitem"
                              >
                                <div className="flex items-start space-x-3">
                                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200 ${index === 0 ? "bg-emerald-100" : index === 1 ? "bg-purple-100" : "bg-orange-100"}`}>
                                    {index === 0 && <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>}
                                    {index === 1 && <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" /></svg>}
                                    {index === 2 && <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg>}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="font-semibold text-base mb-1 tracking-tight">{item.label}</div>
                                    <div className="text-sm text-gray-500 leading-relaxed font-medium">
                                      {item.label === "Labskraft" && "Smart Sandbox and Cloudlabs automation"}
                                      {item.label === "Taxila" && "Modern educational platform for enhanced learning experiences"}
                                      {item.label === "Kruise360" && "Comprehensive business solution with integrated tools"}
                                    </div>
                                  </div>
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
                className={`px-4 py-2 text-sm lg:text-base transition-all duration-200 focus:outline-none relative z-30 ${isActivePath("/contact")
                  ? "text-blue-600 font-medium"
                  : "text-gray-700 hover:text-blue-600"
                  }`}
              >
                About Us
                {isActivePath("/contact") && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"></div>
                )}
              </Link>

              {/* Explore Dropdown */}
              <div className="relative dropdown-container">
                <button
                  onClick={() => {
                    setExploreDropdownOpen(!exploreDropdownOpen);
                    setProductDropdownOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-5 py-2 text-sm lg:text-base transition-all duration-300 focus:outline-none relative group border z-30 ${isExploreActive()
                    ? "text-white bg-blue-600 border-blue-600 font-semibold shadow-md"
                    : "text-gray-700 bg-transparent border-gray-200 hover:border-blue-600 hover:text-blue-600"
                    }`}
                  style={{ borderRadius: "10px" }}
                  aria-expanded={exploreDropdownOpen}
                  aria-haspopup="true"
                >
                  Explore
                  <DropdownArrow isOpen={exploreDropdownOpen} />
                </button>
                <AnimatePresence>
                  {exploreDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -40, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute top-full right-0 mt-2 w-[350px] bg-white shadow-2xl rounded-2xl border border-gray-200 z-10 overflow-hidden origin-top-right"
                    >
                      <div className="p-6 space-y-5">
                        <div className="text-sm font-bold text-gray-800 flex items-center tracking-tight">
                          <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
                            <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                          Explore CSR
                        </div>
                        <div className="space-y-3">
                          {exploreItems[0].subOptions?.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.path}
                              onClick={() => setExploreDropdownOpen(false)}
                              className={`group flex items-center p-4 rounded-xl border cursor-pointer transition-all duration-200 ${pathname === sub.path ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm" : "text-gray-700 border-gray-100 hover:border-blue-200 hover:shadow-md hover:scale-[1.02]"}`}
                            >
                              <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mr-3">
                                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                              </div>
                              <div className="min-w-0">
                                <div className="font-semibold text-base mb-0.5 tracking-tight">SIES GST</div>
                                <div className="text-sm text-gray-500 font-medium leading-tight">Educational excellence & social contribution</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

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