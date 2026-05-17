import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail, BadgeCheck, Download } from "lucide-react";
import logoImg from "@/assets/logo.jpeg";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/industries", label: "Industries" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-card" : "bg-transparent"
      }`}
    >
      <div className="bg-[oklch(0.22_0.08_255)] text-white text-sm sm:text-base">
        <div className="container mx-auto px-3 sm:px-6 py-2 sm:py-0 sm:h-11 flex items-center justify-between gap-3 sm:gap-4 rounded-md">
          <a href="tel:+919870014192" className="flex items-center gap-1.5 sm:gap-2 hover:text-white/80 whitespace-nowrap font-medium">
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> +91 9870014192
          </a>
          <a href="mailto:controlengineering.mfg@gmail.com" className="flex items-center gap-1.5 sm:gap-2 hover:text-white/80 min-w-0 max-w-full font-medium">
            <Mail className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
            <span className="truncate">controlengineering.mfg@gmail.com</span>
          </a>
        </div>
      </div>
      <div className={`container mx-auto px-6 flex items-center justify-between overflow-hidden transition-all duration-300 ${scrolled ? "h-0 opacity-0 pointer-events-none" : "h-20 opacity-100"}`}>
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logoImg} alt="Control Engineering MFG logo" className="w-12 h-12 rounded-md object-cover border-2 border-accent shadow-glow group-hover:scale-105 transition-transform duration-500" />
          <div className="leading-tight">
            <div className="font-display font-bold text-lg">CONTROL ENGINEERING</div>
            <div className="text-[10px] tracking-[0.2em] text-muted-foreground">PRECISION INDUSTRIAL VALVES</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
              activeProps={{ className: "text-accent" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="/brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-accent text-accent text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-all"
          >
            <Download className="w-4 h-4" /> Brochure
          </a>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-full bg-gradient-accent text-accent-foreground text-sm font-semibold hover:shadow-glow transition-all hover:scale-105"
          >
            Get Quote
          </Link>
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-border">
          <nav className="container mx-auto px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-foreground/80 hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-gradient-accent text-accent-foreground text-sm font-semibold shadow-glow"
            >
              Get Quote
            </Link>
            <a
              href="/brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 py-2 text-accent font-semibold"
            >
              <Download className="w-4 h-4" /> Download Brochure
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
