import { useEffect } from "react";
import { X, Phone } from "lucide-react";

interface Product {
  name: string;
  category: string;
  short_description?: string;
  description?: string | null;
  images?: string[] | null;
  specifications?: Record<string, string> | null;
}

const SALES_PHONE = "+919870014192";

export function ProductDetailsModal({
  product,
  onClose,
  onInterested,
}: {
  product: Product;
  onClose: () => void;
  onInterested: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const specs = Object.entries(product.specifications || {}).filter(
    ([k]) => k.toLowerCase() !== "price",
  );

  return (
    <div
      className="fixed inset-0 z-[70] bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-card rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-border shadow-elevated animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="sticky top-3 float-right mr-3 z-10 w-9 h-9 rounded-full bg-background/90 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors border border-border"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-2 gap-0">
          <div className="aspect-square bg-white overflow-hidden md:rounded-l-3xl p-6">
            <img
              src={product.images?.[0] || "/images/ball-valve.jpg"}
              alt={product.name}
              className="w-full h-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="p-6 md:p-8 flex flex-col">
            <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
              {product.category}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">{product.name}</h2>
            {(product.description || product.short_description) && (
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 whitespace-pre-line">
                {product.description || product.short_description}
              </p>
            )}

            {specs.length > 0 && (
              <div className="rounded-xl border border-border overflow-hidden mb-5">
                <div className="px-4 py-2 bg-surface text-xs uppercase tracking-widest text-primary font-semibold">
                  Specifications
                </div>
                <ul className="divide-y divide-border text-sm">
                  {specs.map(([k, v]) => (
                    <li key={k} className="flex gap-3 px-4 py-2">
                      <span className="text-muted-foreground w-1/2 shrink-0">{k}</span>
                      <span className="text-foreground font-medium">{String(v)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={onInterested}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-success hover:bg-success/90 text-success-foreground text-sm font-semibold transition-colors"
              >
                ✓ Yes, I'm Interested
              </button>
              <a
                href={`tel:${SALES_PHONE}`}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" /> I Want a Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
