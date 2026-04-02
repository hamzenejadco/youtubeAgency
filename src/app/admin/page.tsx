export const unstable_instant = { prefetch: 'static' };
import { 
  Users, 
  TrendingUp, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight,
  TrendingDown
} from "lucide-react";

const STATS = [
  { label: "Total Leads", value: "128", change: "+12%", up: true, icon: Users },
  { label: "Conversion Rate", value: "4.2%", change: "+2.1%", up: true, icon: TrendingUp },
  { label: "Active Audits", value: "34", change: "-5%", up: false, icon: Search },
];

export default function AdminOverview() {
  return (
    <div className="space-y-8 max-w-7xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Dashboard Overview</h2>
          <p className="text-muted-foreground">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-primary/20">
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {STATS.map((stat) => (
          <div key={stat.label} className="glass-panel p-6 rounded-3xl bg-card border border-border">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${stat.up ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-4xl font-bold mt-1 font-outfit">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="glass-panel p-8 rounded-3xl bg-card border border-border h-80 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
               <TrendingUp className="text-muted-foreground" />
            </div>
            <h4 className="font-bold mb-2">Lead Traffic Chart</h4>
            <p className="text-sm text-muted-foreground max-w-xs">Connecting to dynamic data once Supabase is fully configured.</p>
         </div>
         <div className="glass-panel p-8 rounded-3xl bg-card border border-border h-80 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
               <Users className="text-muted-foreground" />
            </div>
            <h4 className="font-bold mb-2">Audience Demographics</h4>
            <p className="text-sm text-muted-foreground max-w-xs">AI-powered insights will be displayed here.</p>
         </div>
      </div>
    </div>
  );
}
