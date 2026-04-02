"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: "hy", label: "Հայերեն", flag: "🇦🇲", name: "Armenian" },
    { code: "en", label: "English", flag: "🇺🇸", name: "English" }
  ];

  const currentLang = languages.find(l => l.code === locale) || languages[1];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors group"
      >
        <div className="w-[18px] h-[18px] rounded-full overflow-hidden flex items-center justify-center shrink-0">
          <span className="text-[10px] leading-none">{currentLang.flag}</span>
        </div>
        <span className="text-[13px] font-medium text-[#4A4B4A] dark:text-[#A0A0A0] group-hover:text-black dark:group-hover:text-white hidden sm:inline tracking-wide uppercase transition-colors">
          {locale}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-[#4A4B4A] dark:text-[#A0A0A0] group-hover:text-black dark:group-hover:text-white transition-all duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="absolute top-full right-0 mt-3 w-48 bg-card/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-[60] p-1.5"
          >
            <div className="px-3 py-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest border-b border-white/5 mb-1.5">
              Select Language
            </div>
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setLocale(lang.code as "en" | "hy");
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all relative group ${
                  locale === lang.code 
                    ? "bg-primary/10 text-primary" 
                    : "text-foreground/70 hover:bg-white/5 hover:text-foreground"
                }`}
              >
                <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center bg-muted/50 border border-white/5 shrink-0 group-hover:scale-110 transition-transform">
                  <span className="text-sm leading-none">{lang.flag}</span>
                </div>
                <div className="flex flex-col items-start overflow-hidden">
                  <span className={`font-bold leading-tight ${locale === lang.code ? "text-primary" : "text-foreground"}`}>
                    {lang.label}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-medium truncate w-full">
                    {lang.name}
                  </span>
                </div>
                {locale === lang.code && (
                  <motion.div 
                    layoutId="active-lang"
                    className="ml-auto"
                  >
                    <Check className="w-4 h-4 text-primary" />
                  </motion.div>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
