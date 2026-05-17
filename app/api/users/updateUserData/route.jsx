import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { profiles, payments } from "@/lib/db/schema";

export async function POST(request) {
  try {
    const { username, data } = await request.json();

    if (data?.username && data.username !== username) {
      const existing = await db
        .select({ id: profiles.id })
        .from(profiles)
        .where(eq(profiles.username, data.username))
        .limit(1);

      if (existing.length > 0) {
        return NextResponse.json({
          status: 400,
          message: "Username already exists",
        });
      }
    }

    const updateFields = {};
    if (data?.name !== undefined) updateFields.name = data.name;
    if (data?.username !== undefined) updateFields.username = data.username;
    if (data?.email !== undefined) updateFields.email = data.email;
    if (data?.contact !== undefined) updateFields.contact = data.contact;
    if (data?.about !== undefined) updateFields.about = data.about;
    if (data?.profilePic !== undefined) updateFields.profilePic = data.profilePic;
    if (data?.coverPic !== undefined) updateFields.coverPic = data.coverPic;
    if (data?.razorpay_id !== undefined) updateFields.razorpayId = data.razorpay_id;
    if (data?.razorpay_secret !== undefined) updateFields.razorpaySecret = data.razorpay_secret;

    const updated = await db
      .update(profiles)
      .set({ ...updateFields, updatedAt: new Date() })
      .where(eq(profiles.username, username))
      .returning();

    if (!updated || updated.length === 0) {
      return NextResponse.json({
        status: 404,
        message: "User not found",
      });
    }

    if (data?.username && data.username !== username) {
      await db
        .update(payments)
        .set({ userId: data.username })
        .where(eq(payments.userId, username));
    }

    const p = updated[0];
    return NextResponse.json({
      status: 200,
      message: "User updated successfully",
      user: {
        id: p.id,
        name: p.name || "",
        username: p.username || "",
        email: p.email || "",
        contact: p.contact || "",
        about: p.about || "Welcome to CreatorX",
        profilePic: p.profilePic || "",
        coverPic: p.coverPic || "",
        razorpay_id: p.razorpayId || "",
        razorpay_secret: p.razorpaySecret || "",
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      },
    });
  } catch (error) {
    console.error("Error updating user:", error);
    return NextResponse.json({
      status: 500,
      message: error instanceof Error ? error.message : "User update failed",
    });
  }
}