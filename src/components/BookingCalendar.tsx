"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Calendar as CalendarIcon,
  Sparkles 
} from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, eachDayOfInterval } from "date-fns";

const TIME_SLOTS = [
  "10:00 AM", "11:00 AM", "12:00 PM", 
  "01:00 PM", "02:00 PM", "03:00 PM", 
  "04:00 PM", "05:00 PM", "06:00 PM", 
  "07:00 PM", "08:00 PM"
];

interface BookingCalendarProps {
  onSelect: (date: Date, slot: string) => void;
}

export function BookingCalendar({ onSelect }: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold font-outfit uppercase tracking-wider text-primary flex items-center gap-2">
          <CalendarIcon className="w-5 h-5" />
          {format(currentMonth, "MMMM yyyy")}
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-2 rounded-xl hover:bg-primary/10 border border-border transition-colors text-muted-foreground hover:text-primary"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 rounded-xl hover:bg-primary/10 border border-border transition-colors text-muted-foreground hover:text-primary"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return (
      <div className="grid grid-cols-7 mb-4">
        {days.map((day) => (
          <div key={day} className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest py-2">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const currentDay = day;
        const isSelected = selectedDate && isSameDay(currentDay, selectedDate);
        const isCurrentMonth = isSameMonth(currentDay, monthStart);
        const isPast = currentDay < new Date() && !isSameDay(currentDay, new Date());

        days.push(
          <button
            key={day.toString()}
            disabled={isPast || !isCurrentMonth}
            onClick={() => {
              setSelectedDate(currentDay);
              setSelectedSlot(null);
            }}
            className={`relative p-4 text-sm font-medium transition-all rounded-2xl group ${
              !isCurrentMonth ? "text-muted-foreground/30 pointer-events-none" :
              isPast ? "text-muted-foreground/30 pointer-events-none" :
              isSelected ? "bg-primary text-white shadow-lg shadow-primary/30" :
              "hover:bg-primary/10 text-foreground hover:text-primary"
            }`}
          >
            <span>{format(currentDay, "d")}</span>
            {isSameDay(currentDay, new Date()) && !isSelected && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
            )}
          </button>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-2" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="space-y-2">{rows}</div>;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
      {/* Calendar Section */}
      <div className="glass-panel p-8 rounded-3xl bg-card border border-border">
        {renderHeader()}
        {renderDays()}
        {renderCells()}
      </div>

      {/* Slots Section */}
      <div className="flex flex-col">
        <AnimatePresence mode="wait">
          {selectedDate ? (
            <motion.div
              key="slots"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-panel p-8 rounded-3xl bg-card border border-border h-full flex flex-col"
            >
              <div className="mb-8">
                <h3 className="text-xl font-bold font-outfit uppercase tracking-wider text-primary flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Select Time Slot
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Available slots for {format(selectedDate, "EEEE, MMMM do")}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => {
                      setSelectedSlot(slot);
                      onSelect(selectedDate, slot);
                    }}
                    className={`p-3 rounded-xl text-sm font-semibold transition-all border ${
                      selectedSlot === slot 
                        ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                        : "bg-background border-border hover:border-primary/50 text-foreground hover:text-primary"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-border">
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <div className="flex items-center gap-2 text-primary font-bold text-sm mb-1 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    Studio Policy
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Bookings include 15 minutes of setup time and access to 4K lighting rigs. 
                    Please arrive 10 minutes early.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-panel p-8 rounded-3xl bg-card border border-border h-full flex flex-col items-center justify-center text-center text-muted-foreground"
            >
              <CalendarIcon className="w-12 h-12 mb-4 opacity-20" />
              <p className="font-medium">Select a date to view available time slots.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
