import { useState, FormEvent } from "react";
import { MessageCircle, Mail, ArrowRight } from "lucide-react";

const services = ["Website Development", "SEO", "GBP Optimization", "Paid Ads", "Visual Content", "AI Search Optimization", "Other"];

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState({ business: "", name: "", phone: "", website: "", email: "", service: services[0], message: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const text = () =>
    `New Inquiry — Sitemeyar%0A%0ABusiness: ${form.business}%0AContact: ${form.name}%0APhone: ${form.phone}%0AWebsite: ${form.website}%0AEmail: ${form.email}%0AService: ${form.service}%0A%0AMessage:%0A${form.message}`;

  const onWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/8801532202824?text=${text()}`, "_blank");
  };
  const onEmail = () => {
    window.location.href = `mailto:sitemeyar.work@gmail.com?subject=New Inquiry from ${form.business || form.name}&body=${text().replace(/%0A/g, "\n")}`;
  };

  return (
    <form onSubmit={onWhatsApp} className={`rounded-3xl border border-border bg-card p-6 md:p-8 shadow-elegant ${compact ? "" : ""}`}>
      <h3 className="text-xl font-semibold">Tell us about your business</h3>
      <p className="text-sm text-ink-muted mt-1">We respond within a few hours, on WhatsApp or email.</p>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Business Name" value={form.business} onChange={set("business")} required />
        <Field label="Contact Person" value={form.name} onChange={set("name")} required />
        <Field label="Phone Number" value={form.phone} onChange={set("phone")} required type="tel" />
        <Field label="Website URL" value={form.website} onChange={set("website")} placeholder="https://" />
        <Field label="Email" value={form.email} onChange={set("email")} type="email" required />
        <div>
          <label className="text-xs font-semibold text-ink-muted">Service Required</label>
          <select value={form.service} onChange={set("service")} className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="text-xs font-semibold text-ink-muted">Message</label>
          <textarea value={form.message} onChange={set("message")} rows={4} className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Goals, timeline, anything we should know..." />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-primary-foreground gradient-primary shadow-elegant">
          <MessageCircle className="h-4 w-4" /> Send via WhatsApp <ArrowRight className="h-4 w-4" />
        </button>
        <button type="button" onClick={onEmail} className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-border hover:border-primary/40 hover:text-primary transition">
          <Mail className="h-4 w-4" /> Send Email
        </button>
      </div>
    </form>
  );
}

function Field({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-semibold text-ink-muted">{label}</label>
      <input {...p} className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
    </div>
  );
}
