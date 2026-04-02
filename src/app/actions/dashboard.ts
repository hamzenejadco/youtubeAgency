"use server";

import { supabase } from "@/lib/supabase";

/**
 * Fetches the overall campaign performance metrics for the client.
 * Includes Ad Spend, Revenue, Leads, and ROI trends.
 */
export async function getClientStats() {
  if (supabase) {
    try {
      const { data: stats, error } = await supabase
        .from("campaign_stats")
        .select("*")
        .single();

      if (!error && stats) return stats;
    } catch (err) {
      console.error("Stats fetch error:", err);
    }
  }

  return {
    ad_spend: 4200,
    revenue: 16800,
    leads: 84,
    avg_cpc: 0.85,
    trend: {
      spend: "+12%",
      revenue: "+24%",
      leads: "+8"
    }
  };
}

export async function getDailyGrowth() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("daily_performance")
        .select("date, spend, revenue")
        .order("date", { ascending: true })
        .limit(30);

      if (!error && data && data.length > 0) return data;
    } catch (err) {
      console.error("Growth fetch error:", err);
    }
  }

  return Array.from({ length: 10 }).map((_, i) => ({
    date: `Mar ${i + 1}`,
    spend: Math.floor(Math.random() * 200) + 100,
    revenue: Math.floor(Math.random() * 800) + 300,
  }));
}

export async function getClientLeads() {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);

      if (!error && data && data.length > 0) return data;
    } catch (err) {
      console.error("Leads fetch error:", err);
    }
  }

  return [
    { name: "Arman S.", business_type: "Tech Store", status: "Contacted", created_at: new Date().toISOString() },
    { name: "Lilit M.", business_type: "Beauty Lab", status: "New", created_at: new Date(Date.now() - 86400000).toISOString() },
    { name: "Karen G.", business_type: "SaaS Startup", status: "Closed", created_at: new Date(Date.now() - 172800000).toISOString() },
    { name: "Ani V.", business_type: "Education", status: "New", created_at: new Date(Date.now() - 259200000).toISOString() },
  ];
}

/**
 * Simulates sending a weekly performance report email to the client.
 */
export async function sendWeeklyReport(clientId: string) {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  console.log(`Sending weekly ROI report to client ${clientId}...`);
  // In a real app, integrate Resend, SendGrid, etc. here
  
  return { success: true, message: "Weekly report sent successfully." };
}

/**
 * Calculates projected ROI based on budget and target niche.
 */
export async function calculateProjectedROI(budget: number, niche: string = "personal-brand") {
  const multipliers: Record<string, number> = {
    "e-commerce": 4.5,
    "saas": 3.8,
    "education": 5.2,
    "local-business": 3.1,
    "personal-brand": 6.0
  };

  const multiplier = multipliers[niche] || 4.2;
  const projectedRevenue = budget * multiplier;
  
  return {
    projectedRevenue,
    roi: ((projectedRevenue - budget) / budget) * 100,
    projectedLeads: Math.floor(budget / 12) // Avg $12 per lead
  };
}
