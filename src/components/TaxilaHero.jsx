// HeroSection.jsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// Placeholder images (replace with actual asset imports or URLs)
import img1 from "../assets/taxila1.png";
import img2 from "../assets/taxila2.png";
import img3 from "../assets/taxila3.png";
import img4 from "../assets/taxila4.png";
import img5 from "../assets/taxila5.png";
import img6 from "../assets/taxila6.png";
import img7 from "../assets/taxila7.png";
import img8 from "../assets/taxila8.png";
import img9 from "../assets/taxila9.png";

const products = [
  { title: "", href: "", thumbnail: img1 },
  { title: "", href: "", thumbnail: img2 },
  { title: "", href: "", thumbnail: img3 },
  { title: "", href: "", thumbnail: img4 },
  { title: "", href: "", thumbnail: img5 },
  { title: "", href: "", thumbnail: img6 },
  { title: "", href: "", thumbnail: img7 },
  { title: "Taxila", href: "https://taxila.labskraft.com/", thumbnail: img9 },
  { title: "", href: "", thumbnail: img8 },
  { title: "", href: "", thumbnail: img3 },
  { title: "", href: "", thumbnail: img4 },
  { title: "", href: "", thumbnail: img5 },
  { title: "", href: "", thumbnail: img6 },
  { title: "", href: "", thumbnail: img2 },
  { title: "", href: "", thumbnail: img4 },
];

const HeroParallax = ({ products }) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 400]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -400]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [10, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.3, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [10, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-300, 200]),
    springConfig
  );

  return (
    <div
      ref={ref}
      className="min-h-screen py-8 sm:py-12 md:py-16 lg:py-20 overflow-x-auto overflow-y-hidden scrollbar-hidden relative flex flex-col [perspective:800px] [transform-style:preserve-3d] bg-white antialiased"
    >
      {/* Background Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-50 rounded-full blur-[120px] opacity-60 animate-blob"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-pink-50 rounded-full blur-[120px] opacity-40 animate-blob animation-delay-2000"></div>

      <Header />
      <motion.div
        style={{ rotateX, rotateZ, translateY, opacity }}
        className="flex flex-col w-full max-w-[80rem] mx-auto px-2 sm:px-4 md:px-6 lg:px-8"
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-4 xs:space-x-6 sm:space-x-8 md:space-x-12 lg:space-x-20 mb-6 sm:mb-8 md:mb-12 lg:mb-16 justify-center">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title + Math.random()}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row space-x-4 xs:space-x-6 sm:space-x-8 md:space-x-12 lg:space-x-20 mb-6 sm:mb-8 md:mb-12 lg:mb-16 justify-center">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title + Math.random()}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-4 xs:space-x-6 sm:space-x-8 md:space-x-12 lg:space-x-20 justify-center">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title + Math.random()}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

const Header = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-5xl mx-auto pt-12 pb-16 sm:pt-16 sm:pb-20 px-6 w-full text-center relative z-10"
    >
      <h1 className="pb-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold font-apple text-slate-900 leading-[1.15]">
        The Adaptive Learning{" "}
        <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Taxila
        </span>
      </h1>

      <div className="flex justify-center mt-6">
        <div className="max-w-3xl">
          <p className="text-xl sm:text-2xl md:text-3xl text-slate-700 leading-relaxed font-bold tracking-tight">
            Building Beautiful Products with Latest Technologies
          </p>
          <p className="mt-4 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium">
            We are a team of passionate developers and designers that love to
            build amazing products with cutting-edge frameworks and
            technologies.
          </p>
        </div>
      </div>

      <div className="absolute inset-0 glass-morphism !bg-indigo-50/50 rounded-3xl -z-10 translate-y-4"></div>
    </motion.div>
  );
};

const ProductCard = ({ product, translate }) => {
  return (
    <motion.div
      style={{ x: translate }}
      whileHover={{ y: -10 }}
      className="relative flex-shrink-0 w-[10rem] h-[5.625rem] xs:w-[12rem] xs:h-[6.75rem] sm:w-[14rem] sm:h-[7.875rem] md:w-[18rem] md:h-[10.125rem] lg:w-[22rem] lg:h-[12.375rem] xl:w-[28rem] xl:h-[15.75rem] rounded-lg overflow-hidden transition-shadow duration-300 group"
    >
      <a
        href={product.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full w-full group-hover:shadow-2xl rounded-lg transition-all duration-300"
        aria-label={`Visit ${product.title || "product"} website`}
      >
        <img
          src={product.thumbnail}
          className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
          alt={product.title || "Product image"}
          loading="lazy"
        />
      </a>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover:opacity-70 bg-black rounded-lg pointer-events-none transition-opacity duration-200"></div>
      <h2 className="absolute bottom-2 xs:bottom-2 sm:bottom-3 left-3 opacity-0 group-hover:opacity-100 text-foreground text-sm xs:text-base sm:text-lg md:text-xl lg:text-xl font-semibold drop-shadow-lg transition-opacity duration-200 overflow-hidden text-ellipsis whitespace-nowrap w-[90%]">
        {product.title}
      </h2>
    </motion.div>
  );
};

const HeroSection = () => {
  return <HeroParallax products={products} />;
};

export default HeroSection;
