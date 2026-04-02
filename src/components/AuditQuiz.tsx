"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { submitLead } from "@/app/actions/leads";

const STEPS = [
  {
    id: "platform",
    title: "What is your primary goal?",
    options: [
      { id: "brand", label: "Build a Personal Brand", icon: "👤" },
      { id: "business", label: "Generate Leads for Business", icon: "💼" },
      { id: "revenue", label: "Direct Ad Revenue / Sponsors", icon: "💰" },
    ],
  },
  {
    id: "status",
    title: "Current Channel Status?",
    options: [
      { id: "new", label: "Haven't started yet", icon: "🚀" },
      { id: "growing", label: "0 - 1,000 subscribers", icon: "🌱" },
      { id: "scaling", label: "1,000+ subscribers", icon: "🔥" },
    ],
  },
  {
    id: "niche",
    title: "What is your niche?",
    options: [
      { id: "tech", label: "Tech & Education", icon: "💻" },
      { id: "vlog", label: "Lifestyle & Vlogging", icon: "📸" },
      { id: "finance", label: "Finance & Business", icon: "📈" },
      { id: "other", label: "Other", icon: "✨" },
    ],
  },
];

export function AuditQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelect = async (optionId: string) => {
    const stepId = STEPS[currentStep].id;
    const newAnswers = { ...answers, [stepId]: optionId };
    setAnswers(newAnswers);
    
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      await handleSubmit(newAnswers);
    }
  };

  const handleSubmit = async (finalAnswers: Record<string, string>) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const formData = new FormData();
      formData.append("name", "Quiz User"); // Default for quiz
      formData.append("email", "quiz@user.am"); // Placeholder until we add a final step
      formData.append("businessType", finalAnswers.platform || "unknown");
      formData.append("message", "Generated from YouTube Audit Quiz");
      formData.append("audit_results", JSON.stringify(finalAnswers));

      const result = await submitLead(formData);
      
      if (result.success) {
        setIsDone(true);
      } else {
        setError(result.error || "Failed to submit. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="audit" className="py-24 bg-muted/40 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-outfit mb-4">Start Your <span className="text-gradient">Channel Audit</span></h2>
          <p className="text-muted-foreground">Answer 3 quick questions to get a personalized growth roadmap.</p>
        </div>

        <div className="glass-panel rounded-3xl p-8 sm:p-12 min-h-[400px] flex flex-col justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSubmitting && !isDone && (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <div className="mb-8 flex justify-between items-center text-xs font-mono uppercase tracking-widest text-primary">
                  <span>Step {currentStep + 1} of {STEPS.length}</span>
                  <div className="flex gap-1.5">
                    {STEPS.map((_, i) => (
                      <div key={i} className={`h-1.5 w-10 rounded-full transition-all duration-500 ${i <= currentStep ? "bg-primary shadow-[0_0_8px_var(--primary)]" : "bg-muted"}`} />
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl font-semibold mb-8">{STEPS[currentStep].title}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {STEPS[currentStep].options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleSelect(option.id)}
                      className="group p-6 rounded-2xl bg-background border border-border hover:border-primary hover:bg-primary/5 transition-all text-left flex flex-col gap-4 relative overflow-hidden"
                    >
                       <span className="text-3xl">{option.icon}</span>
                       <span className="font-medium group-hover:text-primary transition-colors">{option.label}</span>
                       <ChevronRight className="absolute right-4 bottom-4 w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-primary" />
                    </button>
                  ))}
                </div>
                {error && <p className="mt-6 text-red-500 text-sm text-center">{error}</p>}
              </motion.div>
            )}

            {isSubmitting && (
              <motion.div
                key="submitting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center space-y-6"
              >
                <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
                <h3 className="text-xl font-medium">Analyzing your potential...</h3>
                <p className="text-muted-foreground">Our "Growth Lab" engine is calculating your niche dynamics.</p>
              </motion.div>
            )}

            {isDone && (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Audit Complete!</h3>
                  <p className="text-muted-foreground">We've identified a 450% growth potential for your niche.</p>
                </div>
                
                <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20 max-w-md mx-auto">
                  <p className="text-sm font-medium mb-4">Book your free strategy call to unlock the full 12-page PDF roadmap.</p>
                  <a href="#contact" className="inline-flex w-full justify-center items-center gap-2 bg-primary text-white font-semibold py-3 rounded-xl hover:bg-primary/90 transition-all">
                    Schedule Free Consultation
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
