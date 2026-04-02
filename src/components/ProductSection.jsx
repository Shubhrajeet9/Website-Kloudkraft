import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ProductSection = () => {
  const [smartSandboxImage, setSmartSandboxImage] = useState("");
  const [controlImage, setControlImage] = useState("");

  useEffect(() => {
    // Fetch random images from Unsplash API
    const fetchRandomImage = async (setImage) => {
      try {
        const response = await fetch(
          "https://source.unsplash.com/300x200/?tech"
        );
        setImage(response.url);
      } catch (error) {
        console.error("Error fetching image:", error);
        // Fallback to placeholder if API fails
        setImage("https://via.placeholder.com/300x200");
      }
    };

    fetchRandomImage(setSmartSandboxImage);
    fetchRandomImage(setControlImage);
  }, []);

  const textVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const imageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            <span className="text-black">Built for </span>
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Modern Teams
            </span>
          </h2>
        </div>
        <div className="space-y-12">
          {/* Smart Sandbox Platform */}
          <motion.div
            className="flex flex-col md:flex-row items-center gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.img
              src={smartSandboxImage}
              alt="Smart Sandbox"
              className="rounded-xl w-full md:w-1/2 transform hover:scale-105 transition-transform duration-300"
              variants={imageVariants}
            />
            <motion.div className="w-full md:w-1/2" variants={textVariants}>
              <p className="text-purple-700 text-left text-xl font-semibold mb-4 border-b-2 border-purple-200 pb-2">
                Smart Sandbox Platform
              </p>
              <p className="text-gray-800 text-left leading-relaxed">
                Labskraft is a state-of-the-art cloud-based sandbox platform
                designed for seamless training and development. With easy
                web-based access, Labskraft offers customizable sandboxes
                tailored for various environments, including development,
                testing, and production. The platform provides scalable
                resources, integrated with Learning Management Systems (LMS) and
                monitors assessments in real-time, ensuring an efficient and
                comprehensive learning experience for users.
              </p>
            </motion.div>
          </motion.div>
          {/* Control Seamless Learning */}
          <motion.div
            className="flex flex-col md:flex-row-reverse items-center gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.img
              src={controlImage}
              alt="Control Seamless Learning"
              className="rounded-xl w-full md:w-1/2 transform hover:scale-105 transition-transform duration-300"
              variants={imageVariants}
            />
            <motion.div className="w-full md:w-1/2" variants={textVariants}>
              <p className="text-yellow-700 text-left text-xl font-semibold mb-4 border-b-2 border-yellow-200 pb-2">
                Control Seamless Learning
              </p>
              <p className="text-gray-800 text-left leading-relaxed">
                Labskraft offers unparalleled convenience with complete control
                from a single window, streamlining the entire training and
                development process. It ensures a user-friendly experience,
                making it easy for administrators and learners alike to navigate
                and manage their environments. With no need for additional
                extensions or complex installations, Labskraft enables immediate
                access to powerful, customizable sandboxes directly from your
                browser—so you can focus on what truly matters: learning and
                innovation.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
