import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { AppointmentDialog } from "@/components/AppointmentDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useCreateContact } from "@/hooks/use-contacts";
import { useToast } from "@/hooks/use-toast";
import { Stethoscope, CheckCircle, Award, Smile, ShieldPlus, Baby, HeartHandshake, Loader2, ArrowRight } from "lucide-react";

// --- Form Schema for Contact Section ---
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export function HomePage() {
  const { toast } = useToast();
  const createContact = useCreateContact();
  
  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmitContact = (data: z.infer<typeof contactSchema>) => {
    createContact.mutate(data, {
      onSuccess: () => {
        toast({ title: "Message Sent!", description: "We will get back to you soon." });
        form.reset();
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
      }
    });
  };

  const services = [
    { title: "Root Canal", icon: <ShieldPlus className="w-8 h-8 text-primary" />, desc: "Painless procedures with advanced endodontic technology." },
    { title: "Dental Implants", icon: <CheckCircle className="w-8 h-8 text-primary" />, desc: "Permanent, natural-looking solutions for missing teeth." },
    { title: "Smile Designing", icon: <Smile className="w-8 h-8 text-primary" />, desc: "Custom cosmetic plans to craft your perfect smile." },
    { title: "Teeth Whitening", icon: <Award className="w-8 h-8 text-primary" />, desc: "Professional bleaching for a brighter, radiant smile." },
    { title: "Pediatric Dentistry", icon: <Baby className="w-8 h-8 text-primary" />, desc: "Gentle and friendly care tailored for children." },
    { title: "General Checkups", icon: <Stethoscope className="w-8 h-8 text-primary" />, desc: "Comprehensive exams and cleanings for optimal health." },
  ];

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      <SEO />
      <Navbar />
      
      {/* HERO SECTION */}
      <section className="relative pt-24 pb-32 overflow-hidden flex items-center min-h-[90vh]">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl opacity-60 pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[30rem] h-[30rem] rounded-full bg-accent blur-3xl opacity-60 pointer-events-none" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-primary text-sm font-semibold mb-6">
                <HeartHandshake className="w-4 h-4" />
                <span>#1 Rated Dental Clinic in Pune</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold font-display leading-[1.1] text-secondary dark:text-white mb-6 text-balance">
                Advanced Dentistry with a <span className="text-transparent bg-clip-text bg-gradient-primary">Gentle Touch</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
                Experience world-class dental care. From routine checkups to full smile makeovers, we make every visit comfortable and stress-free.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <AppointmentDialog trigger={
                  <Button size="lg" className="h-14 px-8 text-lg rounded-2xl bg-gradient-primary shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                    Book Appointment <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                } />
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-2xl border-2 hover:bg-secondary/5">
                  View Treatments
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              {/* beautiful smiling patient stock photo */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-secondary/20 border-8 border-white dark:border-secondary/50">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1000&q=80&fit=crop" 
                  alt="Happy patient with beautiful smile" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              </div>
              
              {/* Floating Stat Card */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-8 -left-8 bg-card p-6 rounded-3xl shadow-xl border border-border/50 glass hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-xl">
                    10k+
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Happy Patients</p>
                    <p className="text-sm text-muted-foreground">Treated with care</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-accent/30 dark:bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display text-secondary dark:text-white mb-4">Our Premium Services</h2>
            <p className="text-muted-foreground text-lg">Comprehensive dental care utilizing state-of-the-art technology to ensure your absolute comfort.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full border-0 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 bg-card rounded-3xl overflow-hidden group">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      {srv.icon}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3">{srv.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{srv.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary rounded-[3rem] overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
            
            <div className="grid lg:grid-cols-2 gap-0 relative z-10">
              <div className="p-12 md:p-20 text-white flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Have Questions?</h2>
                <p className="text-secondary-foreground/80 text-lg mb-8 max-w-md">
                  Whether you need a consultation or have a query about our treatments, our team is here to help you.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Clinic Address</p>
                      <p className="text-sm text-secondary-foreground/70">123 Dental Street, Wagholi, Pune</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Call Us Now</p>
                      <p className="text-sm text-secondary-foreground/70">+91-9876543210</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-card p-12 md:p-20 m-4 rounded-[2.5rem]">
                <h3 className="text-2xl font-bold text-foreground mb-6">Send a Message</h3>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmitContact)} className="space-y-4">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormControl><Input placeholder="Your Name" className="h-12 bg-accent/50 border-transparent rounded-xl" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormControl><Input placeholder="Email Address" type="email" className="h-12 bg-accent/50 border-transparent rounded-xl" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormControl><Textarea placeholder="How can we help you?" className="min-h-[120px] bg-accent/50 border-transparent rounded-xl resize-none" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <Button type="submit" disabled={createContact.isPending} className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold">
                      {createContact.isPending ? <Loader2 className="animate-spin w-5 h-5 mr-2"/> : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
