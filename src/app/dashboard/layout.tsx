import { ClientSidebar } from "@/components/dashboard/ClientSidebar";
import { Youtube, TrendingUp, HelpCircle } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground">
      <ClientSidebar />
      <div className="flex flex-col flex-1 overflow-y-auto">
        <header className="h-20 border-b border-border flex items-center justify-between px-10 bg-card/60 backdrop-blur-2xl sticky top-0 z-10">
          <div className="flex items-center gap-3">
             <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                <Youtube className="w-5 h-5 text-primary" />
             </div>
             <div>
                <h1 className="text-base font-bold font-outfit uppercase tracking-wider text-foreground">Project: Business Growth</h1>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-none">Status: Scaling Campaign</p>
             </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col text-right">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Total ROI</p>
                <p className="text-lg font-bold text-green-500">+385%</p>
             </div>
             <button className="p-3 bg-muted/50 hover:bg-muted border border-border rounded-xl transition-colors">
                <HelpCircle className="w-5 h-5 text-muted-foreground" />
             </button>
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary to-primary/40 border border-primary/40 p-0.5 shadow-lg shadow-primary/20">
                <div className="w-full h-full rounded-[0.9rem] bg-card flex items-center justify-center font-bold text-xs">
                   AD
                </div>
             </div>
          </div>
        </header>
        <main className="p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
