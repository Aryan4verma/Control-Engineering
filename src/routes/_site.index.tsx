import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Wrench, Zap, Award, Factory, MapPin, Phone, Mail } from "lucide-react";
import { useEffect } from "react";
import heroSide from "@/assets/hero-side.jpg";
import companyLogo from "@/assets/company-logo.png";
import { FeaturedProductCard } from "@/components/site/FeaturedProductCard";

const INDUSTRY_IMAGES: Record<string, string> = {
  "Oil & Gas": "/industries/oil-gas.png",
  "Petrochemical": "/industries/petrochemical.png",
  "Power Plant": "/industries/power-generation.png",
  "Water Treatment": "/industries/water-treatment.png",
  "Pharmaceutical": "/industries/pharmaceutical.png",
  "Food Processing": "/industries/food-processing.png",
  "Pulp & Paper": "/industries/pulp-paper.png",
  "Mining": "/industries/mining.png",
};

export const Route = createFileRoute("/_site/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Control Engineering — Precision Industrial Valve Solutions" },
      { name: "description", content: "Engineered industrial valves for oil, gas, chemical & process industries. Ball, butterfly, gate, control valves trusted globally." },
      { property: "og:title", content: "Control Engineering — Precision Industrial Valve Solutions" },
      { property: "og:description", content: "Engineered industrial valves trusted by global manufacturers." },
    ],
  }),
});

interface Product {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  category: string;
  images: string[] | null;
  description?: string | null;
  specifications?: Record<string, string> | null;
}

const FEATURED: Product[] = [
  {
    id: "f1",
    name: "Pneumatic Control Valve",
    slug: "pneumatic-control-valve",
    short_description: "",
    category: "Control Valves",
    images: ["/featured/pneumatic-control-valve.jpeg"],
  },
  {
    id: "f2",
    name: "Pneumatic Ball Valve",
    slug: "pneumatic-ball-valve-wcb",
    short_description: "",
    category: "Ball Valves",
    images: ["/featured/pneumatic-ball-valve.jpeg"],
  },
  {
    id: "f3",
    name: "Pneumatic KEGV",
    slug: "pneumatic-knife-gate-valve",
    short_description: "",
    category: "Knife Edge Gate Valves",
    images: ["/featured/pneumatic-kegv.jpeg"],
  },
  {
    id: "f4",
    name: "Double Flange BFV",
    slug: "double-flange-butterfly-valve-with-actuator",
    short_description: "",
    category: "Butterfly Valves",
    images: ["/featured/double-flange-bfv.jpeg"],
  },
];

function HomePage() {
  const featured = FEATURED;

  // Light deterrent against casual screenshots / image saving on the homepage.
  useEffect(() => {
    const blockContext = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-protected]")) e.preventDefault();
    };
    const blockKeys = (e: KeyboardEvent) => {
      // Block PrintScreen and common save/devtools shortcuts on this page.
      if (
        e.key === "PrintScreen" ||
        (e.ctrlKey && ["s", "S", "p", "P"].includes(e.key)) ||
        (e.ctrlKey && e.shiftKey && ["I", "S", "C"].includes(e.key)) ||
        e.key === "F12"
      ) {
        e.preventDefault();
        try { navigator.clipboard?.writeText(""); } catch { /* noop */ }
      }
    };
    const blockDrag = (e: DragEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-protected]")) e.preventDefault();
    };
    document.addEventListener("contextmenu", blockContext);
    document.addEventListener("keydown", blockKeys);
    document.addEventListener("dragstart", blockDrag);
    return () => {
      document.removeEventListener("contextmenu", blockContext);
      document.removeEventListener("keydown", blockKeys);
      document.removeEventListener("dragstart", blockDrag);
    };
  }, []);

  return (
    <div className="select-none">
      <style>{`
        [data-protected] img { -webkit-user-drag: none; user-select: none; pointer-events: none; }
        [data-protected] { -webkit-touch-callout: none; }
      `}</style>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <div className="relative z-10 container mx-auto px-6 pt-32 pb-56 md:pb-40">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] gap-10 items-center">
            <div className="max-w-3xl">
              <img
                src={companyLogo}
                alt="Control Engineering MFG logo"
                className="w-24 h-24 md:w-28 md:h-28 mb-6 rounded-full shadow-elevated"
                loading="eager"
              />
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Precision Industrial Valve Manufacturer
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
                Precision <span className="text-gradient">Control Valve</span> Solutions
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                At Control Engineering MFG, we specialize in delivering high-performance industrial valve and flow control solutions engineered for reliability, precision, and long service life. With expertise in pneumatic, motorized, and manual valve systems, we serve industries including chemical, pharmaceutical, water treatment, oil & gas, power, and process automation. Our commitment to quality, innovation, and customer satisfaction makes us a trusted partner for efficient flow control solutions.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/products" className="group px-8 py-4 rounded-full bg-gradient-accent text-accent-foreground font-semibold inline-flex items-center gap-2 hover:shadow-glow transition-all hover:scale-[1.02]">
                  Explore Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Side photo — visible on all screens, edges blended */}
            <div className="relative mt-6 lg:mt-0">
              <div
                className="relative rounded-3xl overflow-hidden shadow-elevated mx-auto max-w-md lg:max-w-none"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse at center, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
                  maskImage:
                    "radial-gradient(ellipse at center, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
                }}
              >
                <img
                  src={heroSide}
                  alt="Control Engineering pneumatic control valve installation"
                  className="w-full h-auto object-contain"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>


        {/* Stats strip */}
        <div className="absolute bottom-0 inset-x-0 z-10 border-t border-border glass">
          <div className="container mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { v: "20+", l: "Years Experience" },
              { v: "30+", l: "Valve Models" },
              { v: "8", l: "Product Categories" },
              { v: "5/5", l: "Customer Rating" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl md:text-3xl font-display font-bold text-gradient">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-accent text-sm uppercase tracking-widest mb-3">Why Control Engineering</p>
            <h2 className="text-4xl md:text-5xl font-bold">Engineering excellence in every flow</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Wrench, t: "Custom Engineering", d: "Built-to-spec valves for unique pressure, temperature, and media requirements." },
              { icon: Zap, t: "Fast Delivery", d: "In-stock standards ship within 7 days; complex assemblies in 4-6 weeks." },
              { icon: Award, t: "25+ Years Expertise", d: "Decades of metallurgical know-how and field-proven designs." },
              { icon: Factory, t: "End-to-End Service", d: "From design consultation to commissioning and lifetime support." },
            ].map((f) => (
              <div key={f.t} className="group p-8 rounded-2xl bg-gradient-card border border-border hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-elevated">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <f.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.t}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 bg-surface">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between mb-14 gap-6">
            <div>
              <p className="text-accent text-sm uppercase tracking-widest mb-3">Featured Products</p>
              <h2 className="text-4xl md:text-5xl font-bold max-w-xl">Engineered for every industrial flow</h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => (
              <FeaturedProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-accent text-sm uppercase tracking-widest mb-3">Industries Served</p>
            <h2 className="text-4xl md:text-5xl font-bold">Powering critical infrastructure</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Oil & Gas", "Petrochemical", "Power Plant", "Water Treatment", "Pharmaceutical", "Food Processing", "Pulp & Paper", "Mining"].map((i) => (
              <Link
                key={i}
                to="/industries"
                className="group rounded-xl glass overflow-hidden hover:border-accent/40 hover:bg-accent/5 transition-all flex flex-col"
              >
                <div className="w-full h-28 sm:h-32 overflow-hidden bg-background">
                  <img
                    src={INDUSTRY_IMAGES[i]}
                    alt={`${i} industry application`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 text-center font-semibold text-sm">{i}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="rounded-3xl bg-gradient-accent p-12 md:p-20 text-center text-accent-foreground shadow-glow">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to specify your next project?</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Talk to our engineering team about pressure ratings, materials, and lead times.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-background text-foreground font-semibold hover:scale-105 transition-transform">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ADDRESS / CONTACT */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-accent text-sm uppercase tracking-widest mb-3">Get In Touch</p>
            <h2 className="text-4xl md:text-5xl font-bold">Visit, call, or write to us</h2>
            <p className="mt-4 text-muted-foreground">
              Our engineering team is available for technical consultation, quotes, and on-site support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: MapPin,
                title: "Head Office",
                lines: [
                  "Control Engineering MFG",
                  "Address: 19 Number, B/h Asopalav hotel,",
                  "Nr. Narol Circle, Ahmedabad- 382405",
                  "Gujarat, India",
                ],
              },
              {
                icon: Phone,
                title: "Call Us",
                lines: ["Sales: +91 98700 14192", "Design: +91 99742 14669", "Technical: +91 98255 07033"],
              },
              {
                icon: Mail,
                title: "Email",
                lines: ["controlengineering.mfg@gmail.com"],
              },
            ].map((c) => (
              <div
                key={c.title}
                className="group relative p-7 rounded-2xl bg-gradient-card border border-border hover:border-accent/40 hover:-translate-y-1 hover:shadow-elevated transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <c.icon className="w-5 h-5 text-accent group-hover:text-accent-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-primary">{c.title}</h3>
                <div className="space-y-1">
                  {c.lines.map((l) => (
                    <p key={l} className="text-sm text-muted-foreground leading-relaxed break-words">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:shadow-elevated hover:scale-[1.02] transition-all"
            >
              Send a Detailed Inquiry <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
