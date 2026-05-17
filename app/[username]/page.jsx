import React from "react";
import PaymentPage from "@/components/paymentPage/paymentPage";
import { notFound } from "next/navigation";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const Homepage = async ({ params }) => {
  const { username } = await params;

  try {
    const supabase = createSupabaseAdminClient();
    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("username", username)
      .single();

    if (!profile) {
      notFound();
    }

    return <PaymentPage username={username} />;
  } catch (error) {
    console.error("Error fetching user:", error);
    notFound();
  }
};

export default Homepage;
