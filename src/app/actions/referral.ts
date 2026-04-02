"use server";

import { supabase } from "@/lib/supabase";
import { cookies } from "next/headers";

/**
 * Captures the referral code from the URL and stores it in a cookie.
 * This can be used in the lead submission process.
 */
export async function setReferralCookie(code: string) {
  const cookieStore = await cookies();
  cookieStore.set("referral_code", code, {
    maxAge: 30 * 24 * 60 * 60, // 30 days
    path: "/",
    sameSite: "lax",
  });
}

/**
 * Retrieves the current referral code from cookies.
 */
export async function getReferralCode() {
  const cookieStore = await cookies();
  return cookieStore.get("referral_code")?.value;
}

/**
 * Generates a unique referral code for a user (e.g., based on name).
 */
export async function generateReferralCode(name: string) {
  const cleanName = name.toUpperCase().replace(/\s+/g, "");
  const randomStr = Math.random().toString(36).substring(7).toUpperCase();
  return `${cleanName}-${randomStr}`;
}
