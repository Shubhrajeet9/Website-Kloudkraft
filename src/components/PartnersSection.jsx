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
      className="relative py-32 lg:py-48 bg-[#f5f5f5] overflow-hidden"
    >
      {/* Subtle background texture */}
      <div className="absolute inset-0 dotted-grid opacity-[0.03] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 tracking-tight font-geist text-gray-900">
            Trusted by Industry Leaders
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Empowering innovation with strategic collaborations worldwide.
          </p>
        </motion.div>

        {/* Category buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {PARTNER_CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.name}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-2xl text-sm font-semibold transition-all relative border
                ${selectedCategory.name === cat.name
                  ? "bg-[#126DFB] text-white border-[#126DFB] shadow-xl shadow-blue-500/20"
                  : "bg-white text-gray-600 hover:bg-gray-50 border-gray-100 shadow-sm"
                }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="font-geist">{cat.name}</span>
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
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#f5f5f5] to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#f5f5f5] to-transparent pointer-events-none" />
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
                    className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm hover:shadow-xl transition-all duration-500 flex items-center justify-center relative overflow-hidden group/card"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="absolute inset-0 dotted-grid opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="h-20 w-auto object-contain transition-all duration-300 relative z-10 grayscale hover:grayscale-0"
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
