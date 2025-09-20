// src/components/ServicesSection.jsx

import React from 'react';
import { motion } from 'framer-motion';
import {
  Laptop,
  Smartphone,
  Search,
  Megaphone,
  Palette,
  Users,
} from 'lucide-react';

const services = [
  {
    icon: Laptop,
    title: 'Website Development',
    description: 'We build fast, secure, and scalable websites tailored to your business needs, using the latest technologies.',
  },
  {
    icon: Palette,
    title: 'Website Design',
    description: 'We craft stunning, user-centric website designs that captivate your audience and elevate your brand identity.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'From concept to launch, we create powerful and intuitive mobile applications for iOS and Android platforms.',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Our strategies are designed to boost your online presence, drive traffic, and convert leads into loyal customers.',
  },
  {
    icon: Search,
    title: 'Search Engine Optimization',
    description: 'We optimize your website to rank higher in search results, increasing your organic visibility and reach.',
  },
  {
    icon: Users,
    title: 'Social Media Optimization',
    description: 'We help you build a strong social media presence to connect with your audience and grow your community.',
  },
];

const ServicesSection = () => {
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
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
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
              Services
            </span>
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-lg text-gray-300">
            We offer a comprehensive suite of digital solutions designed to help your business thrive online.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer rounded-2xl border border-gray-700 bg-gray-900/50 p-8 text-left backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:border-purple-500"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-xl">
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-white">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;