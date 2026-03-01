import { AdminLayout } from "./AdminLayout";
import { useAppointments, useUpdateAppointmentStatus } from "@/hooks/use-appointments";
import { format } from "date-fns";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MoreHorizontal, Loader2, CheckCircle2, XCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminAppointments() {
  const { data: appointments, isLoading } = useAppointments();
  const updateStatus = useUpdateAppointmentStatus();
  const { toast } = useToast();

  const handleStatusChange = (id: number, status: string) => {
    updateStatus.mutate({ id, status }, {
      onSuccess: () => {
        toast({ title: "Status Updated", description: `Appointment marked as ${status}.` });
      }
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 text-xs font-medium"><Clock className="w-3 h-3"/> Pending</span>;
      case "Accepted":
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 text-xs font-medium"><CheckCircle2 className="w-3 h-3"/> Accepted</span>;
      case "Completed":
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 text-xs font-medium"><CheckCircle2 className="w-3 h-3"/> Completed</span>;
      case "Rejected":
        return <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 text-xs font-medium"><XCircle className="w-3 h-3"/> Rejected</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-display">Appointments</h2>
          <p className="text-muted-foreground mt-1">Manage patient bookings and treatment schedules.</p>
        </div>

        <Card className="border-border/50 shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Patient Details</TableHead>
                    <TableHead>Treatment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appointments?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center h-32 text-muted-foreground">
                        No appointments found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    appointments?.map((apt) => (
                      <TableRow key={apt.id} className="hover:bg-muted/30">
                        <TableCell className="font-medium whitespace-nowrap">
                          {format(new Date(apt.date), "PPP")}
                        </TableCell>
                        <TableCell>
                          <div className="font-medium text-foreground">{apt.name}</div>
                          <div className="text-sm text-muted-foreground flex flex-col">
                            <span>{apt.phone}</span>
                            <span>{apt.email}</span>
                          </div>
                        </TableCell>
                        <TableCell>{apt.treatment}</TableCell>
                        <TableCell>
                          {getStatusBadge(apt.status)}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0 hover-elevate">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleStatusChange(apt.id, "Accepted")}>
                                Accept Request
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleStatusChange(apt.id, "Completed")}>
                                Mark Completed
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive" onClick={() => handleStatusChange(apt.id, "Rejected")}>
                                Reject Request
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </div>
    </AdminLayout>
  );
}
