"use client";

import { motion } from "framer-motion";
import { Send, User, Mail, MessageSquare, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { submitBooking } from "@/app/actions/bookings";
import { format } from "date-fns";

interface BookingFormProps {
  selectedDate: Date;
  selectedSlot: string;
  onSuccess: () => void;
}

export function BookingForm({ selectedDate, selectedSlot, onSuccess }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.append("date", selectedDate.toISOString());
    formData.append("slot", selectedSlot);

    try {
      const result = await submitBooking(formData);
      if (result.success) {
        onSuccess();
      } else {
        setError(result.error || "Failed to book. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 rounded-3xl bg-card border border-border max-w-2xl mx-auto mt-12"
    >
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
        <div>
          <h3 className="text-xl font-bold font-outfit uppercase tracking-wider text-primary">Finalize Booking</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {format(selectedDate, "MMMM do, yyyy")} @ {selectedSlot}
          </p>
        </div>
        <div className="p-3 bg-primary/10 rounded-xl">
           <CheckCircle2 className="w-6 h-6 text-primary" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                name="name"
                type="text"
                required
                placeholder="Hassan ..."
                className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                name="email"
                type="email"
                required
                placeholder="hassan@example.com"
                className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground ml-1">Studio Notes / Equipment Needs</label>
          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-muted-foreground" />
            <textarea
              name="notes"
              rows={3}
              placeholder="e.g. Need green screen, borrowing Sony A7IV..."
              className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Confirm Studio Reservation
            </>
          )}
        </button>
        {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}
      </form>
    </motion.div>
  );
}
