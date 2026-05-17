import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const OWNER_EMAIL = "controlengineering.mfg@gmail.com";
const EMAILJS_SERVICE_ID = "service_controlengineeri";
const EMAILJS_TEMPLATE_ID = "template_t8p6at4";
const EMAILJS_PUBLIC_KEY = "yVzI2EKDkIlWLKr-m";

type ContactSearch = { product?: string };

export const Route = createFileRoute("/_site/contact")({
  component: ContactPage,
  validateSearch: (search: Record<string, unknown>): ContactSearch => ({
    product: typeof search.product === "string" ? search.product : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Contact Us | Control Engineering" },
      { name: "description", content: "Get in touch with our valve engineering team for quotes, technical specifications, and project consultations." },
    ],
  }),
});

function ContactPage() {
  const { product } = Route.useSearch();
  const [submitting, setSubmitting] = useState(false);
  const [defaultMessage, setDefaultMessage] = useState("");

  useEffect(() => {
    if (product) {
      setDefaultMessage(
        `Hello, I'm interested in your "${product}". Please share more details, pricing, and lead time. Thank you.`
      );
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "");
    const company = String(form.get("company") || "");
    const message = String(form.get("message") || "");
    const productName = product || "General Inquiry";

    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      toast.error("Please fill in name, email, phone, and message.");
      setSubmitting(false);
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      toast.error("Please enter a valid email address.");
      setSubmitting(false);
      return;
    }

    // Best-effort copy in our database (non-blocking).
    void supabase
      .from("inquiries")
      .insert({ name, email, phone, company, message, product: productName });

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name,
          email,
          company: company || "N/A",
          phone,
          message,
          product: productName,
          reply_to: email,
          to_email: OWNER_EMAIL,
          subject: `New Inquiry from ${name}`,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      console.log("EmailJS sent:", response.status, response.text);
      toast.success("Thank you for your inquiry. Our team will contact you shortly.");
      formEl.reset();
      setDefaultMessage("");
    } catch (err) {
      console.error("EmailJS send failed:", err);
      const detail =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err && "text" in err
          ? String((err as { text: unknown }).text)
          : "Unknown error";
      toast.error(`Could not send message: ${detail}. Please call +91 98700 14192.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-accent text-sm uppercase tracking-widest mb-3">Contact</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Let's talk specifications</h1>
          <p className="text-lg text-muted-foreground">Tell us about your project. Our engineering team typically responds within 24 hours.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="space-y-6">
            {[
              { icon: Phone, title: "Sales & Inquiry", text: "+91 98700 14192" },
              { icon: Phone, title: "Design & Drawing", text: "+91 99742 14669" },
              { icon: Phone, title: "Technical Query", text: "+91 98255 07033" },
              { icon: Mail, title: "Email", text: "controlengineering.mfg@gmail.com" },
              { icon: MapPin, title: "Company", text: "Control Engineering\nPrecision Industrial Valve Manufacturer" },
            ].map((c) => (
              <div key={c.title} className="p-6 rounded-2xl bg-gradient-card border border-border">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                  <c.icon className="w-5 h-5 text-accent" />
                </div>
                <h2 className="font-bold mb-1 text-base">{c.title}</h2>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{c.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-2 p-8 rounded-2xl bg-gradient-card border border-border space-y-4">
            {product && (
              <div className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm">
                <span className="text-muted-foreground">Inquiring about:</span>{" "}
                <span className="font-semibold text-accent">{product}</span>
              </div>
            )}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="text-sm font-medium block mb-1.5">Full Name *</label>
                <input id="contact-name" name="name" required className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
              </div>
              <div>
                <label htmlFor="contact-email" className="text-sm font-medium block mb-1.5">Your Email *</label>
                <input id="contact-email" name="email" type="email" required className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
              </div>
              <div>
                <label htmlFor="contact-phone" className="text-sm font-medium block mb-1.5">Phone *</label>
                <input id="contact-phone" name="phone" type="tel" required className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
              </div>
              <div>
                <label htmlFor="contact-company" className="text-sm font-medium block mb-1.5">Company</label>
                <input id="contact-company" name="company" className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="text-sm font-medium block mb-1.5">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                value={defaultMessage}
                onChange={(e) => setDefaultMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent outline-none resize-none"
                placeholder="Tell us about your project, valve specifications, quantities, etc."
              />
            </div>
            <button disabled={submitting} type="submit" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-accent text-accent-foreground font-semibold disabled:opacity-50 hover:shadow-glow transition-all">
              <Send className="w-4 h-4" /> {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
