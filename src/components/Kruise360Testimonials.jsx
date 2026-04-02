import React, { useState, useCallback } from "react";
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

const testimonials = [
    {
        id: 1,
        name: "Bhavana Sonawane",
        designation: "Site Reliability Engineer",
        image:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
        quote:
            "KloudKraft's program completely changed my career trajectory. The practical experience made the learning engaging and valuable.",
    },
    {
        id: 2,
        name: "Reshma Bendale",
        designation: "Cloud Associate",
        image:
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
        quote:
            "The support I received was outstanding. The express support made my learning journey smooth and stress-free.",
    },
    {
        id: 3,
        name: "Jayesh Bhangale",
        designation: "Data Engineer",
        image:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
        quote:
            "I joined KloudKraft's end-to-end transformation program with a goal to transition into a tech role. The personalized training helped me gain confidence.",
    },
    {
        id: 4,
        name: "Premal Walhe",
        designation: "Data Engineer",
        image:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        quote:
            "The unlimited mock interviews were incredibly helpful. The real-world scenarios gave me a genuine advantage.",
    },
];

const Kruise360Testimonials = ({
    testimonials: propTestimonials = testimonials,
    autoplay = false,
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
        <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-7xl mx-auto">
                {/* Dual-Color Title with Responsive Size */}
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">
                    <span className="text-black">SUCCESS</span>{" "}
                    <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                        STORIES
                    </span>
                </h2>
                <div className="flex flex-col lg:flex-row gap-6 sm:gap-12 lg:gap-24 items-center">
                    {/* Stacked Images Section */}
                    <div className="relative flex justify-center">
                        <div className="relative w-[70vw] h-[70vw] max-w-[300px] max-h-[300px] sm:w-[60vw] sm:h-[60vw] sm:max-w-[400px] sm:max-h-[400px] lg:w-96 lg:h-96">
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
                                        <div className="w-full h-full bg-white rounded-3xl shadow-xl overflow-hidden">
                                            <img
                                                src={testimonial.image}
                                                alt={testimonial.name}
                                                className="w-full h-full object-cover"
                                                draggable={false}
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="flex flex-col max-w-full sm:max-w-md lg:max-w-lg min-h-[380px] sm:min-h-[350px] lg:min-h-[380px]">
                        {/* Testimonial Content */}
                        <div className="lg:flex-1">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={active}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-4 sm:space-y-5"
                                >
                                    {/* Name */}
                                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                        {propTestimonials[active].name}
                                    </h3>

                                    {/* Designation */}
                                    <p className="text-base sm:text-lg text-gray-500 font-medium">
                                        {propTestimonials[active].designation}
                                    </p>

                                    {/* Quote */}
                                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                        {propTestimonials[active].quote}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Navigation Arrows - Always at bottom */}
                        <div className="flex gap-4 mt-8 lg:mt-auto lg:pt-4 justify-center lg:justify-start">
                            <button
                                onClick={handlePrev}
                                className="flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200 shadow-sm"
                                aria-label="Previous testimonial"
                            >
                                <IconArrowLeft />
                            </button>

                            <button
                                onClick={handleNext}
                                className="flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200 shadow-sm"
                                aria-label="Next testimonial"
                            >
                                <IconArrowRight />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Kruise360Testimonials;
