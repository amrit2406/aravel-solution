import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone, Mail, Code } from "lucide-react";
import { Link } from "react-router-dom";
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
      <div className="hidden bg-gray-900 text-gray-400 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end px-6 py-2 text-sm lg:px-12">
          <div className="flex items-center space-x-6">
            <a
              href="tel:+919876543210"
              className="flex items-center transition-colors duration-300 hover:text-white"
            >
              <Phone className="mr-2 h-4 w-4" />
              +91 9876543210
            </a>
            <a
              href="mailto:info@aravelsolution.com"
              className="flex items-center transition-colors duration-300 hover:text-white"
            >
              <Mail className="mr-2 h-4 w-4" />
              info@aravelsolution.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full bg-gray-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
          {/* Logo (Placeholder for your image logo) */}
          <Link
            to="/"
            className="flex items-center text-2xl font-bold text-white"
          >
            <img
              src={logo}
              alt="Aravel Solution Logo"
              className="h-12 w-56"
            />
            {/* <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Aravel Solution
            </span> */}
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="pb-1 text-gray-300 transition-colors duration-300 hover:border-b-2 hover:border-purple-500 hover:text-white"
              >
                {link.title}
              </a>
            ))}
            <a
              href="#"
              className="inline-flex items-center rounded-full bg-purple-600 px-6 py-2 text-sm font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-purple-700"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none"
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
          className="absolute left-0 w-full rounded-b-lg bg-gray-950/90 p-6 shadow-xl backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col items-center space-y-6">
            {navLinks.map((link) => (
              <motion.a
                key={link.title}
                href={link.href}
                variants={linkVariants}
                className="w-full text-center text-lg font-medium text-gray-300 transition-colors duration-300 hover:text-white"
                onClick={toggleMenu}
              >
                {link.title}
              </motion.a>
            ))}
            <motion.a
              href="#"
              className="w-full rounded-full bg-purple-600 px-6 py-2 text-center font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-purple-700"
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
