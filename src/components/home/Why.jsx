// src/components/WhyChooseUsSection.jsx

import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  ThumbsUp,
  Handshake,
} from 'lucide-react';

const benefits = [
  {
    icon: Sparkles,
    title: 'Creative Excellence',
    description: 'We blend innovative design with technical expertise to build unique, standout digital experiences.',
  },
  {
    icon: Zap,
    title: 'Lightning-Fast Development',
    description: 'Our agile team delivers high-quality solutions on time, helping you launch faster and stay ahead of the curve.',
  },
  {
    icon: ThumbsUp,
    title: 'Proven Track Record',
    description: 'Our portfolio of successful projects and satisfied clients speaks for itself, showcasing our commitment to quality.',
  },
  {
    icon: Handshake,
    title: 'Client-Centric Approach',
    description: 'We work closely with you every step of the way, ensuring your vision is brought to life with precision and care.',
  },
];

const WhyChooseUsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <section className="relative overflow-hidden bg-gray-950 px-6 py-20 text-white md:px-12 md:py-32">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 to-purple-950/50"></div>
      
      <div className="relative z-10 mx-auto max-w-7xl text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Why{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Choose Us
            </span>
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-lg text-gray-300">
            We are more than a software company; we are your strategic partner in innovation and digital growth.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer rounded-2xl border border-gray-700 bg-gray-900/50 p-8 text-center backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:border-purple-500"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                <benefit.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;