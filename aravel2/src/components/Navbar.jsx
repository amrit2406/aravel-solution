// src/components/Navbar.jsx

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone, Mail, Code } from "lucide-react";
import { Link } from "react-router-dom";
// Note: You will need to use a new logo image that works well on a light background.
// The current `logo.png` might be designed for a dark background.
import logo from "../assets/logo.png"

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { title: "Home", href: "#" },
    { title: "Services", href: "#" },
    { title: "Portfolio", href: "#" },
    { title: "About", href: "#" },
    { title: "Contact", href: "#" },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      {/* Top Header Bar */}
      <div className="hidden bg-gradient-to-r from-lime-500 to-green-700 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end px-6 py-2 text-sm lg:px-12">
          <div className="flex items-center space-x-6">
            <a
              href="tel:+919876543210"
              className="flex items-center transition-colors duration-300 hover:text-green-600"
            >
              <Phone className="mr-2 h-4 w-4" />
              +91 9876543210
            </a>
            <a
              href="mailto:info@aravelsolution.com"
              className="flex items-center transition-colors duration-300 hover:text-green-600"
            >
              <Mail className="mr-2 h-4 w-4" />
              info@aravelsolution.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 shadow-lg backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center text-2xl font-bold text-gray-900"
          >
            {/* If you have a light-background-friendly logo image, use it here. */}
            <img
              src={logo}
              alt="Aravel Solution Logo"
              className="h-12 w-56"
            />
            {/* Alternatively, use a text-based logo with a gradient. */}
            {/* <Code className="mr-2 h-10 w-10 text-green-600" />
            <span className="bg-gradient-to-r from-lime-500 to-green-700 bg-clip-text text-transparent">
               Aravel Solution
            </span> */}
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="pb-1 text-gray-700 transition-colors duration-300 hover:border-b-2 hover:border-green-500 hover:text-green-600"
              >
                {link.title}
              </a>
            ))}
            <a
              href="#"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-lime-500 to-green-600 px-6 py-2 text-sm font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-900 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-8 w-8" />
              ) : (
                <Menu className="h-8 w-8" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <motion.div
          initial="hidden"
          animate={isMenuOpen ? "visible" : "exit"}
          variants={menuVariants}
          className="absolute left-0 w-full rounded-b-lg bg-white/95 p-6 shadow-xl backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col items-center space-y-6">
            {navLinks.map((link) => (
              <motion.a
                key={link.title}
                href={link.href}
                variants={linkVariants}
                className="w-full text-center text-lg font-medium text-gray-700 transition-colors duration-300 hover:text-green-600"
                onClick={toggleMenu}
              >
                {link.title}
              </motion.a>
            ))}
            <motion.a
              href="#"
              className="w-full rounded-full bg-gradient-to-r from-lime-500 to-green-600 px-6 py-2 text-center font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105"
              onClick={toggleMenu}
              variants={linkVariants}
            >
              Get a Quote
            </motion.a>
          </div>
        </motion.div>
      </nav>
    </>
  );
};

export default Navbar;