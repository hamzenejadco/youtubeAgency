"use client";

import { motion } from "framer-motion";
import { Youtube, TrendingUp, Video, ArrowRight } from "lucide-react";
import { AuditQuiz } from "@/components/AuditQuiz";
import { Services } from "@/components/Services";
import { SuccessStories } from "@/components/SuccessStories";
import { Footer } from "@/components/Footer";
import { BookingSection } from "@/components/BookingSection";
import { AffiliateSection } from "@/components/AffiliateSection";

/* ─── Fonts ───────────────────────────────────── */
const FD = "var(--font-merienda), cursive";
const FB = "var(--font-inter),   system-ui, sans-serif";

/* ─── Headline words ──────────────────────────── */
const LINE1 = ["Scale", "Your", "Revenue"];
const LINE2 = ["with", "High-ROI", "YouTube", "Ads"];

/* ─── Animation variants ──────────────────────── */
const mkContainer = (delay: number) => ({
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: delay } },
});

const wordIn = {
  hidden:  { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

/* ─── Ticker data ─────────────────────────────── */
const STATS = [
  { label: "Ad Spend Managed",  metric: "$4.2M+",  desc: "Profitably spent across campaigns"    },
  { label: "Revenue Generated", metric: "$12M+",   desc: "Directly attributed to our ads"       },
  { label: "Client Avg. ROI",   metric: "385%",    desc: "Return on every dollar invested"      },
  { label: "Leads Delivered",   metric: "18,000+", desc: "High-intent leads for our clients"    },
  { label: "Channels Scaled",   metric: "120+",    desc: "Businesses grown with YouTube ads"    },
  { label: "Avg. Watch Time",   metric: "72%",     desc: "Retention across all client creatives"},
];
const TICKER = [...STATS, ...STATS, ...STATS];

export default function HomeClient() {
  return (
    <div className="relative isolate bg-white dark:bg-[#1C1C1E] -mt-20 pt-4 px-4 md:px-8 lg:px-12 pb-4 z-10">

      {/* ─── HERO ──────────────────────────────────
          Compact: min-h reduced, padding tightened
      ─────────────────────────────────────────── */}
      <div className="relative rounded-[28px] overflow-hidden min-h-[62vh] flex flex-col items-center justify-center pt-[110px] pb-32 md:pb-36 px-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.28)] z-0">

        {/* BG */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f94b4e] via-[#c8222a] to-[#620608]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black_45%,transparent_100%)]" />

        {/* Soft ambient blobs */}
        <motion.div
          animate={{ scale: [1, 1.09, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/4 -left-[8%] w-[52%] h-[52%] rounded-full bg-[#ff5a5a]/20 blur-[80px] pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.11, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute -top-[10%] -right-[8%] w-[44%] h-[44%] rounded-full bg-[#ff3f3f]/18 blur-[100px] pointer-events-none"
        />

        {/* Content */}
        <div className="relative z-40 max-w-3xl mx-auto flex flex-col items-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-[7px] w-[7px] rounded-full bg-white/60 animate-dot-pulse" />
            <span
              className="uppercase text-white/75"
              style={{ fontFamily: FB, fontWeight: 600, fontSize: "10.5px", letterSpacing: "0.2em" }}
            >
              YouTube Ads Agency
            </span>
          </motion.div>

          {/* ── HEADLINE ───────────────────────────────
              Barlow 800, clamp 32→56px  (was 42→86px)
              Word-level spring entrance + hover lift
          ──────────────────────────────────────────── */}
          <h1
            aria-label="Scale Your Revenue with High-ROI YouTube Ads"
            className="flex flex-col items-center"
            style={{ gap: "0.06em" }}
          >
            {/* Line 1 */}
            <motion.div
              variants={mkContainer(0.2)}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap justify-center"
              style={{ gap: "0.25em" }}
            >
              {LINE1.map((w) => (
                <motion.span
                  key={w}
                  variants={wordIn}
                  whileHover={{ y: -4, transition: { duration: 0.16, ease: "easeOut" } }}
                  style={{
                    fontFamily: FD,
                    fontWeight: 800,
                    fontSize: "clamp(32px, 4.8vw, 56px)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.025em",
                    color: "#ffffff",
                    display: "inline-block",
                    cursor: "default",
                    userSelect: "none",
                  }}
                >
                  {w}
                </motion.span>
              ))}
            </motion.div>

            {/* Line 2 */}
            <motion.div
              variants={mkContainer(0.46)}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap justify-center"
              style={{ gap: "0.25em" }}
            >
              {LINE2.map((w) => (
                <motion.span
                  key={w}
                  variants={wordIn}
                  whileHover={{ y: -4, transition: { duration: 0.16, ease: "easeOut" } }}
                  style={{
                    fontFamily: FD,
                    fontWeight: 800,
                    fontSize: "clamp(32px, 4.8vw, 56px)",
                    lineHeight: 1.08,
                    letterSpacing: "-0.025em",
                    color: "#ffffff",
                    display: "inline-block",
                    cursor: "default",
                    userSelect: "none",
                  }}
                >
                  {w}
                </motion.span>
              ))}
            </motion.div>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: FB, fontWeight: 400 }}
            className="mt-6 max-w-[490px] text-[15px] sm:text-[16.5px] leading-[1.78] text-white/62 tracking-[0.004em]"
          >
            We build, launch, and scale hyper-profitable YouTube ad campaigns
            that drive consistent sales and high-quality leads for your business.
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.84, duration: 0.4, ease: "easeOut" }}
            className="mt-5 h-px w-8 bg-white/20 origin-center"
          />

          {/* CTA pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex w-full max-w-[440px] items-center gap-1.5 p-[4px] bg-white rounded-full shadow-[0_10px_32px_rgba(0,0,0,0.2)] ring-[2px] ring-white/10"
          >
            <div className="flex-1 min-w-0 px-3.5 flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <input
                type="url"
                placeholder="Enter your website URL"
                style={{ fontFamily: FB }}
                className="w-full min-w-0 bg-transparent border-none focus:outline-none text-gray-800 placeholder-gray-400 text-[13.5px] font-medium"
              />
            </div>
            <motion.a
              href="#audit"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: "13px", letterSpacing: "0.01em" }}
              className="shrink-0 flex items-center gap-1.5 rounded-full bg-[#f6d045] hover:bg-[#efc21f] px-4 py-[10px] text-black transition-colors duration-200"
            >
              Get Free Strategy
              <ArrowRight className="w-[13px] h-[13px]" strokeWidth={2.5} />
            </motion.a>
          </motion.div>
        </div>

        {/* ─── TICKER ───────────────────────────────── */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <div className="absolute inset-0 bg-gradient-to-t from-[#3e0507]/88 via-[#470708]/50 to-transparent pointer-events-none" />
          <div className="relative w-full overflow-hidden py-4">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#3c0507] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#3c0507] to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex items-stretch gap-2.5 pl-3 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ ease: "linear", duration: 38, repeat: Infinity }}
            >
              {TICKER.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -4,
                    backgroundColor: "rgba(255,255,255,0.11)",
                    borderColor: "rgba(255,255,255,0.2)",
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  className="flex-shrink-0 w-[175px] md:w-[195px] rounded-[12px] bg-white/[0.07] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm cursor-default"
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span
                      className="text-white/38 uppercase"
                      style={{ fontFamily: FB, fontSize: "8.5px", fontWeight: 600, letterSpacing: "0.16em" }}
                    >
                      {item.label}
                    </span>
                    <span className="h-[5px] w-[5px] rounded-full bg-white/35 animate-dot-pulse" />
                  </div>
                  <div
                    className="mb-0.5"
                    style={{ fontFamily: FD, fontWeight: 800, fontSize: "20px", letterSpacing: "-0.025em", color: "#fff" }}
                  >
                    {item.metric}
                  </div>
                  <div style={{ fontFamily: FB, fontSize: "10px", color: "rgba(255,255,255,0.45)", lineHeight: 1.4 }}>
                    {item.desc}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ─── STATS ──────────────────────────────── */}
      <div className="py-16 sm:py-24 bg-background relative z-10">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <dl className="grid grid-cols-1 gap-x-6 gap-y-10 text-center lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-border/40">
            {[
              { id: 1, name: "Managed Ad Spend",  value: "$4.2M+", icon: Youtube    },
              { id: 2, name: "Avg. Client ROI",   value: "385%",   icon: TrendingUp },
              { id: 3, name: "Revenue Generated", value: "$12M+",  icon: Video      },
            ].map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3, transition: { duration: 0.18, ease: "easeOut" } }}
                className="mx-auto flex w-full max-w-xs flex-col gap-y-3 pt-8 lg:pt-0 cursor-default"
              >
                <dt
                  className="flex items-center justify-center gap-2 text-muted-foreground"
                  style={{ fontFamily: FB, fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}
                >
                  <stat.icon className="w-4 h-4 text-[#f94b4e]" />
                  {stat.name}
                </dt>
                <motion.dd
                  whileHover={{ scale: 1.04, transition: { duration: 0.18 } }}
                  className="order-first text-foreground"
                  style={{ fontFamily: FD, fontWeight: 800, fontSize: "clamp(42px, 5vw, 60px)", lineHeight: 1.0, letterSpacing: "-0.03em" }}
                >
                  {stat.value}
                </motion.dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      <Services />
      <SuccessStories />
      <BookingSection />
      <AffiliateSection />
      <AuditQuiz />
      <Footer />
    </div>
  );
}
