"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import showToast from "@/components/showToast/showToast";

export default function Signup() {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("creator");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOAuthSignup = async (provider) => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        data: {
          name: formData.name,
          role: role,
        },
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      showToast(error.message, "error");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    const username = formData.email.split("@")[0].replace(/[^a-zA-Z0-9]/g, "");

    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          name: formData.name,
          username: username,
          role: role,
        },
      },
    });

    if (error) {
      showToast(error.message, "error");
      setLoading(false);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        id: data.user.id,
        email: formData.email,
        username: username,
        name: formData.name,
        about: role === "creator"
          ? "Welcome to CreatorX - Your creative journey starts here!"
          : "Supporting amazing creators around the world!",
      });

      if (profileError) {
        console.error("Profile creation error:", profileError);
      }
    }

    showToast("Account created! Please check your email to verify.", "success");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-16 relative overflow-hidden bg-background text-on-background">
      <div className="absolute inset-0 glow-bg pointer-events-none z-0"></div>
      <div className="w-full max-w-[1000px] flex flex-col lg:flex-row glass-panel rounded-xl overflow-hidden z-10 shadow-2xl relative">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:flex w-1/2 p-12 flex-col justify-between border-r border-white/5 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-surface/60 z-10"></div>
          <Image
            alt="Abstract neon fluid"
            className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-[10s] ease-out group-hover:scale-105 opacity-50"
            src="/Neon Shape in Dark Room.png"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div className="relative z-20">
            <h2 className="font-display-lg text-5xl font-bold tracking-tight text-on-primary-container mb-2">
              CREATORX
            </h2>
            <p className="font-body-lg text-lg text-on-surface-variant max-w-[80%]">
              The Future of Digital Stardom. Claim your space in the new creative economy.
            </p>
          </div>
          <div className="relative z-20">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
            </div>
            <p className="font-body-md text-base text-on-surface-variant italic">
              "CreatorX transformed how I connect with my true fans. The platform feels like it was built for stars."
            </p>
            <p className="font-label-md text-sm text-primary mt-2 uppercase tracking-widest">
              Alex V. — Digital Artist
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-1/2 p-4 md:p-8 flex flex-col justify-center bg-surface-container/30"
        >
          <div className="lg:hidden mb-8 text-center">
            <h2 className="font-display-lg text-3xl md:text-4xl font-bold tracking-tight text-on-primary-container">
              CREATORX
            </h2>
          </div>
          <div className="mb-8">
            <h1 className="font-headline-lg text-3xl md:text-4xl font-bold text-on-primary-container mb-1">
              Join the Movement
            </h1>
            <p className="font-body-md text-base text-on-surface-variant">
              Create your account and unlock your potential.
            </p>
          </div>
          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div className="flex gap-2">
              <label className="flex-1 cursor-pointer">
                <input
                  checked={role === "creator"}
                  onChange={() => setRole("creator")}
                  className="peer hidden"
                  name="role"
                  type="radio"
                  value="creator"
                />
                <div className="role-card glass-panel rounded-lg p-3 flex flex-col items-center justify-center gap-1 peer-checked:selected h-full">
                  <span className="material-symbols-outlined text-primary text-2xl">brush</span>
                  <span className="font-label-md text-sm text-on-surface">I am a Creator</span>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input
                  checked={role === "supporter"}
                  onChange={() => setRole("supporter")}
                  className="peer hidden"
                  name="role"
                  type="radio"
                  value="supporter"
                />
                <div className="role-card glass-panel rounded-lg p-3 flex flex-col items-center justify-center gap-1 peer-checked:selected h-full">
                  <span className="material-symbols-outlined text-secondary-fixed text-2xl">favorite</span>
                  <span className="font-label-md text-sm text-on-surface">I am a Supporter</span>
                </div>
              </label>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <label className="font-label-sm text-xs text-on-surface-variant block mb-1 uppercase" htmlFor="fullname">
                  Full Name
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    person
                  </span>
                  <input
                    className="input-glass w-full rounded-lg py-3 pl-10 pr-3 font-body-md text-base text-on-surface placeholder:text-on-surface-variant/50"
                    id="fullname"
                    name="name"
                    placeholder="Jordan Lee"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="font-label-sm text-xs text-on-surface-variant block mb-1 uppercase" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    mail
                  </span>
                  <input
                    className="input-glass w-full rounded-lg py-3 pl-10 pr-3 font-body-md text-base text-on-surface placeholder:text-on-surface-variant/50"
                    id="email"
                    name="email"
                    placeholder="jordan@example.com"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="font-label-sm text-xs text-on-surface-variant block mb-1 uppercase" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                    lock
                  </span>
                  <input
                    className="input-glass w-full rounded-lg py-3 pl-10 pr-3 font-body-md text-base text-on-surface placeholder:text-on-surface-variant/50"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    type="password"
                    minLength={6}
                    required
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="mt-2">
              <p className="font-body-md text-base text-on-surface-variant text-sm mb-4">
                By creating an account, you agree to our{" "}
                <a className="text-primary hover:text-primary-fixed transition-colors" href="#">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="text-primary hover:text-primary-fixed transition-colors" href="#">
                  Privacy Policy
                </a>.
              </p>
              <button
                className="w-full btn-gradient py-3 px-4 rounded-full font-headline-md text-xl text-on-primary-container hover:opacity-90 transition-opacity flex justify-center items-center gap-1 shadow-[0_0_20px_rgba(189,0,255,0.3)]"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
            <div className="text-center mt-2">
              <p className="font-body-md text-base text-on-surface-variant">
                Already have an account?{" "}
                <Link href="/login" className="text-secondary-fixed hover:text-secondary-fixed-dim font-bold transition-colors">
                  Log In
                </Link>
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}