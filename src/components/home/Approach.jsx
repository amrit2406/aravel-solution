// src/components/ApproachSection.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Users, CheckSquare, Rocket } from 'lucide-react';

const approachSteps = [
  {
    icon: Lightbulb,
    title: 'Discover & Strategize',
    description: 'We begin by understanding your unique business goals and challenges to define a clear, effective digital strategy.',
  },
  {
    icon: Users,
    title: 'Collaborate & Create',
    description: 'Our team works closely with you, using an agile methodology to build and refine a solution in a collaborative environment.',
  },
  {
    icon: CheckSquare,
    title: 'Test & Launch',
    description: 'We rigorously test every aspect of the solution to ensure it is flawless before a seamless and successful launch.',
  },
  {
    icon: Rocket,
    title: 'Support & Grow',
    description: 'Our partnership continues after launch with ongoing support and maintenance to help you scale and succeed.',
  },
];

const ApproachSection = () => {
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
            Our{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Approach
            </span>{' '}
            to Work
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-lg text-gray-300">
            We follow a proven, collaborative process to ensure every project is delivered with excellence and precision.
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
          {approachSteps.map((step, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer rounded-2xl border border-gray-700 bg-gray-900/50 p-8 text-center backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:border-purple-500"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                <step.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ApproachSection;