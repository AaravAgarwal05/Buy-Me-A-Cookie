export const profileToUser = (profile) => {
  if (!profile) {
    return null;
  }

  return {
    id: profile.id,
    name: profile.name || "",
    username: profile.username || "",
    email: profile.email || "",
    contact: profile.contact || "",
    about: profile.about || "Welcome to CreatorX",
    profilePic: profile.profile_pic || "",
    coverPic: profile.cover_pic || "",
    razorpay_id: profile.razorpay_id || "",
    razorpay_secret: profile.razorpay_secret || "",
    createdAt: profile.created_at,
    updatedAt: profile.updated_at,
  };
};

export const userToProfileUpdate = (data = {}) => {
  const update = {};

  if ("name" in data) update.name = data.name;
  if ("username" in data) update.username = data.username;
  if ("email" in data) update.email = data.email;
  if ("contact" in data) update.contact = data.contact;
  if ("about" in data) update.about = data.about;
  if ("profilePic" in data) update.profile_pic = data.profilePic;
  if ("coverPic" in data) update.cover_pic = data.coverPic;
  if ("razorpay_id" in data) update.razorpay_id = data.razorpay_id;
  if ("razorpay_secret" in data) update.razorpay_secret = data.razorpay_secret;

  return update;
};

export const paymentFromRow = (payment) => ({
  id: payment.id,
  name: payment.name,
  userId: payment.user_id,
  paymentId: payment.payment_id,
  paymentStatus: payment.payment_status,
  message: payment.message,
  amount: Number(payment.amount || 0),
  createdAt: payment.created_at,
  updatedAt: payment.updated_at,
});
