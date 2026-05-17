-- Migration: create profiles and payments tables
-- Created by Drizzle Kit

CREATE TABLE IF NOT EXISTS "profiles" (
	"id" uuid PRIMARY KEY NOT NULL,
	"email" text NOT NULL UNIQUE,
	"username" text NOT NULL UNIQUE,
	"name" text NOT NULL,
	"contact" text DEFAULT '' NOT NULL,
	"about" text DEFAULT 'Welcome to CreatorX' NOT NULL,
	"profile_pic" text DEFAULT '' NOT NULL,
	"cover_pic" text DEFAULT '' NOT NULL,
	"razorpay_id" text DEFAULT '' NOT NULL,
	"razorpay_secret" text DEFAULT '' NOT NULL,
	"created_at" timestamptz DEFAULT now() NOT NULL,
	"updated_at" timestamptz DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "payments" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"payment_id" text NOT NULL UNIQUE,
	"payment_status" boolean DEFAULT false NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"amount" numeric NOT NULL,
	"name" text NOT NULL,
	"created_at" timestamptz DEFAULT now() NOT NULL,
	"updated_at" timestamptz DEFAULT now() NOT NULL
);

-- Indexes for commonly queried columns
CREATE INDEX IF NOT EXISTS "idx_profiles_username" ON "profiles" ("username");
CREATE INDEX IF NOT EXISTS "idx_payments_user_id" ON "payments" ("user_id");
CREATE INDEX IF NOT EXISTS "idx_payments_payment_id" ON "payments" ("payment_id");