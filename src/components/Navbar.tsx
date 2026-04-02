"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronDown, Menu, X, ArrowRight, LayoutGrid, Trophy, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#services", label: t.common.services, icon: LayoutGrid, hasDropdown: true },
    { href: "#case-studies", label: t.common.success_stories, icon: Trophy },
    { href: "/academy", label: t.common.academy, icon: GraduationCap },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none w-full">
        {/* Solid background to prevent scroll-bleed above the navbar */}
        <div className="w-full h-[22px] bg-white dark:bg-[#1C1C1E] pointer-events-auto transition-colors duration-300" />
        
        <div className="pointer-events-auto bg-white dark:bg-[#1C1C1E] rounded-b-[24px] px-5 xl:px-6 py-3.5 flex items-center justify-between w-full max-w-[calc(100%-32px)] sm:max-w-[calc(100%-64px)] md:max-w-[1000px] xl:max-w-[900px] relative transition-colors duration-300 border-none shadow-[0_8px_32px_rgba(0,0,0,0.10),0_2px_8px_rgba(0,0,0,0.06)]">

          {/* Left Inverted Corner */}
          <svg width="24" height="24" viewBox="0 0 24 24" className="absolute top-0 -left-[23px] text-white dark:text-[#1C1C1E] fill-current pointer-events-none transition-colors duration-300" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 0H0C13.2548 0 24 10.7452 24 24V0Z" />
          </svg>

          {/* Right Inverted Corner */}
          <svg width="24" height="24" viewBox="0 0 24 24" className="absolute top-0 -right-[23px] text-white dark:text-[#1C1C1E] fill-current pointer-events-none transition-colors duration-300" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0H24C10.7452 0 0 10.7452 0 24V0Z" />
          </svg>

          {/* Top Center: Floating Logo */}
          <div className="absolute -top-[14px] left-1/2 -translate-x-1/2 z-[60] flex shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <Sparkles className="text-black dark:text-white w-[18px] h-[18px] group-hover:rotate-12 transition-transform" />
              <span className="text-[17px] font-bold font-inter tracking-tight text-black dark:text-white leading-none whitespace-nowrap">
                YT Growth Lab
              </span>
            </Link>
          </div>

          {/* Left: Navigation Menu */}
          <div className="flex flex-1 justify-start overflow-visible pt-1.5">
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  hasDropdown={link.hasDropdown}
                />
              ))}
            </div>
          </div>

          {/* Right: Action Area */}
          <div className="flex flex-[1.5] lg:flex-1 justify-end pt-1.5">
            <div className="flex items-center justify-end gap-2">

              {/* Language + Theme — grouped in a subtle pill */}
              <div className="hidden md:flex items-center gap-1 bg-black/[0.04] dark:bg-white/[0.06] rounded-full px-1.5 py-1">
                <LanguageSwitcher />
                <div className="w-px h-3.5 bg-black/10 dark:bg-white/10" />
                <ThemeToggle />
              </div>

              {/* Thin vertical divider */}
              <div className="hidden md:block w-px h-4 bg-black/10 dark:bg-white/10 mx-1" />

              {/* Sign in — ghost hover pill */}
              <Link
                href="/login"
                className="hidden md:flex items-center px-3 py-1.5 rounded-full text-[13.5px] font-medium text-black/65 dark:text-white/65 hover:text-black dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.07] transition-all whitespace-nowrap"
              >
                Sign in
              </Link>

              {/* CTA with attention ping */}
              <div className="relative hidden md:flex items-center">
                {/* Expanding ping ring */}
                <span className="absolute inset-0 rounded-[8px] bg-[#f94b4e] opacity-40 animate-ping" />
                <Link
                  href="#audit"
                  className="relative flex items-center gap-1 bg-[#f94b4e] hover:bg-[#e04042] text-white px-3 py-1.5 rounded-[8px] text-[12.5px] font-semibold transition-all duration-200 hover:scale-[1.04] whitespace-nowrap"
                >
                  Start Now!
                  <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
                </Link>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-xl text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all relative z-[60] ml-1"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[45] bg-white dark:bg-black p-6 flex flex-col pt-28 lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-black/5 dark:border-white/5 transition-all text-black dark:text-white"
                  >
                    <span className="text-lg font-bold">{link.label}</span>
                    <ArrowRight className="w-5 h-5 opacity-50" />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto mb-10 flex flex-col gap-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-black/5 dark:border-white/5">
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Controls</span>
                <div className="flex items-center gap-3">
                  <LanguageSwitcher />
                  <ThemeToggle />
                </div>
              </div>

              <Link
                href="#audit"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-[#f94b4e] text-white p-4 rounded-2xl flex items-center justify-center gap-2 text-lg font-bold transition-all hover:scale-[1.02] shadow-[0_4px_14px_rgba(249,75,78,0.39)] hover:shadow-[0_6px_20px_rgba(249,75,78,0.23)]"
              >
                Get Ad Strategy
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, label, hasDropdown }: { href: string; label: string; hasDropdown?: boolean }) {
  return (
    <Link
      href={href}
      className="relative px-2 py-1.5 flex items-center gap-1.5 cursor-pointer group"
    >
      <span className="text-[14.5px] font-medium text-[#4A4B4A] dark:text-[#A0A0A0] group-hover:text-black dark:group-hover:text-white transition-colors selection:bg-transparent tracking-tight whitespace-nowrap">
        {label}
      </span>
      {hasDropdown && (
        <ChevronDown className="w-[14px] h-[14px] text-[#4A4B4A] dark:text-[#A0A0A0] group-hover:text-black dark:group-hover:text-white mt-0.5 transition-colors" />
      )}
    </Link>
  );
}


