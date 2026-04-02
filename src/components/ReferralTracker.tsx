"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { setReferralCookie } from "@/app/actions/referral";
import { motion, AnimatePresence } from "framer-motion";
import { Users, X } from "lucide-react";

/**
 * Invisible component that listens for ?ref=XXX in the URL
 * and persists it to a cookie for later lead attribution.
 * Now also shows a small confirmation notification.
 */
export function ReferralTracker() {
  const searchParams = useSearchParams();
  const refCode = searchParams.get("ref");
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (refCode) {
      setReferralCookie(refCode);
      setShowNotification(true);
      // Hide after 6 seconds
      const timer = setTimeout(() => setShowNotification(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [refCode]);

  return (
    <AnimatePresence>
      {showNotification && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 50, x: "-50%" }}
          className="fixed bottom-8 left-1/2 z-[100] w-[90%] max-w-sm"
        >
          <div className="glass-panel p-4 rounded-2xl flex items-center justify-between border-primary/30 shadow-2xl shadow-primary/20 backdrop-blur-xl bg-background/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-wider">Referral Active</p>
                <p className="text-sm font-medium text-foreground">Welcome! Your discount is applied.</p>
              </div>
            </div>
            <button 
              onClick={() => setShowNotification(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
