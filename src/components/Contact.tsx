"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, Phone, Send, Sparkles, Loader2 } from "lucide-react";
import { useState } from "react";
import { submitLead } from "@/app/actions/leads";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    
    try {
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

  if (isDone) {
    return (
      <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <div className="glass-panel rounded-3xl p-12 lg:p-16 max-w-2xl mx-auto space-y-6">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold font-outfit">Consultation Requested!</h2>
            <p className="text-muted-foreground text-lg">Thank you for reaching out. A growth specialist from YouTube Growth Lab Armenia will contact you within 24 hours.</p>
            <button 
              onClick={() => setIsDone(false)}
              className="text-primary font-semibold hover:underline"
            >
              Send another message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative glass-panel rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="p-8 sm:p-12 lg:p-16 bg-primary/5 border-r border-border">
              <h2 className="text-3xl font-bold font-outfit mb-6">Let's Build Your <span className="text-gradient">Empire</span></h2>
              <p className="text-lg text-muted-foreground mb-12">
                Ready to take your channel to the next level? Book a free discovery call and let's discuss your growth strategy.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email Us</p>
                    <p className="text-muted-foreground">hello@yt-growthlab.am</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Call Us</p>
                    <p className="text-muted-foreground">+374 (00) 00-00-00</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Visit Our Studio</p>
                    <p className="text-muted-foreground">Yerevan, Armenia (Coming Soon)</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 p-6 rounded-2xl bg-primary/10 border border-primary/20">
                 <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span>MVP Special</span>
                 </div>
                 <p className="text-sm text-muted-foreground">The first 5 businesses this month get a free 30-minute content audit.</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-8 sm:p-12 lg:p-16 bg-background/50 backdrop-blur-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground ml-1">Full Name</label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Hassan ..."
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground ml-1">Email Address</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="hassan@example.com"
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">Business / Channel Type</label>
                  <select 
                    name="businessType"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none"
                  >
                    <option value="">Select an option</option>
                    <option value="creator">Individual Creator</option>
                    <option value="business">E-commerce / Business</option>
                    <option value="brand">Personal Brand</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">Your Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your goals..."
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Book My Free Consultation
                    </>
                  )}
                </motion.button>
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
