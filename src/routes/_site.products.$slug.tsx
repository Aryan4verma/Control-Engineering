import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Send, Phone, X, ZoomIn } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { getPdfProductBySlug } from "@/data/pdfProducts";

export const Route = createFileRoute("/_site/products/$slug")({
  component: ProductDetailPage,
});

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  short_description: string;
  description: string;
  specifications: Record<string, string> | null;
  applications: string[] | null;
  features?: string[] | null;
  images: string[] | null;
}

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [showInquiry, setShowInquiry] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const loadProduct = async () => {
      const fallback = getPdfProductBySlug(slug) as Product | null;
      try {
        const { data, error } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
        if (cancelled) return;
        setProduct(error || !data ? fallback : (data as Product));
      } catch {
        if (!cancelled) setProduct(fallback);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    loadProduct();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return <div className="pt-32 pb-24 container mx-auto px-6">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="pt-32 pb-24 container mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Product not found</h1>
        <Link to="/products" className="text-accent">← Back to products</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="group relative rounded-3xl overflow-hidden bg-surface aspect-square shadow-elevated cursor-zoom-in"
            aria-label="Zoom image"
          >
            <img src={product.images?.[0] || "/images/ball-valve.jpg"} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" width={800} height={800} />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 text-white text-xs font-medium backdrop-blur">
              <ZoomIn className="w-3.5 h-3.5" /> Tap to zoom
            </span>
          </button>

          <div>
            <div className="text-accent text-sm uppercase tracking-widest mb-3">{product.category}</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{product.name}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{product.description}</p>

            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="mb-8">
                <h2 className="font-semibold text-sm uppercase tracking-wider mb-4">Specifications</h2>
                <div className="rounded-xl border border-border overflow-hidden">
                  {Object.entries(product.specifications).filter(([k]) => k.toLowerCase() !== "price").map(([k, v], i) => (
                    <div key={k} className={`flex justify-between p-4 text-sm ${i % 2 === 0 ? "bg-surface" : ""}`}>
                      <span className="text-muted-foreground capitalize">{k}</span>
                      <span className="font-medium">{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.applications && product.applications.length > 0 && (
              <div className="mb-10">
                <h2 className="font-semibold text-sm uppercase tracking-wider mb-4">Applications</h2>
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((a) => (
                    <span key={a} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.features && product.features.length > 0 && (
              <div className="mb-10">
                <h2 className="font-semibold text-sm uppercase tracking-wider mb-4">Features</h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                search={{ product: product.name }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-success hover:bg-success/90 text-success-foreground font-semibold transition-all hover:scale-[1.02]"
              >
                ✓ Yes, I'm Interested
              </Link>
              <button
                onClick={() => setShowInquiry(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-accent text-accent-foreground font-semibold hover:shadow-glow transition-all hover:scale-[1.02]"
              >
                <Send className="w-4 h-4" /> Send Inquiry
              </button>
              <a
                href="tel:+919870014192"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-border hover:border-accent/40 font-semibold transition-all"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>

        {showInquiry && <InquiryModal productName={product.name} onClose={() => setShowInquiry(false)} />}
        
        {zoomed && (
          <div
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setZoomed(false)}
          >
            <button
              onClick={() => setZoomed(false)}
              aria-label="Close"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={product.images?.[0] || "/images/ball-valve.jpg"}
              alt={product.name}
              className="max-w-full max-h-full object-contain rounded-lg shadow-elevated"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function InquiryModal({ productName, onClose }: { productName: string; onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.from("inquiries").insert({
      name: String(form.get("name")),
      email: String(form.get("email")),
      phone: String(form.get("phone") || ""),
      company: String(form.get("company") || ""),
      message: String(form.get("message")),
      product: productName,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Failed to send inquiry");
    } else {
      toast.success("Inquiry sent! Our team will reach out shortly.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-surface-elevated rounded-2xl p-8 max-w-lg w-full border border-border shadow-elevated" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-2xl font-bold mb-1">Inquire about {productName}</h3>
        <p className="text-sm text-muted-foreground mb-6">Our engineering team will respond within 24 hours.</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor="inquiry-name" className="sr-only">Full name</label>
          <input id="inquiry-name" name="name" required placeholder="Full name *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="inquiry-email" className="sr-only">Email</label>
              <input id="inquiry-email" name="email" type="email" required placeholder="Email *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
            </div>
            <div>
              <label htmlFor="inquiry-phone" className="sr-only">Phone</label>
              <input id="inquiry-phone" name="phone" placeholder="Phone" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
            </div>
          </div>
          <label htmlFor="inquiry-company" className="sr-only">Company</label>
          <input id="inquiry-company" name="company" placeholder="Company" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
          <label htmlFor="inquiry-message" className="sr-only">Your message</label>
          <textarea id="inquiry-message" name="message" required rows={4} placeholder="Your message *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none resize-none" />
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-full border border-border hover:border-accent/40">Cancel</button>
            <button disabled={submitting} type="submit" className="flex-1 py-3 rounded-full bg-gradient-accent text-accent-foreground font-semibold disabled:opacity-50">
              {submitting ? "Sending..." : "Send Inquiry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
