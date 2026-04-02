/**
 * AI Lead Analysis Utility
 * Categorizes leads based on keywords and intent.
 * In a production environment, this would call an LLM (e.g. GPT-4).
 */
export function analyzeLead(message: string, businessType: string, auditResults: any = null) {
  let score = 0;
  let category = "Casual Inquiry";
  let reasons: string[] = [];

  const text = (message + " " + businessType).toLowerCase();

  // 1. Check for Agency Intent (High Value)
  if (text.includes("scale") || text.includes("growth") || text.includes("hiring") || text.includes("agency")) {
    score += 40;
    reasons.push("Explicit growth/agency intent detected.");
  }

  if (text.includes("e-commerce") || text.includes("brand") || text.includes("company") || text.includes("startup")) {
    score += 20;
    reasons.push("B2B/Commercial business type.");
  }

  // 2. Check for Academy Intent
  if (text.includes("learn") || text.includes("course") || text.includes("student") || text.includes("start") || text.includes("how to")) {
    score += 15;
    category = "Potential Student";
    reasons.push("Educational inquiry detected.");
  }

  // 3. High Subscriber/View counts (from Audit)
  if (auditResults) {
    if (auditResults.subscribers === "100k+") score += 30;
    else if (auditResults.subscribers === "10k-100k") score += 15;
    
    if (auditResults.frequency === "Daily") score += 10;
  }

  // Final Categorization
  if (score >= 60) category = "High-Value Agency Lead";
  else if (score >= 30 && category !== "Potential Student") category = "Qualified Prospect";

  return {
    score: Math.min(score, 100),
    category,
    reasoning: reasons.join(" ") || "General interest in YouTube growth."
  };
}
