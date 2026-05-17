import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { profiles } from "@/lib/db/schema";

export async function POST(request) {
  try {
    const { username } = await request.json();

    const profile = await db
      .select()
      .from(profiles)
      .where(eq(profiles.username, username))
      .limit(1);

    if (!profile || profile.length === 0) {
      return NextResponse.json({
        status: 400,
        message: "User not found",
      });
    }

    const p = profile[0];
    return NextResponse.json({
      status: 200,
      message: "User found successfully",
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
    console.error("Error fetching user:", error);
    return NextResponse.json({
      status: 500,
      message: error instanceof Error ? error.message : "User fetching failed",
    });
  }
}