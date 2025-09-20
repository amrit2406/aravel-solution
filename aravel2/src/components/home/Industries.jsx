// src/components/ExpertiseSection.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  ShoppingCart,
  Landmark,
  Truck,
  Hospital,
  Plane,
  BookOpen,
  Factory,
} from "lucide-react";

const industries = [
  { name: "Technology", icon: <Briefcase className="h-10 w-10" /> },
  { name: "E-Commerce", icon: <ShoppingCart className="h-10 w-10" /> },
  { name: "Banking", icon: <Landmark className="h-10 w-10" /> },
  { name: "Logistics", icon: <Truck className="h-10 w-10" /> },
  { name: "Healthcare", icon: <Hospital className="h-10 w-10" /> },
  { name: "Travel", icon: <Plane className="h-10 w-10" /> },
  { name: "Education", icon: <BookOpen className="h-10 w-10" /> },
  { name: "Manufacturing", icon: <Factory className="h-10 w-10" /> },
];

const ExpertiseSection = () => {
  return (
    <section className="relative bg-green-50/50 text-gray-900 py-20 overflow-hidden">
      {/* Subtle Background Shapes */}
      <div className="absolute inset-0 bg-white"></div>
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-green-500/5 blur-3xl animate-spin-slow"></div>
      <div className="absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-lime-500/5 blur-3xl animate-spin-slow-reverse"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center text-3xl md:text-5xl font-extrabold"
        >
          Expertise in Our{" "}
          <span className="bg-gradient-to-r from-lime-500 to-green-700 bg-clip-text text-transparent">
            Industry
          </span>
        </motion.h2>

        {/* Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl bg-white/50 backdrop-blur-md border border-gray-200 p-8 shadow-lg transition-all duration-300 hover:border-green-500 hover:shadow-green-500/20"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="text-green-500 group-hover:text-lime-500 transition-colors duration-300">
                  {industry.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{industry.name}</h3>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500/5 to-lime-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;