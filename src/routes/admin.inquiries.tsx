import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Trash2, Mail, Phone, Building2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/inquiries")({
  component: AdminInquiries,
});

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  product: string | null;
  created_at: string;
}

function AdminInquiries() {
  const [items, setItems] = useState<Inquiry[]>([]);

  const load = async () => {
    const { data } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false });
    if (data) setItems(data as Inquiry[]);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this inquiry?")) return;
    const { error } = await supabase.from("inquiries").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted"); load(); }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Inquiries</h1>
      {items.length === 0 ? (
        <div className="p-12 text-center text-muted-foreground rounded-2xl border border-border">No inquiries yet.</div>
      ) : (
        <div className="grid gap-4">
          {items.map((i) => (
            <div key={i.id} className="p-6 rounded-2xl bg-gradient-card border border-border">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">{i.name}</h3>
                  {i.product && <div className="text-xs text-accent uppercase tracking-wider mt-0.5">RE: {i.product}</div>}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{new Date(i.created_at).toLocaleString()}</span>
                  <button onClick={() => remove(i.id)} className="p-2 hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground mb-3">
                <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {i.email}</span>
                {i.phone && <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {i.phone}</span>}
                {i.company && <span className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> {i.company}</span>}
              </div>
              <p className="text-sm leading-relaxed border-t border-border pt-3">{i.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
