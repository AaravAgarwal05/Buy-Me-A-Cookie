"use client";
import React, { useEffect, useMemo, useState } from "react";
import Script from "next/script";
import Navbar from "@/components/navbar/navbar";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Loader from "../loader/loader";
import axios from "axios";
import showToast from "../showToast/showToast";
import { motion, AnimatePresence } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const PaymentPage = ({ username }) => {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [authUser, setAuthUser] = useState(null);
  const [paymentForm, setPaymentForm] = useState({});
  const [currentUser, setCurrentUser] = useState({});
  const [payments, setPayments] = useState([]);
  const [coverImage, setCoverImage] = useState({});
  const [profileImage, setProfileImage] = useState({});
  const [isCoverImageChanged, setIsCoverImageChanged] = useState(false);
  const [isProfileImageChanged, setIsProfileImageChanged] = useState(false);
  const [activeTab, setActiveTab] = useState("support");

  const handleChange = (e) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
  };

  const handleClick = (amount) => {
    setPaymentForm({ ...paymentForm, amount: amount });
  };

  const fetchUserData = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setAuthUser(user);

      const res = await axios.post("/api/users/fetchUser", {
        username: username,
      });
      if (res.status === 200) {
        setCurrentUser(res.data.user);
        const resPayments = await axios.post("/api/users/fetchPayments", {
          username: username,
        });
        if (resPayments.status === 200) {
          setPayments(resPayments.data.payments);
        }
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
    const urlParams = new URLSearchParams(window.location.search);
    const response = urlParams.get("paymentStatus");
    if (response === "success") {
      showToast("Payment Successful!", "success");
      setTimeout(() => {
        router.push(`/${username}`);
      }, 5000);
    }
  }, [router, username, supabase]);

  const handleCoverPicChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCoverImage({ url: url, file: file });
      setIsCoverImageChanged(true);
    }
  };

  const handleProfilePicChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfileImage({ url: url, file: file });
      setIsProfileImageChanged(true);
    }
  };

  const handleCoverPicUpload = async () => {
    try {
      const sanitizedFileName = coverImage.file.name
        .split(".")[0]
        .replace(/\s+/g, "_");
      const timestamp = Date.now();
      const objectKey = `${currentUser.username}/cover/${sanitizedFileName}_${timestamp}`;
      const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(objectKey, coverImage.file, {
          contentType: coverImage.file.type,
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage.from(bucket).getPublicUrl(objectKey);
      const publicUrl = data.publicUrl;

      const res = await axios.post("/api/users/updateUserData", {
        username: currentUser.username,
        data: {
          coverPic: publicUrl,
        },
      });

      if (res.data.status === 200) {
        setCurrentUser({
          ...currentUser,
          coverPic: publicUrl,
        });
        showToast("Cover Image Uploaded!", "success");
        setIsCoverImageChanged(false);
      }
    } catch (error) {
      console.error("Error uploading cover image:", error);
      showToast("Upload Failed", "error");
    }
  };

  const handleProfilePicUpload = async () => {
    try {
      const sanitizedFileName = profileImage.file.name
        .split(".")[0]
        .replace(/\s+/g, "_");
      const timestamp = Date.now();
      const objectKey = `${currentUser.username}/profile/${sanitizedFileName}_${timestamp}`;
      const bucket = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(objectKey, profileImage.file, {
          contentType: profileImage.file.type,
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage.from(bucket).getPublicUrl(objectKey);
      const publicUrl = data.publicUrl;

      const res = await axios.post("/api/users/updateUserData", {
        username: currentUser.username,
        data: {
          profilePic: publicUrl,
        },
      });

      if (res.data.status === 200) {
        setCurrentUser({
          ...currentUser,
          profilePic: publicUrl,
        });
        showToast("Profile Image Uploaded!", "success");
        setIsProfileImageChanged(false);
      }
    } catch (error) {
      console.error("Error uploading profile image:", error);
      showToast("Upload Failed", "error");
    }
  };

  const pay = async (amount) => {
    const res = await axios.post("/api/users/initiatePayment", {
      amount: amount,
      username: username,
      paymentForm: paymentForm,
    });

    const orderId = res.data.order.id;

    const options = {
      key: currentUser.razorpay_id,
      amount: amount * 100,
      currency: "INR",
      name: "CreatorX",
      description: "Donation",
      order_id: orderId,
      callback_url: "/api/razorpay",
      prefill: {
        name: "Aarav Agarwal",
        email: "aarav.knp.08@gmail.com",
        contact: "9219001562",
      },
      theme: {
        color: "#7c3aed",
      },
    };
    const rzp = new Razorpay(options);
    rzp.open();
  };

  const quickAmounts = [100, 250, 500, 1000];
  const canEdit = authUser?.id && authUser.id === currentUser.id;

  if (isLoading) {
    return <Loader />;
  } else {
    return (
      <>
        <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
        <Navbar />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen bg-dark bg-mesh pt-16"
        >
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative w-full h-48 md:h-72 lg:h-96"
          >
            <Image
              className="object-cover w-full h-full"
              src={currentUser.coverPic || coverImage.url || "/Cover Image.jpeg"}
              alt="Cover Image"
              width={1920}
              height={1080}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />

            {canEdit && !isCoverImageChanged && (
              <motion.label
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center gap-2 text-xl font-bold text-white bg-black/50 opacity-0 hover:opacity-100 cursor-pointer transition-opacity"
              >
                <Image width={24} height={24} src="/Edit.gif" alt="" />
                Upload Cover
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleCoverPicChange}
                />
              </motion.label>
            )}

            {canEdit && isCoverImageChanged && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center gap-4 bg-black/50"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur"
                  onClick={() => {
                    setIsCoverImageChanged(false);
                    setCoverImage("");
                  }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-purple-600 rounded-lg"
                  onClick={handleCoverPicUpload}
                >
                  Save
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          <div className="max-w-4xl mx-auto px-4 -mt-20 relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative inline-block"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <Image
                  className="rounded-full border-4 border-dark aspect-square"
                  height={150}
                  width={150}
                  src={
                    currentUser.profilePic || profileImage.url || "/Avatar2.gif"
                  }
                  alt="Profile"
                />
                {canEdit && !isProfileImageChanged && (
                  <motion.label
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center gap-1 text-xs font-bold text-white bg-black/50 rounded-full opacity-0 hover:opacity-100 cursor-pointer transition-opacity"
                  >
                    <Image width={16} height={16} src="/Edit.gif" alt="" />
                    Upload
                    <input
                      type="file"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleProfilePicChange}
                    />
                  </motion.label>
                )}
              </motion.div>

              {canEdit && isProfileImageChanged && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 rounded-full"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 bg-white/20 rounded-full"
                    onClick={() => {
                      setIsProfileImageChanged(false);
                      setProfileImage("");
                    }}
                  >
                    <span className="text-white text-xs">✕</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 bg-purple-600 rounded-full"
                    onClick={handleProfilePicUpload}
                  >
                    <span className="text-white text-xs">✓</span>
                  </motion.button>
                </motion.div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center mt-6 mb-12"
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-2">@{username}</h1>
              <p className="text-gray-400 text-lg mb-2">{currentUser.about}</p>
              <div className="flex items-center justify-center gap-2 text-gray-500">
                <span className="text-purple-400 font-semibold">
                  {payments.length} supporters
                </span>
                <span>•</span>
                <span>
                  ₹{payments.reduce((a, b) => a + b.amount, 0)} raised
                </span>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card p-6"
              >
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span>💛</span> Recent Supporters
                </h2>
                <div className="space-y-4">
                  {payments.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No supporters yet. Be the first! 🎉
                    </p>
                  ) : (
                    payments.slice(0, 5).map((p, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-white/5"
                      >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center text-white font-bold">
                          {p.name?.charAt(0) || "?"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{p.name}</p>
                          <p className="text-sm text-gray-500 truncate">
                            {p.message}
                          </p>
                        </div>
                        <div className="text-purple-400 font-bold">
                          ₹{p.amount}
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card p-6"
              >
                <div className="flex gap-2 mb-6">
                  {["support", "membership"].map((tab) => (
                    <motion.button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                        activeTab === tab
                          ? "bg-purple-600 text-white"
                          : "bg-white/10 text-gray-400 hover:bg-white/20"
                      }`}
                    >
                      {tab === "support" ? "Support" : "Membership"}
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Your Name
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.02, borderColor: "#7c3aed" }}
                        onChange={handleChange}
                        value={paymentForm.name || ""}
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Amount (₹)
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.02, borderColor: "#7c3aed" }}
                        onChange={handleChange}
                        value={paymentForm.amount || ""}
                        type="number"
                        name="amount"
                        placeholder="Enter amount"
                        className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 transition-all"
                      />
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      {quickAmounts.map((amount) => (
                        <motion.button
                          key={amount}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleClick(amount)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                            paymentForm.amount === amount
                              ? "bg-purple-600 text-white"
                              : "bg-white/10 text-gray-400 hover:bg-white/20"
                          }`}
                        >
                          ₹{amount}
                        </motion.button>
                      ))}
                    </div>

                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Message (optional)
                      </label>
                      <motion.textarea
                        whileFocus={{ scale: 1.02, borderColor: "#7c3aed" }}
                        onChange={handleChange}
                        value={paymentForm.message || ""}
                        type="text"
                        name="message"
                        placeholder="Leave a supportive message..."
                        rows={3}
                        className="w-full p-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 transition-all resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(167, 139, 250, 0.4)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => pay(paymentForm.amount)}
                      disabled={
                        !paymentForm.amount || !paymentForm.name
                      }
                      className="w-full py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-xl font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Support with ₹{paymentForm.amount || 0}
                    </motion.button>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </>
    );
  }
};

export default PaymentPage;
