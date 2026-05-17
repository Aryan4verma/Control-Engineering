import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, ChevronDown, Menu, X, LayoutGrid, Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { ProductCard } from "@/components/site/ProductCard";
import { PDF_PRODUCTS, CATEGORIES, type PdfProduct } from "@/data/pdfProducts";

export const Route = createFileRoute("/_site/products")({
  component: ProductsPage,
  validateSearch: (search: Record<string, unknown>) => ({
    cat: typeof search.cat === "string" ? (search.cat as string) : undefined,
    p: typeof search.p === "string" ? (search.p as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Products — Industrial Valves | Control Engineering MFG" },
      { name: "description", content: "Browse our full catalog of industrial valves: pneumatic control, ball, butterfly, gate, check and Y-type valves." },
    ],
  }),
});

type Product = PdfProduct;

function normalizeProducts(data: unknown): Product[] {
  const dbList = Array.isArray(data) ? (data as any[]) : [];
  const bySlug = new Map<string, Product>();
  for (const p of PDF_PRODUCTS) bySlug.set(p.slug, p);
  for (const p of dbList) if (p?.slug && bySlug.has(p.slug)) bySlug.set(p.slug, { ...bySlug.get(p.slug)!, ...p });
  return Array.from(bySlug.values());
}

function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(PDF_PRODUCTS);
  const search = Route.useSearch();
  const activeCat = search.cat;
  const activeProduct = search.p;
  const [openCats, setOpenCats] = useState<Record<string, boolean>>(() =>
    activeCat ? { [activeCat]: true } : {},
  );
  const [q, setQ] = useState("");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await supabase.from("products").select("*");
        if (!cancelled) setProducts(normalizeProducts(data));
      } catch {
        /* keep PDF fallback */
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Auto-expand the active category in the sidebar when it changes via URL.
  useEffect(() => {
    if (activeCat) setOpenCats((s) => ({ ...s, [activeCat]: true }));
  }, [activeCat]);

  const grouped = useMemo(() => {
    const m = new Map<string, Product[]>();
    for (const c of CATEGORIES) m.set(c.slug, []);
    for (const p of products) {
      if (m.has(p.category_slug)) m.get(p.category_slug)!.push(p);
    }
    return m;
  }, [products]);

  const visibleProducts = useMemo(() => {
    let list = products;
    if (activeProduct) {
      list = list.filter((p) => p.slug === activeProduct);
    } else if (activeCat) {
      list = list.filter((p) => p.category_slug === activeCat);
    }
    if (q) {
      const t = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(t) ||
          p.short_description.toLowerCase().includes(t) ||
          p.category.toLowerCase().includes(t),
      );
    }
    return list;
  }, [products, q, activeCat, activeProduct]);

  const headerTitle = activeProduct
    ? products.find((p) => p.slug === activeProduct)?.name ?? "Product"
    : activeCat
      ? CATEGORIES.find((c) => c.slug === activeCat)?.name ?? "All Industrial Valves"
      : "All Industrial Valves";

  const headerTagline = activeProduct
    ? "Showing a single product. Use the sidebar to explore the rest of the catalog."
    : activeCat
      ? CATEGORIES.find((c) => c.slug === activeCat)?.tagline ??
        "The complete Control Engineering catalog. Click a category to filter, or use the dropdown arrow to peek at sub-products."
      : "The complete Control Engineering catalog. Click a category to filter, or use the dropdown arrow to peek at sub-products.";

  const Sidebar = (
    <aside className="w-full lg:w-72 shrink-0">
      <div className="lg:sticky lg:top-28 rounded-2xl border border-border bg-surface/60 backdrop-blur p-4 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm uppercase tracking-widest text-accent font-semibold">Categories</h2>
          <button className="lg:hidden text-muted-foreground" onClick={() => setMobileSidebarOpen(false)} aria-label="Close categories">
            <X className="w-5 h-5" />
          </button>
        </div>

        <Link
          to="/products"
          search={{}}
          onClick={() => setMobileSidebarOpen(false)}
          className={`w-full mb-2 inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition ${
            !activeCat && !activeProduct
              ? "bg-accent text-accent-foreground shadow"
              : "bg-surface text-foreground hover:bg-accent/10 hover:text-accent border border-border"
          }`}
        >
          <LayoutGrid className="w-4 h-4" /> All Products
          <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full bg-foreground/10">{products.length}</span>
        </Link>

        <ul className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const items = grouped.get(cat.slug) || [];
            const open = !!openCats[cat.slug];
            const isActiveCat = activeCat === cat.slug && !activeProduct;
            const containsActiveProduct = activeProduct && items.some((i) => i.slug === activeProduct);
            return (
              <li
                key={cat.slug}
                className={`rounded-lg border overflow-hidden transition-colors ${
                  isActiveCat || containsActiveProduct
                    ? "border-accent/60 bg-accent/5"
                    : "border-border/50"
                }`}
              >
                <div className="flex items-stretch">
                  <Link
                    to="/products"
                    search={{ cat: cat.slug }}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex-1 px-3 py-2.5 text-sm font-medium transition truncate ${
                      isActiveCat
                        ? "text-accent font-semibold"
                        : "text-foreground hover:bg-surface hover:text-accent"
                    }`}
                  >
                    {cat.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpenCats((s) => ({ ...s, [cat.slug]: !s[cat.slug] }))}
                    aria-label={`${open ? "Collapse" : "Expand"} ${cat.name}`}
                    aria-expanded={open}
                    className="px-3 border-l border-border/50 hover:bg-surface transition flex items-center gap-1 text-muted-foreground"
                  >
                    <span className="text-xs">{items.length}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <ul className="px-2 pb-2 pt-1 space-y-0.5 bg-background/40">
                      {items.map((p) => (
                        <li key={p.slug}>
                          <Link
                            to="/products"
                            search={{ cat: cat.slug, p: p.slug }}
                            onClick={() => setMobileSidebarOpen(false)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition truncate ${
                              activeProduct === p.slug
                                ? "bg-accent text-accent-foreground font-semibold"
                                : "text-muted-foreground hover:bg-surface hover:text-accent"
                            }`}
                          >
                            {activeProduct === p.slug ? (
                              <Check className="w-3 h-3 shrink-0" />
                            ) : (
                              <span className="opacity-60">•</span>
                            )}
                            <span className="truncate">{p.name}</span>
                          </Link>
                        </li>
                      ))}
                      {items.length === 0 && (
                        <li className="px-3 py-1.5 text-xs text-muted-foreground/60 italic">No products yet</li>
                      )}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-accent text-sm uppercase tracking-widest mb-3">
            {activeProduct ? "Single Product" : activeCat ? "Category" : "Product Catalog"}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 transition-all">{headerTitle}</h1>
          <p className="text-base text-muted-foreground">{headerTagline}</p>
          {(activeCat || activeProduct) && (
            <Link
              to="/products"
              search={{}}
              className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent hover:underline"
            >
              ← Reset filters · Show all products
            </Link>
          )}
        </div>

        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="lg:hidden mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface text-sm"
        >
          <Menu className="w-4 h-4" /> Categories
        </button>

        <div className="flex gap-8">
          <div className="hidden lg:block">{Sidebar}</div>

          {mobileSidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-40 bg-black/60 pt-32" onClick={() => setMobileSidebarOpen(false)}>
              <div className="absolute left-0 top-32 bottom-0 w-80 max-w-[85%] bg-background p-4 overflow-y-auto shadow-elevated" onClick={(e) => e.stopPropagation()}>
                {Sidebar}
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="relative mb-6 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search all products..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface border border-border focus:border-accent outline-none transition-colors"
              />
            </div>

            <div className="mb-4 text-xs text-muted-foreground">
              Showing <span className="text-foreground font-semibold">{visibleProducts.length}</span> of {products.length} products
            </div>
            <div
              key={`${activeCat ?? "all"}-${activeProduct ?? "none"}-${q}`}
              className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in duration-300"
            >
              {visibleProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
              {visibleProducts.length === 0 && (
                <div className="col-span-full text-center py-16 text-muted-foreground">
                  No products match your search.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
