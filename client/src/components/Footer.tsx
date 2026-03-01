import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold font-display mb-4">Gentle Smile</h3>
            <p className="text-secondary-foreground/70 text-sm">
              Advanced dentistry with a gentle touch. Your smile is our top priority.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">Staff Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-accent">Contact</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>Wagholi, Pune, MH</li>
              <li>+91-9876543210</li>
              <li>hello@gentlesmile.com</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-accent">Hours</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>Mon - Sat: 9:00 AM - 8:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/20 mt-12 pt-8 text-center text-sm text-secondary-foreground/50">
          © {new Date().getFullYear()} Gentle Smile Dental Care. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
