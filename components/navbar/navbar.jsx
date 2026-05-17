"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const supabase = createSupabaseBrowserClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        const { data: profileData } = await supabase
          .from("profiles")
          .select("username, profile_pic, name")
          .eq("id", user.id)
          .single();
        setProfile(profileData);
      }
      setLoading(false);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        supabase
          .from("profiles")
          .select("username, profile_pic, name")
          .eq("id", session.user.id)
          .single()
          .then(({ data }) => setProfile(data));
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  if (loading) return null;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-16 py-2">
        <div className="flex items-center justify-between">
          <Link href={user && profile ? `/${profile.username}/dashboard` : "/"} className="font-display text-2xl md:text-3xl font-bold tracking-tight text-on-background">
            CREATORX
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors duration-300 text-base hover:scale-95 transition-transform">
              Explore
            </Link>
            <Link href="/login" className="text-on-surface-variant hover:text-primary transition-colors duration-300 text-base hover:scale-95 transition-transform">
              Features
            </Link>
            <Link href="/signup" className="text-on-surface-variant hover:text-primary transition-colors duration-300 text-base hover:scale-95 transition-transform">
              Pricing
            </Link>
            <Link href="/login" className="text-on-surface-variant hover:text-primary transition-colors duration-300 text-base hover:scale-95 transition-transform">
              Community
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {user && profile ? (
              <Link href={`/${profile.username}/dashboard`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-container to-tertiary-container flex items-center justify-center overflow-hidden">
                  {profile.profile_pic ? (
                    <Image src={profile.profile_pic} alt={profile.name} width={32} height={32} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-on-primary-container text-sm font-bold">
                      {profile.name?.charAt(0)?.toUpperCase() || profile.username?.charAt(0)?.toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="text-on-surface-variant text-sm font-medium hidden md:inline">
                  @{profile.username}
                </span>
              </Link>
            ) : (
              <>
                <Link href="/login" className="hidden md:inline-flex text-on-surface-variant hover:text-primary transition-colors duration-300 text-base">
                  Log In
                </Link>
                <Link href="/signup">
                  <button className="bg-gradient-to-r from-primary-container to-tertiary-container text-on-primary-container font-label text-sm px-6 py-2 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(189,0,255,0.3)]">
                    Start Creating
                  </button>
                </Link>
              </>
            )}
          </div>

          <motion.button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white rounded-full origin-left"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-white rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white rounded-full origin-left"
              />
            </div>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-3">
              <Link href="/" className="block py-2 text-on-surface-variant hover:text-white transition-colors">Explore</Link>
              <Link href="/login" className="block py-2 text-on-surface-variant hover:text-white transition-colors">Features</Link>
              <Link href="/signup" className="block py-2 text-on-surface-variant hover:text-white transition-colors">Pricing</Link>
              <Link href="/login" className="block py-2 text-on-surface-variant hover:text-white transition-colors">Community</Link>
              
              {user && profile ? (
                <div className="pt-3 border-t border-white/10">
                  <Link href={`/${profile.username}/dashboard`} className="flex items-center gap-2 py-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-container to-tertiary-container flex items-center justify-center overflow-hidden">
                      {profile.profile_pic ? (
                        <Image src={profile.profile_pic} alt={profile.name} width={32} height={32} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-on-primary-container text-sm font-bold">
                          {profile.name?.charAt(0)?.toUpperCase() || profile.username?.charAt(0)?.toUpperCase()}
                        </span>
                      )}
                    </div>
                    <span className="text-on-surface-variant">@{profile.username}</span>
                  </Link>
                  <button onClick={handleLogout} className="block py-2 text-on-surface-variant hover:text-white transition-colors w-full text-left">
                    Log Out
                  </button>
                </div>
              ) : (
                <div className="pt-3 border-t border-white/10 flex gap-3">
                  <Link href="/login" className="flex-1 py-3 text-center text-on-surface-variant border border-white/10 rounded-full">Log In</Link>
                  <Link href="/signup" className="flex-1 py-3 text-center bg-gradient-to-r from-primary-container to-tertiary-container text-on-primary-container rounded-full">Start Creating</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;