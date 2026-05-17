import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Eye } from "lucide-react";
import { ProductDetailsModal } from "./ProductDetailsModal";

export interface ProductCardData {
  id: string;
  name: string;
  slug?: string;
  category: string;
  short_description?: string;
  description?: string | null;
  images?: string[] | null;
  specifications?: Record<string, string> | null;
}

const SALES_PHONE = "+919870014192";

export function ProductCard({ product }: { product: ProductCardData }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <article className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-accent/40 transition-all hover:-translate-y-1 hover:shadow-elevated flex flex-col">
        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/90 hover:bg-primary text-primary-foreground text-xs font-semibold backdrop-blur-sm shadow transition-all opacity-90 group-hover:opacity-100"
        >
          <Eye className="w-3.5 h-3.5" /> See More
        </button>

        <button
          type="button"
          onClick={() => setShowDetails(true)}
          className="block aspect-square overflow-hidden bg-white text-left p-4"
          aria-label={`View ${product.name} details`}
        >
          <img
            src={product.images?.[0] || "/images/ball-valve.jpg"}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-500"
          />
        </button>

        <div className="p-4 flex flex-col gap-3 flex-1">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-accent font-semibold mb-1">
              {product.category}
            </div>
            <h3 className="font-bold text-base leading-snug text-primary line-clamp-2">
              {product.name}
            </h3>
          </div>

          <div className="mt-auto grid grid-cols-1 gap-2">
            <Link
              to="/contact"
              search={{ product: product.name }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-success hover:bg-success/90 text-success-foreground text-xs font-semibold transition-colors"
            >
              ✓ Yes, I'm Interested
            </Link>
            <a
              href={`tel:${SALES_PHONE}`}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> I Want a Call Now
            </a>
          </div>
        </div>
      </article>

      {showDetails && (
        <ProductDetailsModal
          product={product}
          onClose={() => setShowDetails(false)}
          onInterested={() => {
            setShowDetails(false);
            window.location.href = `/contact?product=${encodeURIComponent(product.name)}`;
          }}
        />
      )}
    </>
  );
}
