import { Link, useLocation } from "wouter";
import { AppointmentDialog } from "./AppointmentDialog";
import { ThemeToggle } from "./ThemeToggle";
import { motion } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full glass"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/25">
              {/* Dental Tooth icon approximation */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" className="w-6 h-6 text-white"><path d="M12 22s-2-2-2-4.5V11C10 8.5 8 7 6 7c-2.5 0-4 2-4 5v5.5C2 20 4 22 4 22s2-2 2-4.5V14c0-1.5 1-2.5 2-2.5s2 1 2 2.5v3.5c0 2.5 2 4.5 2 4.5z"/><path d="M22 12v5.5c0 2.5-2 4.5-2 4.5s-2-2-2-4.5V14c0-1.5-1-2.5-2-2.5s-2 1-2 2.5v3.5c0 2.5-2 4.5-2 4.5"/></svg>
            </div>
            <span className="text-xl font-bold font-display text-secondary dark:text-white tracking-tight">
              Gentle Smile
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Services</a>
            <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Testimonials</a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contact</a>
            <Link href="/admin" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Admin</Link>
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="hidden sm:block">
              <AppointmentDialog />
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
