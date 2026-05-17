"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase/client";
import showToast from "@/components/showToast/showToast";

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("username")
          .eq("id", user.id)
          .single();
        if (profile?.username) {
          router.push(`/${profile.username}/dashboard`);
        }
      }
    };
    checkUser();
  }, [supabase, router]);

  const handleOAuthLogin = async (provider) => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        pkce: true,
      },
    });

    if (error) {
      showToast(error.message, "error");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      showToast(error.message, "error");
      setLoading(false);
    } else {
      showToast("Login successful!", "success");
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        const username = user.email.split("@")[0];
        router.push(`/${username}/dashboard`);
      } else {
        router.push("/");
      }
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center p-4 md:p-16">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6 md:12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex flex-col justify-center items-start space-y-12"
        >
          <div className="space-y-6">
            <h1 className="font-display-lg text-5xl md:text-6xl lg:text-7xl text-on-background font-bold tracking-tight">
              Own Your Audience.
            </h1>
            <p className="font-body-lg text-lg text-on-surface-variant max-w-md">
              Join the elite platform for digital creators. Build, monetize, and
              engage without boundaries in a high-fidelity environment.
            </p>
          </div>
          <div className="relative w-full aspect-square rounded-[24px] overflow-hidden glass-panel">
            <Image
              alt="Abstract 3D neon shapes in a dark room"
              className="w-full h-full object-cover opacity-80"
              src="/Neon Shape in Dark Room.png"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
              <div className="glass-panel p-6 rounded-xl w-full border border-white/10">
                <p className="font-headline-md text-xl text-on-background italic">
                  "CreatorX gave me the stage I always deserved."
                </p>
                <p className="font-label-md text-sm text-primary mt-2 uppercase tracking-widest">
                  — Digital Artist, @neon_dreams
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center w-full max-w-md mx-auto"
        >
          <div className="text-center md:text-left mb-12">
            <h2 className="font-display-lg text-3xl md:text-4xl lg:text-5xl text-on-background font-bold tracking-tighter">
              CREATORX
            </h2>
            <p className="font-body-md text-base text-on-surface-variant mt-2">
              Sign in to your creator dashboard.
            </p>
          </div>
          <div className="glass-panel rounded-[24px] p-6 md:p-8">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label
                  className="font-label-md text-sm text-on-surface-variant uppercase tracking-widest"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-3 font-body-md text-base text-on-background placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-4 focus:ring-secondary/20 focus:border-secondary transition-all duration-200"
                  id="email"
                  name="email"
                  placeholder="name@domain.com"
                  required=""
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label
                    className="font-label-md text-sm text-on-surface-variant uppercase tracking-widest"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="font-label-md text-sm text-secondary hover:text-secondary-fixed transition-colors"
                    href="#"
                  >
                    Forgot?
                  </a>
                </div>
                <input
                  className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-3 font-body-md text-base text-on-background placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-4 focus:ring-secondary/20 focus:border-secondary transition-all duration-200"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required=""
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  className="w-5 h-5 rounded bg-surface-container border-outline-variant text-primary focus:ring-primary focus:ring-offset-background"
                  id="remember"
                  name="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label
                  className="font-body-md text-base text-on-surface-variant"
                  htmlFor="remember"
                >
                  Remember me
                </label>
              </div>
              <button
                className="w-full bg-gradient-to-r from-primary-container to-tertiary-container text-on-primary-container font-headline-md text-xl py-3 rounded-lg hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(189,0,255,0.5)] mt-4"
                type="submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
            <div className="mt-8">
              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="flex-shrink-0 mx-4 font-label-sm text-xs text-on-surface-variant uppercase tracking-widest">
                  Or continue with
                </span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleOAuthLogin("google")}
                  className="flex items-center justify-center space-x-2 bg-transparent border border-outline-variant rounded-lg py-3 hover:bg-surface-container transition-colors"
                >
                  <span className="material-symbols-outlined text-on-background text-[20px]">
                    mail
                  </span>
                  <span className="font-label-md text-sm text-on-background">
                    Google
                  </span>
                </button>
                <button
                  onClick={() => handleOAuthLogin("github")}
                  className="flex items-center justify-center space-x-2 bg-transparent border border-outline-variant rounded-lg py-3 hover:bg-surface-container transition-colors"
                >
                  <span className="material-symbols-outlined text-on-background text-[20px]">
                    devices
                  </span>
                  <span className="font-label-md text-sm text-on-background">
                    GitHub
                  </span>
                </button>
              </div>
            </div>
          </div>
          <p className="text-center font-body-md text-base text-on-surface-variant mt-8">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-primary hover:text-primary-fixed transition-colors font-semibold"
            >
              Start Creating
            </Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}