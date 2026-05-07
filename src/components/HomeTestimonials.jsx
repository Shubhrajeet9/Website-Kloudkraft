import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Arrow icons
const IconArrowLeft = () => (
  <svg
    className="w-4 h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const IconArrowRight = () => (
  <svg
    className="w-4 h-4 sm:w-5 sm:h-5 lg:w-5 lg:h-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

// Homepage testimonials - combined from all products
const testimonials = [
  {
    id: 1,
    name: "Bhavana Sonawane",
    designation: "Site Reliability Engineer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    quote:
      "KloudKraft's program completely changed my career trajectory. The practical experience and hands-on learning made the journey engaging and truly valuable.",
  },
  {
    id: 2,
    name: "Akansha Bhatia",
    designation: "Founder & MD at Smart2Deploy",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    quote:
      "We sincerely appreciate the technical excellence of KloudKraft. Their timely support, attention to detail, and professional approach made a significant difference in our operations.",
  },
  {
    id: 3,
    name: "Jayesh Bhangale",
    designation: "Data Engineer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
    quote:
      "I transitioned into tech with KloudKraft's end-to-end transformation program. The personalized training and expert guidance helped me gain confidence and land my dream role.",
  },
  {
    id: 4,
    name: "Shruti Wadhwa",
    designation: "Data Science SME at NIIT",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face",
    quote:
      "The experience with KloudKraft was excellent. Their platform is robust, the support team is exceptional, and the overall quality of service is truly commendable.",
  },
  {
    id: 5,
    name: "Premal Walhe",
    designation: "Data Engineer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    quote:
      "The unlimited mock interviews and real-world scenarios gave me a genuine advantage. KloudKraft's approach to career preparation is unmatched in the industry.",
  },
  {
    id: 6,
    name: "Elyas",
    designation: "Program Manager at NIIT",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    quote:
      "KloudKraft's platform is incredibly fast and secure. The stability and performance helped us deliver seamless training sessions to hundreds of professionals.",
  },
];

const StackedTestimonials = ({
  testimonials: propTestimonials = testimonials,
  autoplay = true,
}) => {
  const [active, setActive] = useState(0);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % propTestimonials.length);
  }, [propTestimonials.length]);

  const handlePrev = useCallback(() => {
    setActive(
      (prev) => (prev - 1 + propTestimonials.length) % propTestimonials.length
    );
  }, [propTestimonials.length]);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay, handleNext]);

  const getCardTransform = (index) => {
    const diff = index - active;

    if (diff === 0) {
      // Front card
      return {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        zIndex: 30,
      };
    } else if (diff === 1 || diff === -(propTestimonials.length - 1)) {
      // Second card (right side of stack)
      return {
        x: window.innerWidth < 640 ? 10 : window.innerWidth < 1024 ? 15 : 20,
        y: window.innerWidth < 640 ? 10 : 20,
        rotate: -8,
        scale: 0.95,
        zIndex: 20,
      };
    } else if (diff === -1 || diff === propTestimonials.length - 1) {
      // Third card (left side of stack)
      return {
        x: window.innerWidth < 640 ? -10 : window.innerWidth < 1024 ? -15 : -20,
        y: window.innerWidth < 640 ? 10 : 20,
        rotate: 8,
        scale: 0.95,
        zIndex: 10,
      };
    } else {
      // Hidden cards
      return {
        x: 0,
        y: window.innerWidth < 640 ? 20 : 40,
        rotate: 0,
        scale: 0.9,
        zIndex: 0,
      };
    }
  };

  return (
    <div className="bg-[#f5f5f5] py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 dotted-grid opacity-[0.03] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        {/* Dual-Color Title with Responsive Size */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            <span className="text-black">SUCCESS</span>{" "}
            <span className="text-black">
              STORIES
            </span>
          </h2>
          {/* <p className="text-base sm:text-lg text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Hear from professionals who have transformed their careers with KloudKraft.
          </p> */}
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 sm:gap-12 lg:gap-24 items-center">
          {/* Stacked Images Section */}
          <div className="relative flex justify-center">
            <div className="relative w-[70vw] h-[70vw] max-w-[300px] max-h-[300px] sm:w-[50vw] sm:h-[50vw] sm:max-w-[380px] sm:max-h-[380px] lg:w-[450px] lg:h-[450px]">
              {propTestimonials.map((testimonial, index) => {
                const transform = getCardTransform(index);

                return (
                  <motion.div
                    key={testimonial.id}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      x: transform.x,
                      y: transform.y,
                      rotate: transform.rotate,
                      scale: transform.scale,
                      zIndex: transform.zIndex,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                  >
                    <div className={`w-full h-full bg-white rounded-[40px] shadow-2xl relative ${index === active ? 'p-[3px] overflow-hidden' : 'border border-gray-100 overflow-hidden'}`}>
                      {index === active && (
                        <motion.div
                          className="absolute inset-[-50%] z-0"
                          style={{
                            background: `conic-gradient(from 0deg, transparent 0 280deg, ${['#3b82f6', '#a855f7', '#22c55e'][index % 3]} 360deg)`
                          }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        />
                      )}
                      <div className={`w-full h-full relative z-10 overflow-hidden ${index === active ? 'rounded-[37px]' : 'rounded-[40px]'}`}>
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                          draggable={false}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent"></div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-col max-w-full sm:max-w-md lg:max-w-xl min-h-[400px]">
            {/* Testimonial Content */}
            <div className="lg:flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    {/* Name */}
                    <h3 className="text-4xl sm:text-5xl font-bold text-gray-900 font-geist tracking-tight">
                      {propTestimonials[active].name}
                    </h3>

                    {/* Designation */}
                    <p className="text-lg text-[#126DFB] font-bold uppercase tracking-wider font-sans">
                      {propTestimonials[active].designation}
                    </p>
                  </div>

                  {/* Quote */}
                  <div className="relative">
                    <span className="absolute -top-4 -left-6 text-8xl text-blue-500/10 font-serif leading-none select-none">“</span>
                    <p className="text-xl sm:text-2xl text-gray-500 font-medium leading-[1.6] italic relative z-10">
                      {propTestimonials[active].quote}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows - Always at bottom */}
            <div className="flex gap-4 mt-12 lg:mt-auto lg:pt-8 justify-center lg:justify-start">
              <button
                onClick={handlePrev}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-gray-100 hover:bg-blue-50 hover:text-[#126DFB] hover:border-blue-100 transition-all duration-300 shadow-sm hover:shadow-lg group"
                aria-label="Previous testimonial"
              >
                <div className="group-hover:-translate-x-1 transition-transform">
                  <IconArrowLeft />
                </div>
              </button>

              <button
                onClick={handleNext}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-gray-100 hover:bg-blue-50 hover:text-[#126DFB] hover:border-blue-100 transition-all duration-300 shadow-sm hover:shadow-lg group"
                aria-label="Next testimonial"
              >
                <div className="group-hover:translate-x-1 transition-transform">
                  <IconArrowRight />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StackedTestimonials;
