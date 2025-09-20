// src/components/HeroSection.jsx

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import aravellogo from "../../assets/hero.png";

const HeroSection = () => {
  // Framer Motion variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative overflow-hidden bg-white text-gray-900">
      {/* Subtle Background Shapes and Blurs */}
      <div className="absolute -right-48 -top-24 h-96 w-96 animate-spin-slow rounded-full bg-emerald-500/5 blur-3xl md:h-[500px] md:w-[500px]"></div>
      <div className="absolute -left-48 -bottom-24 h-80 w-80 animate-spin-slow-reverse rounded-full bg-lime-500/5 blur-3xl md:h-[400px] md:w-[400px]"></div>

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 lg:px-12">
        {/* Left Section: Text Content */}
        <motion.div
          className="flex flex-col items-start text-left md:items-start md:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Headline */}
          <motion.h1
            className="text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl"
            variants={itemVariants}
          >
            We Build Digital
            <br />
            Experiences That
            <span className="bg-gradient-to-r from-lime-500 to-green-700 bg-clip-text text-transparent">
              {" "}Matter.
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="mt-4 max-w-lg text-lg text-gray-700 md:text-xl"
            variants={itemVariants}
          >
            Aravel Solution is your partner in crafting stunning websites,
            dynamic mobile apps, and effective digital marketing strategies.
          </motion.p>

          {/* Call-to-Action Buttons */}
          <motion.div
            className="mt-8 flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0"
            variants={itemVariants}
          >
            {/* Main CTA Button */}
            <motion.a
              href="#"
              className="group inline-flex items-center rounded-full bg-green-600 px-8 py-3 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get a Free Quote
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            {/* Secondary CTA Button */}
            <motion.a
              href="#"
              className="group inline-flex items-center rounded-full border border-gray-300 bg-transparent px-8 py-3 font-semibold text-gray-700 shadow-sm transition-transform duration-300 hover:scale-105 hover:border-green-500 hover:text-green-500 focus:outline-none focus:ring-4 focus:ring-green-500/50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="mr-2 h-5 w-5 fill-current" />
              Watch Our Story
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Section: Visual */}
        <motion.div
          className="relative hidden items-center justify-center md:flex"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative h-full w-full max-h-[500px] max-w-[500px]">
            {/* Main graphic container */}
            <div className="aspect-square w-full rounded-3xl border border-gray-200 bg-white/50 backdrop-blur-md">
              <div className="relative h-full w-full">
                {/* Animated concentric circles */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="aspect-square h-48 w-48 animate-pulse rounded-full border border-green-500/40"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="aspect-square h-32 w-32 animate-pulse-slow rounded-full border border-lime-500/40"></div>
                </div>

                {/* Image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={aravellogo}
                    alt="Main illustration"
                    className="h-auto w-auto object-contain drop-shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
