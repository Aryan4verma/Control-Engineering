import { useState } from "react";
import { MessageCircle, Mail, Phone, X, Plus } from "lucide-react";

const WHATSAPP = "919870014192";
const EMAIL = "controlengineering.mfg@gmail.com";

const contacts = [
  { label: "Sales & Inquiry", phone: "+91 98700 14192" },
  { label: "Design & Drawing", phone: "+91 99742 14669" },
  { label: "Technical Query", phone: "+91 98255 07033" },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 rounded-2xl glass shadow-elevated border border-border p-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="text-xs uppercase tracking-widest text-accent mb-2">Control Engineering</div>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 py-2 text-sm hover:text-accent transition-colors break-all">
            <Mail className="w-4 h-4 shrink-0 text-accent" /> {EMAIL}
          </a>
          <div className="border-t border-border my-2" />
          {contacts.map((c) => (
            <a key={c.label} href={`tel:${c.phone.replace(/\s/g, "")}`} className="flex items-center justify-between gap-2 py-1.5 text-xs hover:text-accent transition-colors">
              <span className="text-muted-foreground">{c.label}</span>
              <span className="font-semibold flex items-center gap-1"><Phone className="w-3 h-3" />{c.phone}</span>
            </a>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <a
          href={`https://wa.me/${WHATSAPP}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="w-13 h-13 p-3 rounded-full bg-[#25D366] text-white shadow-elevated hover:scale-110 transition-transform flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a
          href={`mailto:${EMAIL}`}
          aria-label="Email"
          className="w-13 h-13 p-3 rounded-full bg-accent text-accent-foreground shadow-elevated hover:scale-110 transition-transform flex items-center justify-center"
        >
          <Mail className="w-6 h-6" />
        </a>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Contact options"
          className="w-13 h-13 p-3 rounded-full bg-primary text-primary-foreground shadow-elevated hover:scale-110 transition-transform flex items-center justify-center border border-border"
        >
          {open ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
