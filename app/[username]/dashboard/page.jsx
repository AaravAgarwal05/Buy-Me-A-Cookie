"use client";
import React, { useMemo, useState, useEffect } from "react";
import Navbar from "../components/navbar";
import Loader from "@/components/loader/loader";
import axios from "axios";
import showToast from "@/components/showToast/showToast";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const Dashboard = () => {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [currentForm, setCurrentForm] = useState({});
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", user.id)
        .single();

      if (!data?.username) {
        router.push("/login");
        return;
      }

      setProfile(data);

      if (data.username !== pathname.split("/")[1]) {
        router.push(`/${data.username}/dashboard`);
        return;
      }

      fetchUserData(data.username);
    };

    loadProfile();
  }, [pathname, router, supabase]);

  const fetchUserData = async (username) => {
    try {
      const res = await axios.post("/api/users/fetchUser", {
        username,
      });
      setForm(res.data.user);
      setCurrentForm(res.data.user);
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDataUpdate = async () => {
    if (JSON.stringify(form) === JSON.stringify(currentForm)) {
      showToast("No changes detected", "error");
      return;
    }
    try {
      const res = await axios.post("/api/users/updateUserData", {
        username: profile.username,
        data: form,
      });
      if (res.data.status === 200) {
        showToast(res.data.message, "success");
        setCurrentForm(form);
      } else {
        showToast(res.data.message, "error");
      }
    } catch (error) {
      console.error("Error updating user data:", error);
      showToast("An error occurred", "error");
    }
  };

  const fields = [
    { name: "name", label: "Display Name", type: "text" },
    { name: "username", label: "Username", type: "text", disabled: true },
    { name: "email", label: "Email", type: "email", disabled: true },
    { name: "contact", label: "Contact", type: "tel" },
    { name: "about", label: "About", type: "textarea" },
    { name: "razorpay_id", label: "Razorpay Key ID", type: "text" },
    { name: "razorpay_secret", label: "Razorpay Key Secret", type: "password" },
  ];

  if (isLoading) {
    return <Loader />;
  } else {
    return (
      <>
        <Navbar />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen bg-dark bg-mesh pt-24 pb-12 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome to your dashboard 🎉
              </h1>
              <p className="text-gray-400">Manage your profile and settings</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 md:p-8"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span>⚙️</span> Profile Settings
              </h2>

              <div className="space-y-5">
                {fields.map((field, index) => (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <label
                      htmlFor={field.name}
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      {field.label}
                    </label>
                    {field.type === "textarea" ? (
                      <motion.textarea
                        whileFocus={{ scale: 1.01, borderColor: "#7c3aed" }}
                        value={form[field.name] || ""}
                        onChange={handleChange}
                        name={field.name}
                        id={field.name}
                        rows={4}
                        disabled={field.disabled}
                        className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    ) : (
                      <motion.input
                        whileFocus={{ scale: 1.01, borderColor: "#7c3aed" }}
                        value={
                          form[field.name] || ""
                        }
                        onChange={handleChange}
                        type={field.type}
                        name={field.name}
                        id={field.name}
                        disabled={field.disabled}
                        className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8"
              >
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(167, 139, 250, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDataUpdate}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-xl font-semibold"
                >
                  Save Changes
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6 md:p-8 mt-6"
            >
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span>🔗</span> Your Page Links
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-gray-400">Your page</span>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    href={`/${profile?.username}`}
                    target="_blank"
                    className="text-purple-400 hover:text-purple-300 font-medium"
                  >
                    creatorx.com/{profile?.username}
                  </motion.a>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-gray-400">Share link</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `${window.location.origin}/${profile?.username}`
                      );
                      showToast("Link copied!", "success");
                    }}
                    className="px-4 py-2 bg-purple-600 rounded-lg text-sm font-medium"
                  >
                    Copy Link
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </>
    );
  }
};

export default Dashboard;
