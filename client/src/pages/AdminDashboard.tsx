import { AdminLayout } from "./AdminLayout";
import { useAppointments } from "@/hooks/use-appointments";
import { useContacts } from "@/hooks/use-contacts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, MessageSquare, CheckCircle, Clock } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function AdminDashboard() {
  const { data: appointments } = useAppointments();
  const { data: contacts } = useContacts();

  const totalAppts = appointments?.length || 0;
  const pendingAppts = appointments?.filter(a => a.status === "Pending").length || 0;
  const unreadMessages = contacts?.length || 0;

  const statCards = [
    { title: "Total Appointments", value: totalAppts, icon: CalendarDays, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Pending Requests", value: pendingAppts, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
    { title: "Contact Messages", value: unreadMessages, icon: MessageSquare, color: "text-purple-500", bg: "bg-purple-500/10" },
    { title: "Completed Treatments", value: appointments?.filter(a=>a.status === "Completed").length || 0, icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground font-display">Dashboard Overview</h2>
          <p className="text-muted-foreground mt-2">Welcome back. Here's what's happening at the clinic today.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, i) => (
            <Card key={i} className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className={`w-8 h-8 rounded-md flex items-center justify-center ${stat.bg}`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Recent Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              {appointments?.slice(0, 5).map((apt) => (
                <div key={apt.id} className="flex items-center justify-between py-3 border-b last:border-0">
                  <div>
                    <p className="font-medium">{apt.name}</p>
                    <p className="text-xs text-muted-foreground">{new Date(apt.date).toLocaleDateString()}</p>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    apt.status === "Pending" ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30" :
                    apt.status === "Accepted" ? "bg-green-100 text-green-800 dark:bg-green-900/30" :
                    apt.status === "Rejected" ? "bg-red-100 text-red-800 dark:bg-red-900/30" :
                    "bg-blue-100 text-blue-800 dark:bg-blue-900/30"
                  }`}>
                    {apt.status}
                  </div>
                </div>
              ))}
              <Button asChild variant="link" className="w-full mt-4 text-primary">
                <Link href="/admin/appointments">View all appointments</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Recent Messages</CardTitle>
            </CardHeader>
            <CardContent>
              {contacts?.slice(0, 5).map((msg) => (
                <div key={msg.id} className="py-3 border-b last:border-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{msg.name}</p>
                    <span className="text-xs text-muted-foreground">{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{msg.message}</p>
                </div>
              ))}
              <Button asChild variant="link" className="w-full mt-4 text-primary">
                <Link href="/admin/messages">View all messages</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
