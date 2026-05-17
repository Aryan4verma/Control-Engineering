import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Star, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({
  component: AdminProducts,
});

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  short_description: string;
  description: string;
  featured: boolean;
  images: string[] | null;
}

function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);

  const load = async () => {
    const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    if (data) setProducts(data as Product[]);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted"); load(); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <button onClick={() => setCreating(true)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-accent text-accent-foreground font-semibold">
          <Plus className="w-4 h-4" /> New Product
        </button>
      </div>

      <div className="rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Featured</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-4 font-medium">{p.name}</td>
                <td className="p-4 text-muted-foreground">{p.category}</td>
                <td className="p-4 text-muted-foreground text-sm">{p.slug}</td>
                <td className="p-4">{p.featured && <Star className="w-4 h-4 text-accent fill-accent" />}</td>
                <td className="p-4 text-right">
                  <button onClick={() => setEditing(p)} className="p-2 hover:text-accent"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => remove(p.id)} className="p-2 hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(editing || creating) && (
        <ProductModal
          product={editing}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSaved={() => { load(); setEditing(null); setCreating(false); }}
        />
      )}
    </div>
  );
}

function ProductModal({ product, onClose, onSaved }: { product: Product | null; onClose: () => void; onSaved: () => void }) {
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const f = new FormData(e.currentTarget);
    const payload = {
      name: String(f.get("name")),
      slug: String(f.get("slug")),
      category: String(f.get("category")),
      short_description: String(f.get("short_description")),
      description: String(f.get("description")),
      featured: f.get("featured") === "on",
      images: String(f.get("images") || "").split(",").map((s) => s.trim()).filter(Boolean),
    };

    const { error } = product
      ? await supabase.from("products").update(payload).eq("id", product.id)
      : await supabase.from("products").insert(payload);

    setSaving(false);
    if (error) toast.error(error.message);
    else { toast.success(product ? "Updated" : "Created"); onSaved(); }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-surface-elevated rounded-2xl p-8 max-w-2xl w-full border border-border shadow-elevated my-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold">{product ? "Edit Product" : "New Product"}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="name" required defaultValue={product?.name} placeholder="Name *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border outline-none focus:border-accent" />
          <div className="grid grid-cols-2 gap-3">
            <input name="slug" required defaultValue={product?.slug} placeholder="Slug *" className="px-4 py-3 rounded-lg bg-surface border border-border outline-none focus:border-accent" />
            <input name="category" required defaultValue={product?.category} placeholder="Category *" className="px-4 py-3 rounded-lg bg-surface border border-border outline-none focus:border-accent" />
          </div>
          <input name="short_description" required defaultValue={product?.short_description} placeholder="Short description *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border outline-none focus:border-accent" />
          <textarea name="description" required defaultValue={product?.description} rows={5} placeholder="Full description *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border outline-none focus:border-accent resize-none" />
          <input name="images" defaultValue={product?.images?.join(", ")} placeholder="Image URLs (comma separated, e.g. /images/foo.jpg)" className="w-full px-4 py-3 rounded-lg bg-surface border border-border outline-none focus:border-accent" />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="featured" defaultChecked={product?.featured} /> Featured on homepage
          </label>
          <div className="flex gap-3 pt-3">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-full border border-border">Cancel</button>
            <button disabled={saving} type="submit" className="flex-1 py-3 rounded-full bg-gradient-accent text-accent-foreground font-semibold disabled:opacity-50">
              {saving ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
