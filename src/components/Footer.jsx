// src/components/Footer.jsx

import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  Instagram,
} from 'lucide-react';

const Footer = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
  };

  return (
    <motion.footer
      className="relative overflow-hidden bg-gray-950 text-white px-6 py-16 md:px-12 md:py-24"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
    >
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 to-purple-950/50"></div>
      
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-24">
          {/* Column 1: Logo and Tagline */}
          <div className="md:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center text-3xl font-bold mb-4">
              <Code className="mr-2 h-10 w-10 text-purple-500" />
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Aravel Solution
              </span>
            </a>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Crafting digital excellence, one solution at a time.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center">
                <MapPin className="h-5 w-5 mr-3 text-purple-400" />
                <span>1234 Digital Street, Tech City, 56789</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-purple-400" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-purple-400" />
                <span>info@aravelsolution.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-7 w-7" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-7 w-7" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-7 w-7" />
              </a>
            </div>
          </div>
        </div>

        <hr className="my-12 border-gray-700" />
        
        {/* Copyright Section */}
        <div className="text-center text-gray-500 text-sm">
          <p>
            &copy; 2024 Aravel Solution. All Rights Reserved.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;