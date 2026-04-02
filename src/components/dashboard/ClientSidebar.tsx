"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  ShieldCheck,
  ChevronRight,
  Youtube
} from "lucide-react";

const CLIENT_MENU = [
  { icon: TrendingUp, label: "ROI Overview", href: "/dashboard" },
  { icon: Youtube, label: "Ad Performance", href: "/dashboard/ads" },
  { icon: Users, label: "My Leads", href: "/dashboard/leads" },
  { icon: FileText, label: "Monthly Reports", href: "/dashboard/reports" },
  { icon: Settings, label: "Account Settings", href: "/dashboard/settings" },
];

export function ClientSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2 group text-primary">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:rotate-6 transition-transform shadow-lg shadow-primary/20">
            <ShieldCheck className="text-white w-5 h-5" />
          </div>
          <span className="font-bold font-outfit tracking-tight text-foreground">ROI Portal</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto mt-4">
        {CLIENT_MENU.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between p-3 rounded-xl transition-all group ${
                isActive ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-primary/5 text-muted-foreground hover:text-primary"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-hover:translate-x-1"}`} />
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Link 
          href="/"
          className="flex items-center gap-3 w-full p-3 text-muted-foreground hover:text-red-500 hover:bg-red-500/5 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Exit Portal</span>
        </Link>
      </div>
    </aside>
  );
}
