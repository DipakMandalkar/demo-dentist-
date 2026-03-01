import { AdminLayout } from "./AdminLayout";
import { useContacts, useDeleteContact } from "@/hooks/use-contacts";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function AdminMessages() {
  const { data: contacts, isLoading } = useContacts();
  const deleteContact = useDeleteContact();
  const { toast } = useToast();

  const handleDelete = (id: number) => {
    deleteContact.mutate(id, {
      onSuccess: () => {
        toast({ title: "Message Deleted", description: "The contact message has been removed." });
      }
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-display">Contact Messages</h2>
          <p className="text-muted-foreground mt-1">Inquiries and messages from website visitors.</p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : contacts?.length === 0 ? (
          <Card className="border-dashed border-2 border-border/60 bg-transparent shadow-none">
            <CardContent className="flex flex-col items-center justify-center h-64 text-center">
              <Mail className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
              <p className="text-lg font-medium text-foreground">No messages yet</p>
              <p className="text-muted-foreground text-sm max-w-sm mt-1">When users submit the contact form on your website, their messages will appear here.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {contacts?.map((msg) => (
              <Card key={msg.id} className="border-border/50 shadow-sm hover:shadow-md transition-all flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{msg.name}</h3>
                      <a href={`mailto:${msg.email}`} className="text-sm text-primary hover:underline">{msg.email}</a>
                    </div>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                      {format(new Date(msg.createdAt), "MMM d, yyyy")}
                    </span>
                  </div>
                  
                  <div className="bg-muted/30 p-4 rounded-xl flex-1 mb-4 border border-border/30">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                  </div>

                  <div className="flex justify-end mt-auto pt-2">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete this message.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={() => handleDelete(msg.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
