import { supabase } from "@/lib/supabase";
import { MoreVertical, User, Trash2, CheckCircle, CheckCircle2, Clock, Search, Filter, Sparkles, Users, Mail, MessageSquare } from "lucide-react";
import { updateLeadStatus } from "@/app/actions/leads";

async function getLeads() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching leads:", error);
    return [];
  }
  return data;
}

export default async function LeadsPage() {
  const leads = await getLeads();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Lead Management</h2>
          <p className="text-muted-foreground">Manage your incoming inquiries and audit results.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl hover:bg-muted transition-colors text-sm font-medium">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors text-sm font-semibold">
            Export CSV
          </button>
        </div>
      </div>

      <div className="glass-panel overflow-hidden rounded-3xl border border-border bg-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="p-5 font-semibold text-sm uppercase tracking-wider text-muted-foreground">User / Source</th>
                  <th className="p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground transition-colors group-hover:text-primary transition-colors">Business Type</th>
                  <th className="p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground transition-colors group-hover:text-primary transition-colors text-center">AI Intent</th>
                  <th className="p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground transition-colors group-hover:text-primary transition-colors">Source</th>
                  <th className="p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground transition-colors group-hover:text-primary transition-colors">Status</th>
              <th className="p-5 font-semibold text-sm uppercase tracking-wider text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leads.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-muted-foreground">
                   <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                         <Mail className="w-8 h-8 opacity-20" />
                      </div>
                      <p>No leads found in the Growth Lab engine yet.</p>
                   </div>
                </td>
              </tr>
            ) : (
              leads.map((lead: any) => (
                <tr key={lead.id} className="hover:bg-primary/5 transition-colors group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">{lead.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-5 text-sm text-foreground">
                    {lead.business_type}
                  </td>
                  <td className="p-5">
                    <div className="flex flex-col gap-1">
                      <span className={`text-xs font-bold uppercase tracking-tighter ${lead.ai_score >= 60 ? 'text-primary' : 'text-muted-foreground'}`}>
                        {lead.ai_category || "Analyzing..."}
                      </span>
                      <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all ${lead.ai_score >= 60 ? 'bg-primary' : 'bg-muted-foreground/40'}`}
                          style={{ width: `${lead.ai_score}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    {lead.referred_by ? (
                      <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider border border-blue-500/20">
                        <Users className="w-3 h-3" />
                        {lead.referred_by}
                      </span>
                    ) : (
                      <span className="text-muted-foreground/40 text-[10px] font-bold uppercase tracking-wider">Direct</span>
                    )}
                  </td>
                  <td className="p-5">
                    <StatusBadge status={lead.status} />
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                         <MoreVertical className="w-5 h-5 text-muted-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    new: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    contacted: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    closed: "bg-green-500/10 text-green-500 border-green-500/20",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${styles[status]}`}>
      {status}
    </span>
  );
}
