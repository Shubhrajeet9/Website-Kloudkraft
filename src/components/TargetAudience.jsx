import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import studentImg from "@/assets/audience-students.png";
import enterpriseImg from "@/assets/audience-enterprise.png";
import professionalImg from "@/assets/audience-professionals.png";

const MaxWidthWrapper = ({ className, children }) => (
    <div className={`mx-auto max-w-screen-xl w-full px-4 md:px-12 lg:px-20 ${className || ""}`}>
        {children}
    </div>
);

const audienceData = [
    {
        title: "Students",
        image: studentImg,
        link: "/kruise-360",
        description: "Start your cloud career with Kruise 360's comprehensive learning track.",
        points: [
            "Structured learning paths",
            "Hands-on lab access",
            "Industry-recognized certifications",
            "Mentor-guided sessions",
        ],
    },
    {
        title: "Enterprises",
        image: enterpriseImg,
        link: "/corporate-training",
        description: "Upskill your workforce with customized training and cloud environments.",
        points: [
            "Customized training programs",
            "Dedicated cloud environments",
            "Real-time analytics & reporting",
            "Priority support & onboarding",
            "Team progress tracking",
        ],
    },
    {
        title: "Professionals",
        image: professionalImg,
        link: "/kruise-360",
        description: "Advance your skills and certify with hands-on technical labs.",
        points: [
            "Advanced cloud specializations",
            "Real-world project scenarios",
            "Certification exam preparation",
            "Flexible self-paced learning",
        ],
    },
];

const FlipCard = ({ data, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
    >
        <Link to={data.link} className="block h-[420px] perspective-[1000px]">
            <div className="flip-card-inner relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front */}
                <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden shadow-lg">
                    <img
                        src={data.image}
                        alt={data.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-2xl font-bold text-white">{data.title}</h3>
                        <p className="text-white/70 text-sm mt-1">Hover to learn more →</p>
                    </div>
                </div>
                {/* Back */}
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-200 p-6 flex flex-col">
                    <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">{data.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">{data.description}</p>
                    <ul className="space-y-2.5 flex-1">
                        {data.points.map((point, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#2563eb] shrink-0" />
                                {point}
                            </li>
                        ))}
                    </ul>
                    {/* <div className="mt-4 text-[#2563eb] font-semibold text-sm">
                        Explore →
                    </div> */}
                </div>
            </div>
        </Link>
    </motion.div>
);

const TargetAudience = () => {
    return (
        <section className="py-16 bg-white">
            <MaxWidthWrapper>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mt-4 leading-tight">
                        Who is this for?
                    </h2>
                    <p className="mt-4 text-lg text-gray-500 max-w-lg mx-auto">
                        Tailored paths for every stage of the journey.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {audienceData.map((data, index) => (
                        <div key={data.title} className="group">
                            <FlipCard data={data} delay={0.1 + index * 0.1} />
                        </div>
                    ))}
                </div>
            </MaxWidthWrapper>

            <style>{`
                .group:hover .flip-card-inner {
                    transform: rotateY(180deg);
                }
                .perspective-\\[1000px\\] {
                    perspective: 1000px;
                }
                .\\[transform-style\\:preserve-3d\\] {
                    transform-style: preserve-3d;
                }
                .\\[backface-visibility\\:hidden\\] {
                    backface-visibility: hidden;
                }
                .\\[transform\\:rotateY\\(180deg\\)\\] {
                    transform: rotateY(180deg);
                }
            `}</style>
        </section>
    );
};

export default TargetAudience;
