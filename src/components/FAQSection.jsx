import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "What programs does KloudKraft offer?",
        answer:
            "We offer comprehensive training programs in Cloud Computing, DevOps, and specialized workshops. Our flagship products include Labskraft for hands-on labs, Taxila for learning management, and Kruise360 for career acceleration.",
    },
    {
        question: "Are the certifications industry-recognized?",
        answer:
            "Yes, our certifications are designed to meet industry standards. We prepare you for globally recognized certifications from major cloud providers like AWS, Azure, and Google Cloud, in addition to our own completion certificates.",
    },
    {
        question: "How does the hands-on lab access work?",
        answer:
            "Through our Labskraft platform, you get instant access to real-world cloud environments directly in your browser. No complex local setups are required—just log in and start building.",
    },
    {
        question: "Do you offer placement assistance?",
        answer:
            "Absolutely. Our Kruise360 program is specifically designed for career acceleration, offering resume building, mock interviews, and direct connections with our hiring partners to help you land your dream job.",
    },
    {
        question: "Can I access the course material after completion?",
        answer:
            "Yes, you retain lifetime access to all course materials, including recorded sessions, documentation, and community forums, so you can revisit concepts whenever you need.",
    },
];

const FAQItem = ({ question, answer, isOpen, onClick, index }) => {
    return (
        <motion.div
            layout
            onClick={onClick}
            className={`group cursor-pointer overflow-hidden mb-4 last:mb-0 transition-all duration-500 ease-[cubic-bezier(0.2,0.0,0,1)] ${isOpen
                ? "bg-blue-50 rounded-[2rem] shadow-sm" // Active: Surface Container High / Primary Container
                : "bg-white hover:bg-gray-50 rounded-xl border border-gray-100" // Inactive: Surface
                }`}
        >
            <motion.div
                layout
                className="p-6 md:p-8 flex items-start justify-between gap-6"
            >
                <div className="flex-1">
                    <motion.h3
                        layout="position"
                        className={`text-lg md:text-xl font-medium leading-snug transition-colors duration-300 ${isOpen ? "text-blue-900" : "text-gray-800"
                            }`}
                    >
                        {question}
                    </motion.h3>

                    <AnimatePresence mode="wait">
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                            >
                                <p className="text-blue-800/80 leading-relaxed text-base md:text-lg">
                                    {answer}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Expressive Icon Button */}
                <motion.div
                    layout
                    className={`relative flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full transition-colors duration-500 ${isOpen ? "bg-blue-600 text-foreground rotate-180" : "bg-gray-100 text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600"
                        }`}
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq-section" className="py-24 bg-white relative overflow-hidden">
            {/* Material 3 Style Background Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-50/60 rounded-full blur-[100px] opacity-60 mix-blend-multiply" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-purple-50/60 rounded-full blur-[100px] opacity-60 mix-blend-multiply" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
                    {/* Header Section */}
                    <div className="lg:col-span-5 w-full lg:sticky lg:top-32">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            {/* Material 3 Label */}
                            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 border border-blue-200">
                                Support & Details
                            </div>

                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
                                <span className="text-black">Frequently Asked </span>
                                <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                                    Questions
                                </span>
                            </h2>

                            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-md">
                                Find answers to common questions about our cloud training programs, certifications, and career support.
                            </p>

                            {/* Material 3 Filled Tonal Button */}
                            <a
                                href="/contact"
                                className="inline-flex items-center justify-center h-14 px-8 rounded-[1.25rem] bg-gray-900 text-white text-lg font-medium hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-blue-500/25 hover:-translate-y-1"
                            >
                                Contact Support
                                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        </motion.div>
                    </div>

                    {/* FAQ List */}
                    <div className="lg:col-span-7 w-full">
                        <motion.div
                            layout
                            className="space-y-2"
                        >
                            {faqs.map((faq, index) => (
                                <FAQItem
                                    key={index}
                                    index={index}
                                    question={faq.question}
                                    answer={faq.answer}
                                    isOpen={openIndex === index}
                                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
