import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { profiles, payments } from "@/lib/db/schema";

export async function POST(request) {
  try {
    const { amount, username, paymentForm } = await request.json();

    const user = await db
      .select({ razorpayId: profiles.razorpayId, razorpaySecret: profiles.razorpaySecret })
      .from(profiles)
      .where(eq(profiles.username, username))
      .limit(1);

    if (!user || user.length === 0) {
      return NextResponse.json({
        status: 404,
        message: "User not found",
      });
    }

    const u = user[0];
    const instance = new Razorpay({
      key_id: u.razorpayId,
      key_secret: u.razorpaySecret,
    });

    const order = await instance.orders.create({
      amount: parseInt(amount, 10) * 100,
      currency: "INR",
      receipt: `order_rcptid_${Date.now()}`,
      notes: {
        description: paymentForm?.message || "",
      },
    });

    await db.insert(payments).values({
      paymentId: order.id,
      userId: username,
      amount,
      message: paymentForm?.message || "",
      name: paymentForm?.name || "Supporter",
      paymentStatus: false,
    });

    return NextResponse.json({
      status: 200,
      message: "Payment initiated successfully",
      order,
    });
  } catch (error) {
    console.error("Failed to initiate payment:", error);
    return NextResponse.json({
      status: 500,
      message:
        error instanceof Error ? error.message : "Payment initiation failed",
    });
  }
}