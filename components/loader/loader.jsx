"use client";
import React from "react";
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative w-16 h-16"
        >
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500"
            animate={{
              borderColor: ["transparent #a855f7 transparent transparent"],
            }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border-4 border-transparent border-t-violet-400"
            style={{ animationDirection: "reverse" }}
            animate={{
              borderColor: ["transparent #8b5cf6 transparent transparent"],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-4 rounded-full border-4 border-transparent border-t-purple-300"
            animate={{
              borderColor: ["transparent #c084fc transparent transparent"],
            }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-gray-400 text-sm"
        >
          Loading...
        </motion.p>
      </div>
    </div>
  );
};

export default Loader;