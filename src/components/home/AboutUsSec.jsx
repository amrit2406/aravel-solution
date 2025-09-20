// src/components/AboutSection.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Rocket } from 'lucide-react';
// import aboutImage from './about-image.png'; 

const AboutSection = () => {
  // Framer Motion variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const featureVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 },
  };

  return (
    <section className="relative overflow-hidden bg-gray-950 px-6 py-20 text-white md:px-12 md:py-32">
      {/* Dynamic Background Gradients matching the Hero section */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 to-purple-950/50"></div>
      
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* About Section Grid */}
        <div className="grid gap-16 md:grid-cols-2 lg:gap-24">
          {/* Left Section: Visuals */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Premium, Stylized Image Placeholder */}
            <div className="relative aspect-video w-full max-w-[600px] overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="{aboutImage}"
                alt="Our creative team working"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Optional: Overlay with a subtle gradient matching the theme */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-transparent"></div>
            </div>
          </motion.div>

          {/* Right Section: Content */}
          <motion.div
            className="flex flex-col items-start justify-center text-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {/* Section Header with Gradient */}
            <motion.h2
              className="mb-4 text-4xl font-bold md:text-5xl"
              variants={itemVariants}
            >
              Building the{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Future
              </span>{' '}
              of Digital.
            </motion.h2>
            <motion.p
              className="mb-8 max-w-2xl text-lg text-gray-300 md:text-xl"
              variants={itemVariants}
            >
              At Aravel Solution, we don't just write code; we architect digital solutions that drive growth and create lasting impressions. Our passion is to transform your ideas into functional, beautiful, and scalable realities.
            </motion.p>
            
            {/* Key Features/Values */}
            <div className="grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <motion.div
                className="rounded-xl border border-gray-700 bg-gray-900/50 p-6 backdrop-blur-sm"
                variants={featureVariants}
              >
                <Target className="mb-3 h-8 w-8 text-blue-400" />
                <h3 className="mb-2 text-xl font-semibold text-white">Our Mission</h3>
                <p className="text-gray-400">
                  To empower businesses with cutting-edge technology and creative design that solves real-world problems.
                </p>
              </motion.div>
              
              <motion.div
                className="rounded-xl border border-gray-700 bg-gray-900/50 p-6 backdrop-blur-sm"
                variants={featureVariants}
              >
                <Award className="mb-3 h-8 w-8 text-purple-400" />
                <h3 className="mb-2 text-xl font-semibold text-white">Our Values</h3>
                <p className="text-gray-400">
                  We are committed to integrity, innovation, and excellence in every line of code we write and every project we deliver.
                </p>
              </motion.div>
              
              <motion.div
                className="rounded-xl border border-gray-700 bg-gray-900/50 p-6 backdrop-blur-sm"
                variants={featureVariants}
              >
                <Rocket className="mb-3 h-8 w-8 text-green-400" />
                <h3 className="mb-2 text-xl font-semibold text-white">Our Vision</h3>
                <p className="text-gray-400">
                  To be a global leader in software solutions, recognized for our quality, creativity, and customer-centric approach.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;