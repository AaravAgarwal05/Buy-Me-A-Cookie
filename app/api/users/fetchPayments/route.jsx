import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
import { db } from "@/lib/db";
import { payments } from "@/lib/db/schema";

export async function POST(request) {
  try {
    const { username } = await request.json();

    const paymentRows = await db
      .select()
      .from(payments)
      .where(eq(payments.userId, username))
      .orderBy(desc(payments.createdAt));

    const mappedPayments = paymentRows.map((p) => ({
      id: p.id,
      name: p.name,
      userId: p.userId,
      paymentId: p.paymentId,
      paymentStatus: p.paymentStatus,
      message: p.message,
      amount: Number(p.amount || 0),
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
    }));

    return NextResponse.json({
      status: 200,
      message: "Payments fetched successfully",
      payments: mappedPayments,
    });
  } catch (error) {
    console.error("Error fetching payments:", error);
    return NextResponse.json({
      status: 500,
      message:
        error instanceof Error ? error.message : "Payments fetching failed",
    });
  }
}