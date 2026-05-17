"use client";
import React from "react";
import DropDownMenu from "@/components/dropdownMenu/dropdownMenu";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 flex items-center justify-between h-16 p-4 md:p-8 glass"
    >
      <div className="font-bold logo">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 md:gap-8 cursor-pointer"
        >
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              className="h-8 md:h-10"
              src="/Heart Cookie.gif"
              alt="Logo"
              width={40}
              height={40}
            />
          </motion.div>
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="hidden md:block italic font-bold text-xl md:text-2xl"
          >
            BUY ME A COOKIE
          </motion.h1>
        </Link>
      </div>
      <div>
        <DropDownMenu />
      </div>
    </motion.nav>
  );
};

export default Navbar;