import { supabase } from "@/lib/supabase";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  CheckCircle2, 
  XCircle, 
  MoreVertical,
  Filter,
  MessageSquare
} from "lucide-react";
import { updateBookingStatus } from "@/app/actions/bookings";

async function getBookings() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("booking_date", { ascending: true });

  if (error) {
    console.error("Error fetching bookings:", error);
    return [];
  }
  return data;
}

export default async function AdminBookingsPage() {
  const bookings = await getBookings();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-outfit">Studio Bookings</h2>
          <p className="text-muted-foreground">Approve and manage time slots for the YouTube Growth Lab studio.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl hover:bg-muted transition-colors text-sm font-medium">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors text-sm font-semibold">
            Calendar View
          </button>
        </div>
      </div>

      <div className="glass-panel overflow-hidden rounded-3xl border border-border bg-card">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="p-5 font-semibold text-sm uppercase tracking-wider text-muted-foreground">Creator</th>
              <th className="p-5 font-semibold text-sm uppercase tracking-wider text-muted-foreground">Date & Slot</th>
              <th className="p-5 font-semibold text-sm uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="p-5 font-semibold text-sm uppercase tracking-wider text-muted-foreground">Equipment/Notes</th>
              <th className="p-5 font-semibold text-sm uppercase tracking-wider text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-12 text-center text-muted-foreground">
                   <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                         <CalendarIcon className="w-8 h-8 opacity-20" />
                      </div>
                      <p>No studio bookings requested yet.</p>
                   </div>
                </td>
              </tr>
            ) : (
              bookings.map((booking: any) => (
                <tr key={booking.id} className="hover:bg-primary/5 transition-colors group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{booking.user_name}</p>
                        <p className="text-xs text-muted-foreground">{booking.user_email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <CalendarIcon className="w-3.5 h-3.5 text-primary" />
                        {new Date(booking.booking_date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        {booking.time_slot}
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <BookingStatusBadge status={booking.status} />
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground max-w-[200px] truncate">
                      <MessageSquare className="w-4 h-4 flex-shrink-0" />
                      {booking.notes || "No special requests"}
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex justify-end gap-2">
                      {booking.status === 'pending' && (
                        <>
                          <button className="p-2 hover:bg-green-500/10 text-green-500 rounded-lg transition-colors">
                            <CheckCircle2 className="w-5 h-5" />
                          </button>
                          <button className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors">
                            <XCircle className="w-5 h-5" />
                          </button>
                        </>
                      )}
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

function BookingStatusBadge({ status }: { status: string }) {
  const styles: any = {
    pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    approved: "bg-green-500/10 text-green-500 border-green-500/20",
    rejected: "bg-red-500/10 text-red-500 border-red-500/20",
    completed: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${styles[status]}`}>
      {status}
    </span>
  );
}
