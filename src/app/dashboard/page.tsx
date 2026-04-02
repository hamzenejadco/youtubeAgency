export const unstable_instant = { prefetch: 'static' };
import { getClientStats, getDailyGrowth, getClientLeads } from "@/app/actions/dashboard";
import { DashboardClient } from "./DashboardClient";

export default async function DashboardPage() {
  const [stats, growth, leads] = await Promise.all([
    getClientStats(),
    getDailyGrowth(),
    getClientLeads()
  ]);

  if (!stats) return <div className="p-20 text-center">Dashboard not available. Check database.</div>;

  return (
    <DashboardClient 
      stats={stats} 
      growth={growth} 
      recentLeads={leads} 
    />
  );
}
