import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { payments, profiles } from "@/lib/db/schema";

export const POST = async (request) => {
  try {
    const body = await request.formData();
    const reqBody = Object.fromEntries(body.entries());

    const paymentRecords = await db
      .select()
      .from(payments)
      .where(eq(payments.paymentId, reqBody.razorpay_order_id))
      .limit(1);

    if (!paymentRecords || paymentRecords.length === 0) {
      return NextResponse.json({
        status: 400,
        message: `Payment not found for order id: ${reqBody.razorpay_order_id}`,
      });
    }

    const payment = paymentRecords[0];

    const userRecords = await db
      .select({ razorpaySecret: profiles.razorpaySecret })
      .from(profiles)
      .where(eq(profiles.username, payment.userId))
      .limit(1);

    if (!userRecords || userRecords.length === 0) {
      return NextResponse.json({
        status: 400,
        message: "Payment owner not found",
      });
    }

    const user = userRecords[0];

    const isValid = validatePaymentVerification(
      {
        payment_id: reqBody.razorpay_payment_id,
        order_id: reqBody.razorpay_order_id,
      },
      reqBody.razorpay_signature,
      user.razorpaySecret
    );

    if (isValid) {
      await db
        .update(payments)
        .set({ paymentStatus: true, updatedAt: new Date() })
        .where(eq(payments.paymentId, reqBody.razorpay_order_id));

      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_URL}/${payment.userId}?paymentStatus=success`,
        303
      );
    }

    return NextResponse.json({
      status: 400,
      message: `Payment verification failed for order id: ${reqBody.razorpay_order_id}`,
    });
  } catch (error) {
    console.error("Error during payment processing:", error);
    return NextResponse.json({
      status: 500,
      error: "Internal Server Error",
    });
  }
};