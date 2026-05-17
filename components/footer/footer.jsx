"use client";
import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-surface-container-lowest w-full px-4 md:px-16 py-16 border-t border-white/5"
    >
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <div className="font-headline text-2xl font-bold text-on-background mb-2">CREATORX</div>
          <p className="text-base text-on-surface-variant">© 2024 CreatorX. The Future of Digital Stardom.</p>
        </div>
        <nav className="flex flex-wrap gap-6">
          <a href="#" className="text-base text-on-surface-variant hover:text-tertiary transition-all duration-200 hover:translate-x-1">Terms of Service</a>
          <a href="#" className="text-base text-on-surface-variant hover:text-tertiary transition-all duration-200 hover:translate-x-1">Privacy Policy</a>
          <a href="#" className="text-base text-on-surface-variant hover:text-tertiary transition-all duration-200 hover:translate-x-1">Cookie Settings</a>
          <a href="#" className="text-base text-on-surface-variant hover:text-tertiary transition-all duration-200 hover:translate-x-1">Brand Assets</a>
          <a href="#" className="text-base text-on-surface-variant hover:text-tertiary transition-all duration-200 hover:translate-x-1">Help Center</a>
        </nav>
      </div>
    </motion.footer>
  );
};

export default Footer;