"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const DropDownMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setProfile(null);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("name, username")
        .eq("id", user.id)
        .single();

      setProfile(data || null);
    };

    loadProfile();
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  if (!profile) {
    return null;
  }

  return (
    <div className="relative inline-block text-left">
      <motion.button
        id="dropdownHoverButton"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="text-white bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 font-medium rounded-full text-sm px-4 md:px-5 py-2.5 text-center inline-flex items-center"
        type="button"
      >
        <span className="mr-2">Welcome Back</span>
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="w-2.5 h-2.5 ms-2"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 10 6"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 1 4 4 4-4"
          />
        </motion.svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 z-10 mt-2 w-48 glass-card rounded-xl shadow-lg overflow-hidden"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <div className="p-2">
              <p className="px-4 py-2 text-sm text-gray-400 border-b border-white/10">
                {profile.name}
              </p>
              <ul className="py-1">
                <li>
                  <Link href={`/${profile.username}`}>
                    <motion.div
                      whileHover={{
                        x: 5,
                        backgroundColor: "rgba(167, 139, 250, 0.2)",
                      }}
                      className="block px-4 py-2 text-sm text-gray-300 rounded-lg cursor-pointer"
                    >
                      My Page
                    </motion.div>
                  </Link>
                </li>
                <li>
                  <Link href={`/${profile.username}/dashboard`}>
                    <motion.div
                      whileHover={{
                        x: 5,
                        backgroundColor: "rgba(167, 139, 250, 0.2)",
                      }}
                      className="block px-4 py-2 text-sm text-gray-300 rounded-lg cursor-pointer"
                    >
                      Dashboard
                    </motion.div>
                  </Link>
                </li>
                <li>
                  <Link href={`/${profile.username}/earnings`}>
                    <motion.div
                      whileHover={{
                        x: 5,
                        backgroundColor: "rgba(167, 139, 250, 0.2)",
                      }}
                      className="block px-4 py-2 text-sm text-gray-300 rounded-lg cursor-pointer"
                    >
                      Earnings
                    </motion.div>
                  </Link>
                </li>
              </ul>
              <div className="border-t border-white/10 mt-1 pt-1">
                <button
                  onClick={handleSignOut}
                  className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg"
                >
                  Sign out
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DropDownMenu;
