import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PDF_PRODUCTS } from "@/data/pdfProducts";

export interface FeaturedProductData {
  id: string;
  name: string;
  slug?: string;
  category: string;
  images?: string[] | null;
}

// Pull the three highlight specs from the catalog by slug.
function getHighlightSpecs(slug?: string) {
  if (!slug) return { moc: null, size: null, operation: null };
  const product = PDF_PRODUCTS.find((p) => p.slug === slug);
  const specs = product?.specifications ?? {};
  const pick = (keys: string[]) =>
    keys.map((k) => specs[k]).find((v) => typeof v === "string" && v.length > 0) ?? null;
  return {
    moc: pick(["MOC", "Material (Body/Ball)", "Body Material", "Material Body", "Body & Bonnet", "Body & Cover Material", "Body"]),
    size: pick(["Size Range"]),
    operation: pick(["Operation"]),
  };
}

export function FeaturedProductCard({ product }: { product: FeaturedProductData }) {
  const [flipped, setFlipped] = useState(false);
  const img = product.images?.[0] || "/images/ball-valve.jpg";
  const { moc, size, operation } = getHighlightSpecs(product.slug);

  return (
    <div className="flex flex-col">
      <div
        className="group [perspective:1400px] aspect-square w-full"
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className={`relative h-full w-full transition-transform duration-[700ms] ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] will-change-transform ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front - image only */}
          <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden bg-white border border-border shadow-card">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/10 pointer-events-none" />
            <img
              src={img}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute -inset-px rounded-2xl ring-1 ring-inset ring-accent/0 group-hover:ring-accent/30 transition-all" />
          </div>

          {/* Back - quick specs + CTA */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden border border-accent/30 bg-gradient-to-br from-primary to-[oklch(0.32_0.12_252)] text-primary-foreground shadow-elevated">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,oklch(0.72_0.14_235/.55),transparent_60%)]" />
            <div className="relative h-full w-full flex flex-col p-5 gap-3">
              <p className="text-[10px] uppercase tracking-[0.25em] text-accent-glow font-semibold">
                {product.category}
              </p>
              <h3 className="text-base md:text-lg font-display font-bold leading-snug">
                {product.name}
              </h3>
              <div className="h-px w-10 bg-accent-glow/60" />
              <dl className="space-y-2 text-xs md:text-sm flex-1 overflow-hidden">
                {moc && (
                  <div>
                    <dt className="text-accent-glow font-semibold uppercase tracking-wider text-[10px]">Material of Construction</dt>
                    <dd className="text-primary-foreground/90 line-clamp-2">{moc}</dd>
                  </div>
                )}
                {size && (
                  <div>
                    <dt className="text-accent-glow font-semibold uppercase tracking-wider text-[10px]">Size Range</dt>
                    <dd className="text-primary-foreground/90 line-clamp-2">{size}</dd>
                  </div>
                )}
                {operation && (
                  <div>
                    <dt className="text-accent-glow font-semibold uppercase tracking-wider text-[10px]">Operation</dt>
                    <dd className="text-primary-foreground/90 line-clamp-2">{operation}</dd>
                  </div>
                )}
              </dl>
              <Link
                to="/products/$slug"
                params={{ slug: product.slug || "" }}
                className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-accent hover:bg-accent-glow text-accent-foreground text-xs md:text-sm font-semibold shadow-glow transition-all hover:scale-[1.04]"
              >
                See More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Name below the card (always visible) */}
      <div className="mt-4 text-center">
        <p className="text-[10px] uppercase tracking-[0.25em] text-accent font-semibold mb-1">
          {product.category}
        </p>
        <h3 className="text-base font-display font-bold text-foreground leading-snug">
          {product.name}
        </h3>
      </div>
    </div>
  );
}
