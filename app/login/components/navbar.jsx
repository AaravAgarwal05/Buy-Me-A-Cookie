"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex justify-between items-center text-center p-4 md:p-8 h-16 sticky top-0 z-50 glass"
    >
      <div className="logo font-bold">
        <Link href="/" className="flex justify-center items-center gap-2 cursor-pointer">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              className="h-10 md:h-12"
              src="/Cookie.png"
              alt="Logo"
              width={48}
              height={48}
            />
          </motion.div>
        </Link>
      </div>
      <div className="flex gap-2 text-sm md:text-base">
        <span className="text-gray-400">Don&apos;t have an account?</span>
        <Link href={"/signup"}>
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-purple-400 hover:text-purple-300"
          >
            Sign up
          </motion.span>
        </Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;