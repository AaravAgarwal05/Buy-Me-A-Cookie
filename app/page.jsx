"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase/client";

const features = [
  {
    icon: "military_tech",
    title: "Tiered Memberships",
    desc: "Design exclusive access levels. Reward your top supporters with premium content and tactile digital assets.",
    iconClass: "bg-primary/10 text-primary",
    borderClass: "hover:border-primary/50",
  },
  {
    icon: "forum",
    title: "Direct Engagement",
    desc: "Cut through the algorithm noise. Establish direct, high-fidelity communication lines with your community.",
    iconClass: "bg-secondary/10 text-secondary",
    borderClass: "hover:border-secondary/50",
    glow: "bg-secondary/10",
  },
  {
    icon: "analytics",
    title: "Insightful Analytics",
    desc: "Harness the power of real-time data. Understand growth metrics and optimize your content strategy instantly.",
    iconClass: "bg-tertiary/10 text-tertiary",
    borderClass: "hover:border-tertiary/50",
  },
];

const footerLinks = [
  "Terms of Service",
  "Privacy Policy",
  "Cookie Settings",
  "Brand Assets",
  "Help Center",
];

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      console.log("Checking user session...");
      console.log("Current user:", user);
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
  }, [router]);

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col font-body overflow-x-hidden selection:bg-primary selection:text-on-primary">
      <header className="fixed left-0 right-0 top-0 z-50 mx-auto flex w-full max-w-[1200px] items-center justify-between border-b border-white/10 bg-surface/40 px-4 py-2 backdrop-blur-xl md:px-16">
        <Link href="/" className="font-display text-2xl md:text-3xl font-bold tracking-tight text-on-background no-underline">
          CREATORX
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {["Explore", "Features", "Pricing", "Community"].map((item) => (
            <a key={item} className="text-base text-on-surface-variant hover:text-primary transition duration-300 hover:scale-95" href="#">{item}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-base text-on-surface-variant transition-colors duration-300 hover:text-primary md:inline-flex">Log In</Link>
          <Link href="/signup" className="rounded-full bg-gradient-to-r from-primary-container to-tertiary-container px-6 py-3 font-label text-sm font-medium text-on-primary-container shadow-[0_0_20px_rgba(189,0,255,0.3)] transition-transform duration-300 hover:scale-105">Start Creating</Link>
        </div>
      </header>

      <main className="flex-grow pb-20 pt-32">
        <section className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center px-4 py-20 text-center md:px-16">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]" />
            <div className="absolute right-1/4 top-1/4 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[80px]" />
          </div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 max-w-4xl bg-gradient-to-r from-on-background via-primary to-tertiary bg-clip-text font-display text-[40px] font-extrabold leading-[1.1] text-transparent md:text-[64px]">Fuel Your Creative Revolution</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12 max-w-2xl font-body text-lg leading-relaxed text-on-surface-variant">Step into the elite arena of digital stardom. Build your empire, engage your most loyal fans, and scale your influence with the ultimate toolkit designed for modern visionaries.</motion.p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/signup"><motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="inline-flex rounded-full bg-gradient-to-r from-primary to-tertiary-container px-12 py-4 font-label text-sm font-medium text-on-primary shadow-[0_0_30px_rgba(236,178,255,0.2)] transition-all duration-300">Join the Vanguard</motion.span></Link>
            <motion.a href="#features" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="rounded-full border border-white/10 bg-surface-container/50 px-12 py-4 font-label text-sm font-medium text-on-background backdrop-blur-md transition-all duration-300 hover:bg-surface-container">Explore Ecosystem</motion.a>
          </div>
        </section>

        <section id="features" className="mx-auto w-full max-w-[1200px] px-4 py-20 md:px-16">
          <div className="mb-16 text-center">
            <h2 className="mb-3 font-headline text-[32px] font-bold leading-tight text-on-background md:text-[40px]">Tools for the Bold</h2>
            <p className="text-base text-on-surface-variant">Architected for high-performance creative economies.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.article key={feature.title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/40 p-12 backdrop-blur-xl transition-colors duration-300 ${feature.borderClass}`}>
                {feature.glow && <div className={`absolute -bottom-10 -right-10 h-32 w-32 rounded-full blur-2xl ${feature.glow}`} />}
                <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-full transition-transform group-hover:scale-110 ${feature.iconClass}`}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{feature.icon}</span>
                </div>
                <h3 className="mb-4 font-headline text-2xl font-semibold leading-snug text-on-background">{feature.title}</h3>
                <p className="text-base leading-relaxed text-on-surface-variant">{feature.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-white/5 bg-surface-container-lowest px-4 py-16 md:px-16">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 md:flex-row">
          <div>
            <div className="mb-3 font-headline text-2xl font-bold text-on-background">CREATORX</div>
            <p className="text-base text-on-surface-variant">© 2026 CreatorX. The Future of Digital Stardom.</p>
          </div>
          <nav className="flex flex-wrap gap-6">
            {footerLinks.map((link) => <a key={link} href="#" className="text-base text-on-surface-variant transition-all duration-200 hover:translate-x-1 hover:text-tertiary">{link}</a>)}
          </nav>
        </div>
      </footer>
    </div>
  );
}