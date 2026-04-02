"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function submitBooking(formData: FormData) {
  if (!supabase) {
    return { success: false, error: "Database not configured. Please check your .env.local file." };
  }
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const date = formData.get("date") as string;
  const slot = formData.get("slot") as string;
  const notes = formData.get("notes") as string;

  try {
    // 1. Check for availability (prevent double-booking)
    const { data: existing, error: checkError } = await supabase
      .from("bookings")
      .select("id")
      .eq("booking_date", date.split('T')[0])
      .eq("time_slot", slot)
      .eq("status", "approved");

    if (checkError) throw checkError;
    if (existing && existing.length > 0) {
      return { success: false, error: "This slot is already booked. Please select another time." };
    }

    // 2. Insert booking
    const { data, error } = await supabase
      .from("bookings")
      .insert([
        { 
          user_name: name, 
          user_email: email, 
          booking_date: date.split('T')[0], 
          time_slot: slot, 
          notes,
          status: 'pending'
        },
      ])
      .select();

    if (error) {
      console.error("Supabase booking error:", error);
      return { success: false, error: "Database error. Please try again." };
    }

    revalidatePath("/admin/bookings");
    return { success: true, data };
  } catch (err) {
    console.error("Booking submission error:", err);
    return { success: false, error: "An unexpected error occurred." };
  }
}

export async function updateBookingStatus(id: string, status: string) {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", id)
      .select();

    if (error) throw error;
    
    revalidatePath("/admin/bookings");
    return { success: true, data };
  } catch (err) {
    return { success: false, error: "Failed to update booking status." };
  }
}
