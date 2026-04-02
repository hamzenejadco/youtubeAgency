"use server";

import { supabase } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

import { analyzeLead } from "@/lib/ai/analyzeLead";
import { getReferralCode } from "./referral";

export async function submitLead(formData: FormData) {
  if (!supabase) {
    return { success: false, error: "Database not configured. Please check your .env.local file." };
  }
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const businessType = formData.get("businessType") as string;
  const message = formData.get("message") as string;
  const auditResultsRaw = formData.get("auditResults");
  const auditResults = auditResultsRaw ? JSON.parse(auditResultsRaw as string) : null;

  // Referral Check
  const referredBy = await getReferralCode();

  // AI Analysis
  const analysis = analyzeLead(message, businessType, auditResults);

  try {
    const { data, error } = await supabase
      .from("leads")
      .insert([
        { 
          name, 
          email, 
          business_type: businessType, 
          message, 
          audit_results: auditResults,
          ai_score: analysis.score,
          ai_category: analysis.category,
          ai_reasoning: analysis.reasoning,
          referred_by: referredBy,
          status: 'new'
        },
      ])
      .select();

    if (error) {
      console.error("Supabase error:", error);
      return { success: false, error: "Database error. Please try again later." };
    }

    revalidatePath("/admin/leads");
    return { success: true, data };
  } catch (err) {
    console.error("Submission error:", err);
    return { success: false, error: "An unexpected error occurred." };
  }
}

export async function updateLeadStatus(id: string, status: string) {
  try {
    const { data, error } = await supabase
      .from("leads")
      .update({ status })
      .eq("id", id)
      .select();

    if (error) throw error;
    
    revalidatePath("/admin/leads");
    return { success: true, data };
  } catch (err) {
    return { success: false, error: "Failed to update status." };
  }
}
