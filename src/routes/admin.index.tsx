import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Package, Inbox, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, inquiries: 0, featured: 0 });

  useEffect(() => {
    const load = async () => {
      const [{ count: products }, { count: inquiries }, { count: featured }] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("inquiries").select("*", { count: "exact", head: true }),
        supabase.from("products").select("*", { count: "exact", head: true }).eq("featured", true),
      ]);
      setStats({ products: products ?? 0, inquiries: inquiries ?? 0, featured: featured ?? 0 });
    };
    load();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-6">
        {[
          { icon: Package, label: "Total Products", value: stats.products },
          { icon: Star, label: "Featured", value: stats.featured },
          { icon: Inbox, label: "Inquiries", value: stats.inquiries },
        ].map((s) => (
          <div key={s.label} className="p-6 rounded-2xl bg-gradient-card border border-border">
            <s.icon className="w-8 h-8 text-accent mb-4" />
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
