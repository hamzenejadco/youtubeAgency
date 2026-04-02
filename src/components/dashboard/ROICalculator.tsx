"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Send, DollarSign, TrendingUp, Users, Target, CheckCircle } from "lucide-react";
import { calculateProjectedROI, sendWeeklyReport } from "@/app/actions/dashboard";

export function ROICalculator() {
  const [budget, setBudget] = useState(1000);
  const [niche, setNiche] = useState("personal-brand");
  const [projection, setProjection] = useState<any>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleCalculate = async () => {
    const res = await calculateProjectedROI(budget, niche);
    setProjection(res);
  };

  const handleSendReport = async () => {
    setSending(true);
    await sendWeeklyReport("CLIENT-001");
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Input Section */}
      <div className="glass-panel p-8 rounded-[2.5rem] border border-border bg-card/10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
             <Calculator className="w-5 h-5 text-primary" />
          </div>
          <div>
             <h3 className="text-xl font-bold text-white">Scaling Estimator</h3>
             <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Plan your next campaign</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 block">Monthly Ad Budget ($)</label>
            <input 
              type="range" 
              min="500" 
              max="10000" 
              step="500"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-primary h-2 bg-white/5 rounded-full appearance-none cursor-pointer"
            />
            <div className="flex justify-between mt-2 font-mono text-xs text-white/50">
               <span>$500</span>
               <span className="text-primary font-bold text-lg">${budget.toLocaleString()}</span>
               <span>$10,000+</span>
            </div>
          </div>

          <div>
             <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 block">Business Niche</label>
             <div className="grid grid-cols-2 gap-2">
                {["personal-brand", "e-commerce", "saas", "education", "local-business"].map((n) => (
                   <button 
                      key={n}
                      onClick={() => setNiche(n)}
                      className={`px-4 py-2 rounded-xl border text-[10px] font-bold uppercase transition-all ${
                         niche === n ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(225,29,72,0.2)]" : "border-border bg-white/5 text-muted-foreground hover:bg-white/10"
                      }`}
                   >
                      {n.replace("-", " ")}
                   </button>
                ))}
             </div>
          </div>

          <button 
            onClick={handleCalculate}
            className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
          >
            <TrendingUp className="w-5 h-5" />
            Calculate Projection
          </button>
        </div>
      </div>

      {/* Projection Display */}
      <AnimatePresence mode="wait">
         {projection ? (
            <motion.div 
               key="projection"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="glass-panel p-8 rounded-[2.5rem] border border-primary/20 bg-primary/5 flex flex-col justify-between"
            >
               <div>
                  <h4 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-6">Projected Scaling Potential</h4>
                  <div className="grid gap-6">
                     <div className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                           <DollarSign className="w-5 h-5 text-green-500" />
                           <span className="text-sm font-medium text-muted-foreground">Estimated Revenue</span>
                        </div>
                        <span className="text-xl font-bold text-white font-outfit">+${projection.projectedRevenue.toLocaleString()}</span>
                     </div>
                     <div className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                           <TrendingUp className="w-5 h-5 text-blue-500" />
                           <span className="text-sm font-medium text-muted-foreground">Projected ROI</span>
                        </div>
                        <span className="text-xl font-bold text-white font-outfit">{projection.roi.toFixed(0)}%</span>
                     </div>
                     <div className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-3">
                           <Users className="w-5 h-5 text-purple-500" />
                           <span className="text-sm font-medium text-muted-foreground">Est. High-Value Leads</span>
                        </div>
                        <span className="text-xl font-bold text-white font-outfit">{projection.projectedLeads}</span>
                     </div>
                  </div>
               </div>

               <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground leading-relaxed italic">
                     <Target className="w-4 h-4 text-primary shrink-0" />
                     Forecasts and ROI calculations are based on Armenia market averages and our current agency benchmarks.
                  </div>
                  <button 
                    onClick={handleSendReport}
                    disabled={sending || sent}
                    className="w-full py-4 border border-white/10 hover:bg-white/5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-3"
                  >
                    {sending ? (
                       <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    ) : sent ? (
                       <>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-green-500">Report Sent to Email</span>
                       </>
                    ) : (
                       <>
                        <Send className="w-5 h-5 opacity-60" />
                        Send PDF Forecast to Email
                       </>
                    )}
                  </button>
               </div>
            </motion.div>
         ) : (
            <div className="glass-panel p-8 rounded-[2.5rem] border border-dashed border-white/10 flex flex-col items-center justify-center text-center space-y-4 opacity-50">
               <Calculator className="w-12 h-12 text-muted-foreground opacity-20" />
               <p className="text-sm text-muted-foreground max-w-[200px]">Enter your budget and niche to see your projected growth metrics.</p>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
}
