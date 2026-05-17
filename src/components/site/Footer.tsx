import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logoImg from "@/assets/logo.jpeg";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-24">
      <div className="container mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logoImg} alt="Control Engineering MFG logo" className="w-9 h-9 rounded-md object-cover border-2 border-accent" />
            <span className="font-display font-bold">CONTROL ENGINEERING</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Manufacturer of precision industrial valves — butterfly, ball, control & gate valves built for demanding flow applications.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link to="/industries" className="hover:text-accent">Industries</Link></li>
            <li><Link to="/products" className="hover:text-accent">Products</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" /><span>Address: 19 Number, B/h Asopalav hotel, Nr. Narol Circle, Ahmedabad- 382405</span></li>
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-accent" /><span>controlengineering.mfg@gmail.com</span></li>
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-accent" /><span>Sales & Inquiry: +91 98700 14192</span></li>
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-accent" /><span>Design & Drawing: +91 99742 14669</span></li>
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-accent" /><span>Technical Query: +91 98255 07033</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Business Info</h4>
          <div className="flex flex-wrap gap-2">
            {["Manufacturer", "Precision Valves", "Custom Engineering", "Pan-India"].map((c) => (
              <span key={c} className="text-xs px-3 py-1 rounded-full border border-border text-muted-foreground">{c}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Control Engineering. All rights reserved.
      </div>
    </footer>
  );
}
