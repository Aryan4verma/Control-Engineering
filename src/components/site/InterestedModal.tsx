import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  phone: z.string().trim().regex(/^[0-9+\-\s]{7,20}$/, "Enter a valid phone number"),
});

export function InterestedModal({ productName, onClose }: { productName: string; onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("inquiries").insert({
      name: parsed.data.name,
      email: "not-provided@controlengineering.local",
      phone: parsed.data.phone,
      message: `Interested in: ${productName}. Please call back.`,
      product: productName,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Could not submit. Please call +91 98700 14192");
    } else {
      toast.success("Thanks! Our sales team will call you back shortly.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-surface-elevated rounded-2xl p-6 max-w-md w-full border border-border shadow-elevated" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-bold mb-1">Yes, I'm Interested</h3>
        <p className="text-sm text-muted-foreground mb-4">{productName}</p>
        <p className="text-xs text-muted-foreground mb-4">Leave your phone number — our sales team will call you back.</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor="interested-name" className="sr-only">Your name</label>
          <input id="interested-name" name="name" required maxLength={100} placeholder="Your name *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
          <label htmlFor="interested-phone" className="sr-only">Phone number</label>
          <input id="interested-phone" name="phone" required maxLength={20} placeholder="Phone number *" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 py-3 rounded-full border border-border hover:border-accent/40">Cancel</button>
            <button disabled={submitting} type="submit" className="flex-1 py-3 rounded-full bg-gradient-accent text-accent-foreground font-semibold disabled:opacity-50">
              {submitting ? "Sending..." : "I'm Interested"}
            </button>
          </div>
          <p className="text-xs text-center text-muted-foreground pt-2">
            Or call sales directly: <a href="tel:+919870014192" className="text-accent font-medium">+91 98700 14192</a>
          </p>
        </form>
      </div>
    </div>
  );
}
