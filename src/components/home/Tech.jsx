// src/components/TechnologyUsed.jsx

import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaPython, FaAws, FaJava, FaPhp } from "react-icons/fa";
import { SiMongodb, SiPostgresql, SiDjango, SiDocker, SiKubernetes } from "react-icons/si";

const technologies = [
  { name: "React.js", icon: <FaReact className="text-sky-400 text-5xl" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-5xl" /> },
  { name: "Python", icon: <FaPython className="text-yellow-400 text-5xl" /> },
  { name: "AWS Cloud", icon: <FaAws className="text-orange-400 text-5xl" /> },
  { name: "Java", icon: <FaJava className="text-red-500 text-5xl" /> },
  { name: "PHP", icon: <FaPhp className="text-indigo-400 text-5xl" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600 text-5xl" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-600 text-5xl" /> },
  { name: "Django", icon: <SiDjango className="text-green-700 text-5xl" /> },
  { name: "Docker", icon: <SiDocker className="text-blue-500 text-5xl" /> },
  { name: "Kubernetes", icon: <SiKubernetes className="text-sky-500 text-5xl" /> },
];

const TechnologyUsed = () => {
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
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section className="relative overflow-hidden bg-gray-950 px-6 py-20 text-white md:px-12 md:py-32">
      {/* Background Gradient matching the hero section */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 to-purple-950/50"></div>
      <div className="absolute -right-48 -top-24 h-96 w-96 animate-spin-slow rounded-full bg-blue-500/10 blur-3xl"></div>
      <div className="absolute -left-48 -bottom-24 h-80 w-80 animate-spin-slow-reverse rounded-full bg-pink-500/10 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-7xl text-center">
        {/* Section Header with Gradient Text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Technologies We{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Master
            </span>
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-lg text-gray-300">
            We leverage cutting-edge tools and technologies to build scalable,
            secure, and high-performing digital solutions.
          </p>
        </motion.div>

        {/* Tech Grid with Consistent Styling */}
        <motion.div
          className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              className="group cursor-pointer rounded-2xl border border-gray-700 bg-gray-900/50 p-8 text-center backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:border-purple-500"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <div className="mb-4 inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                {tech.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{tech.name}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default TechnologyUsed;