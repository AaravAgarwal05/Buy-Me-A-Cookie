"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/navbar";
import axios from "axios";
import { motion } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const Earnings = () => {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [profile, setProfile] = useState(null);
  const router = useRouter();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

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
      fetchPayments(data.username);
    };

    loadProfile();
  }, [router, supabase]);

  const fetchPayments = async (username) => {
    try {
      const res = await axios.post("/api/users/fetchPayments", {
        username,
      });
      if (res.status === 200) {
        setPayments(res.data.payments);
      }
    } catch (error) {
      console.error("Error fetching payments:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!profile) {
    return null;
  }

  const totalEarnings = payments.reduce((a, b) => a + b.amount, 0);
  const totalSupporters = payments.length;

  return (
    <div className="min-h-screen bg-dark bg-mesh pt-20">
      <Navbar />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto px-4 py-12"
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-bold text-center mb-8"
        >
          💰 Your Earnings
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-5xl mb-4"
            >
              💵
            </motion.div>
            <h2 className="text-gray-400 text-sm mb-2">Total Earnings</h2>
            <p className="text-4xl font-bold text-purple-400">₹{totalEarnings}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              className="text-5xl mb-4"
            >
              👥
            </motion.div>
            <h2 className="text-gray-400 text-sm mb-2">Total Supporters</h2>
            <p className="text-4xl font-bold text-violet-400">{totalSupporters}</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            📜 Transaction History
          </h2>

          {loading ? (
            <p className="text-gray-500 text-center py-8">Loading...</p>
          ) : payments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No transactions yet. Share your page to get supporters! 🎉
            </p>
          ) : (
            <div className="space-y-4">
              {payments.map((payment, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center text-white font-bold text-lg">
                      {payment.name?.charAt(0) || "?"}
                    </div>
                    <div>
                      <p className="font-semibold">{payment.name}</p>
                      <p className="text-sm text-gray-500">{payment.message}</p>
                      <p className="text-xs text-gray-600">
                        {new Date(payment.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-xl font-bold text-green-400">
                    +₹{payment.amount}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Earnings;
