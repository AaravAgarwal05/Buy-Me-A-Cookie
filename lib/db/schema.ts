import { pgTable, text, uuid, timestamp, boolean, numeric, serial } from 'drizzle-orm/pg-core';

export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey(),
  email: text('email').notNull().unique(),
  username: text('username').notNull().unique(),
  name: text('name').notNull(),
  contact: text('contact').default(''),
  about: text('about').default('Welcome to CreatorX'),
  profilePic: text('profile_pic').default(''),
  coverPic: text('cover_pic').default(''),
  razorpayId: text('razorpay_id').default(''),
  razorpaySecret: text('razorpay_secret').default(''),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(),
  paymentId: text('payment_id').notNull().unique(),
  paymentStatus: boolean('payment_status').default(false),
  message: text('message').default(''),
  amount: numeric('amount').notNull(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;
export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;