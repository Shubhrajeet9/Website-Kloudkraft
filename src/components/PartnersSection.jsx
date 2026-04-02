import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

// Import logos
import abbLogo from "../assets/abb.png";
import cognizantLogo from "../assets/cognizant.png";
import teksystemsLogo from "../assets/TEK.png";
import happiestMindsLogo from "../assets/happiest.png";
import nokiaLogo from "../assets/nokia.png";
import deloitteLogo from "../assets/Deloitte.png";
import manipalLogo from "../assets/manipal.png";
import niitLogo from "../assets/Nitt.png";
import mercedesLogo from "../assets/Mercedes.png";
import tvsLogo from "../assets/TVS.png";
import evernorthLogo from "../assets/evernorth.png";
import itcLogo from "../assets/ITC.png";
import adityaBirlaLogo from "../assets/adityabirla.png";
import natwestLogo from "../assets/natwest.png";
import lloydsLogo from "../assets/lloyds.png";
import relxLogo from "../assets/relx.png";

const PARTNER_CATEGORIES = [
  { name: "All" },
  { name: "Technology" },
  { name: "Consulting" },
  { name: "Education" },
  { name: "Automotive" },
  { name: "Healthcare" },
  { name: "Manufacturing" },
  { name: "Banking & Finance" },
];

const PARTNERS = {
  Technology: [
    { name: "ABB", logo: abbLogo },
    { name: "Cognizant", logo: cognizantLogo },
    { name: "TEKsystems", logo: teksystemsLogo },
    { name: "Happiest Minds", logo: happiestMindsLogo },
    { name: "Nokia", logo: nokiaLogo },
  ],
  Consulting: [{ name: "Deloitte", logo: deloitteLogo }],
  Education: [
    { name: "Manipal University", logo: manipalLogo },
    { name: "NIIT Technologies", logo: niitLogo },
  ],
  Automotive: [
    { name: "Mercedes-Benz", logo: mercedesLogo },
    { name: "TVS", logo: tvsLogo },
  ],
  Healthcare: [{ name: "Evernorth Health Services", logo: evernorthLogo }],
  Manufacturing: [
    { name: "ITC Limited", logo: itcLogo },
    { name: "Aditya Birla Hindalco", logo: adityaBirlaLogo },
  ],
  "Banking & Finance": [
    { name: "NatWest", logo: natwestLogo },
    { name: "Lloyds Technology Centre", logo: lloydsLogo },
    { name: "RELX", logo: relxLogo },
  ],
};

const getAllPartners = () => {
  const allPartners = [];
  Object.values(PARTNERS).forEach((categoryPartners) => {
    allPartners.push(...categoryPartners);
  });
  return allPartners;
};

const PartnersSection = () => {
  const [selectedCategory, setSelectedCategory] = useState(
    PARTNER_CATEGORIES[0]
  );
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const SlidingPartnerRow = ({ partners, direction = "left" }) => {
    const duplicatedPartners = [...partners, ...partners, ...partners, ...partners];

    return (
      <div className="overflow-hidden group/row cursor-pointer relative py-4">
        <style>
          {`
            @keyframes scroll-left {
              0% { transform: translate3d(0, 0, 0); }
              100% { transform: translate3d(-25%, 0, 0); }
            }
            @keyframes scroll-right {
              0% { transform: translate3d(-25%, 0, 0); }
              100% { transform: translate3d(0, 0, 0); }
            }
            .animate-scroll-left { 
              animation: scroll-left 40s linear infinite; 
              will-change: transform;
            }
            .animate-scroll-right { 
              animation: scroll-right 40s linear infinite; 
              will-change: transform;
            }
            .group\\/row:hover .animate-scroll-left,
            .group\\/row:hover .animate-scroll-right {
              animation-play-state: paused;
            }
          `}
        </style>
        <div
          className={`flex gap-12 items-center w-max ${direction === "left" ? "animate-scroll-left" : "animate-scroll-right"}`}
        >
          {duplicatedPartners.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex-shrink-0 w-32 sm:w-40 md:w-48 h-24 flex items-center justify-center transition-all duration-300"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-16 w-auto object-contain transition-all duration-300 opacity-90 hover:opacity-100 hover:scale-115"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  const getSelectedPartners = () =>
    selectedCategory.name === "All"
      ? getAllPartners()
      : PARTNERS[selectedCategory.name] || [];

  const partners = getSelectedPartners();
  const isAll = selectedCategory.name === "All";
  const { firstRow, secondRow } = (() => {
    const mid = Math.ceil(partners.length / 2);
    return { firstRow: partners.slice(0, mid), secondRow: partners.slice(mid) };
  })();

  return (
    <section
      ref={sectionRef}
      className="relative py-40 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
    >
      {/* Subtle animated background */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.05),transparent_60%)]"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="text-black">Trusted by </span>
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Empowering innovation with strategic collaborations worldwide.
          </p>
        </motion.div>

        {/* Category buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {PARTNER_CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.name}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all relative 
                ${selectedCategory.name === cat.name
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "bg-indigo-50/50 text-gray-700 hover:bg-gray-100 backdrop-blur-lg border border-gray-200"
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
            >
              {cat.name}
            </motion.button>
          ))}
        </div>

        {/* Partner display */}
        <div className="min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {isAll ? (
              <motion.div
                key="all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="space-y-4">
                  <SlidingPartnerRow partners={firstRow} direction="right" />
                  <SlidingPartnerRow partners={secondRow} direction="left" />
                </div>

                {/* Edge fading */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none" />
              </motion.div>
            ) : (
              <motion.div
                key="category"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-items-center"
              >
                {partners.map((p, idx) => (
                  <motion.div
                    key={p.name}
                    className="bg-indigo-50/50 border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg backdrop-blur-lg flex items-center justify-center transition-all"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="h-20 w-auto object-contain transition-all duration-300"
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer text */}
        {/* <motion.p
          className="mt-6 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {isAll
            ? `${partners.length} trusted partners worldwide`
            : `${partners.length
            } ${selectedCategory.name.toLowerCase()} partners`}
        </motion.p> */}
      </div>
    </section>
  );
};

export default PartnersSection;
