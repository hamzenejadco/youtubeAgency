"use client";

import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target, 
  ShieldCheck, 
  ArrowUpRight,
  Youtube,
  BarChart3
} from "lucide-react";

import { ROICalculator } from "@/components/dashboard/ROICalculator";

interface DashboardClientProps {
  stats: any;
  growth: any[];
  recentLeads: any[];
}

export function DashboardClient({ stats, growth, recentLeads }: DashboardClientProps) {
  const cards = [
    { label: "Total Ad Spend", value: `$${stats.ad_spend.toLocaleString()}`, icon: DollarSign, trend: stats.trend?.spend || "+10%", color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Revenue Generated", value: `$${stats.revenue.toLocaleString()}`, icon: TrendingUp, trend: stats.trend?.revenue || "+15%", color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Active Leads", value: stats.leads.toString(), icon: Users, trend: stats.trend?.leads || "+2", color: "text-red-500", bg: "bg-red-500/10" },
    { label: "Avg. CPC", value: `$${stats.avg_cpc}`, icon: Target, trend: "-12%", color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 text-foreground">
        <div>
          <h2 className="text-3xl font-bold font-outfit text-foreground">ROI Overview</h2>
          <p className="text-muted-foreground mt-1">Live performance tracking for your YouTube campaigns.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-5 py-2.5 rounded-xl border border-border bg-card/50 text-sm font-semibold hover:bg-card transition-all">Download PDF Report</button>
           <button className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">Request Scaling Audit</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 rounded-3xl border border-border bg-card/40 hover:border-primary/30 transition-colors group"
          >
            <div className="flex items-center justify-between mb-4">
               <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center border border-white/5`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
               </div>
               <span className={`text-[10px] font-bold px-2 py-1 rounded-full bg-white/5 border border-white/10 ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-primary'}`}>
                  {stat.trend}
               </span>
            </div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold text-foreground mt-1 font-outfit">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 glass-panel p-8 rounded-[2.5rem] border border-border bg-card/20 flex flex-col justify-between min-h-[400px]">
            <div className="flex justify-between items-start">
               <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">Growth Forecast</h3>
                  <p className="text-sm text-muted-foreground">Ad Spend vs. Revenue Generation (Trend)</p>
               </div>
               <div className="flex gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase"><div className="w-2 h-2 rounded-full bg-primary" /> Spend</div>
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase ml-4"><div className="w-2 h-2 rounded-full bg-green-500" /> Revenue</div>
               </div>
            </div>
            
            <div className="h-64 flex items-end gap-3 px-4 mt-8 pb-4 border-b border-border">
               {growth.map((day: any, i: number) => (
                  <div key={i} className="flex-1 flex flex-col justify-end gap-1.5 h-full group relative">
                     <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${(day.spend / 300) * 100}%` }}
                        transition={{ delay: i * 0.05, duration: 1 }}
                        className="w-full bg-primary rounded-t-lg opacity-20"
                     />
                     <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${(day.revenue / 1200) * 100}%` }}
                        transition={{ delay: i * 0.05 + 0.3, duration: 1 }}
                        className="w-full bg-gradient-to-t from-green-500/40 to-green-500 rounded-t-lg shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                     />
                     <div className="absolute -bottom-6 left-0 right-0 text-[8px] font-bold text-center opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap overflow-hidden">
                        {day.date}
                     </div>
                  </div>
               ))}
            </div>
            
            <div className="flex justify-between px-4 mt-6 text-[10px] font-bold text-muted-foreground uppercase tracking-widest pt-4">
               <span>Period Start</span>
               <span>Mid Period</span>
               <span>Real-time</span>
            </div>
         </div>

         <div className="glass-panel p-8 rounded-[2.5rem] border-primary/20 bg-primary/5 relative overflow-hidden flex flex-col">
            <div className="relative z-10 text-foreground">
               <h3 className="text-xl font-bold text-foreground mb-6 uppercase tracking-widest">Campaign Health</h3>
               <div className="space-y-8">
                  {[
                     { label: "Targeting Accuracy", value: 94, color: "bg-blue-500" },
                     { label: "Video CTR", value: stats.avg_cpc < 1 ? 2.4 : 1.8, color: "bg-primary", max: 5 },
                     { label: "Conversion Rate", value: 14.2, color: "bg-green-500", max: 20 },
                  ].map((metric, i) => (
                     <div key={i} className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground px-1">
                           <span>{metric.label}</span>
                           <span className="text-foreground">{metric.value}{metric.label.includes('CTR') || metric.label.includes('Rate') ? '%' : ''}</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5 p-0.5">
                           <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${(metric.value / (metric.max || 100)) * 100}%` }}
                              transition={{ duration: 1.5, ease: "easeOut" }}
                              className={`h-full ${metric.color} rounded-full shadow-[0_0_10px_currentColor]`}
                           />
                        </div>
                     </div>
                  ))}
               </div>
               
               <div className="mt-12 p-6 rounded-3xl bg-black/40 border border-white/5">
                  <div className="flex items-center gap-3 mb-4">
                     <ShieldCheck className="w-5 h-5 text-primary" />
                     <p className="text-sm font-bold text-foreground">Expert Management</p>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                     Your campaigns are actively managed by specialists in Armenia. AI optimization is active for real-time bid adjustments.
                  </p>
               </div>
            </div>
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
         </div>
      </div>
      
      {/* Scaling Projections */}
      <div className="space-y-6 pt-10">
         <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold text-foreground font-outfit uppercase tracking-wider">Scaling Tools</h3>
            <p className="text-sm text-muted-foreground">Estimate your growth for next month.</p>
         </div>
         <ROICalculator />
      </div>

      {/* Recent Leads Section */}
      <div className="glass-panel p-8 rounded-[2.5rem] border border-border bg-card/10">
         <h3 className="text-xl font-bold text-foreground mb-6 font-outfit">Recent Campaign Leads</h3>
         <div className="grid gap-4">
            {recentLeads.map((lead: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {lead.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{lead.name}</h4>
                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">{lead.business_type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-foreground mb-1">Status: {lead.status}</p>
                  <p className="text-[10px] text-muted-foreground font-mono">{new Date(lead.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
