"use client";

import { useState } from "react";
import { BookingCalendar } from "./BookingCalendar";
import { BookingForm } from "./BookingForm";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Camera, Lightbulb, Mic } from "lucide-react";

export function BookingSection() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSelect = (date: Date, slot: string) => {
    setSelectedDate(date);
    setSelectedSlot(slot);
  };

  if (isSuccess) {
    return (
      <section id="booking" className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-12 lg:p-16 rounded-3xl space-y-6"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-3xl font-bold font-outfit">Booking Request Received!</h2>
            <p className="text-muted-foreground text-lg">
              Our studio manager will review your request and confirm your slot within 2 hours. 
              Get your equipment ready!
            </p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="text-primary font-semibold hover:underline"
            >
              Make another booking
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-primary uppercase tracking-widest">Growth Lab Studio</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-outfit">
            Book Our <span className="text-gradient">4K Content Studio</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
            Professional lighting, 4K cameras, and a noise-isolated environment in the heart of Yerevan. 
            Everything you need for a viral video.
          </p>
        </div>

        <BookingCalendar onSelect={handleSelect} />

        <AnimatePresence>
          {selectedDate && selectedSlot && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <BookingForm 
                selectedDate={selectedDate} 
                selectedSlot={selectedSlot} 
                onSuccess={() => setIsSuccess(true)} 
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "4K Production", desc: "Dual Sony A7IV setup with G-Master lenses.", icon: Camera },
             { title: "Smart Lighting", desc: "Aputure 600d & RGB nanlites for cinematic look.", icon: Lightbulb },
             { title: "Audio Mastery", desc: "Shure SM7B microphones with Rodecaster Pro II.", icon: Mic },
           ].map((feature, i) => (
             <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card/50">
               <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
               </div>
               <h4 className="font-bold mb-2">{feature.title}</h4>
               <p className="text-sm text-muted-foreground">{feature.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
