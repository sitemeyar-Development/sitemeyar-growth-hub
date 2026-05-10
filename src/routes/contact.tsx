import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { LeadForm } from "@/components/site/LeadForm";
import { FAQ } from "@/components/site/FAQ";
import { MessageCircle, Mail, Facebook, Instagram, Linkedin, AtSign } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Book a Free Consultation | Sitemeyar" },
      { name: "description", content: "Talk to Sitemeyar. Get a free audit, custom roadmap and a senior strategist on your project — usually within a few hours." },
      { property: "og:title", content: "Contact Sitemeyar" },
      { property: "og:description", content: "Free audit + custom roadmap, delivered within 48 hours." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="relative pt-20 pb-16 md:pt-28">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="relative mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-primary">Contact</p>
            <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">Let's build your <span className="text-gradient">growth engine.</span></h1>
            <p className="mt-5 text-lg text-ink-muted max-w-xl">A senior strategist will reply within a few hours. Tell us about your business and we'll send a free audit + roadmap.</p>

            <div className="mt-8 space-y-3">
              <a href="https://wa.me/8801532202824" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 hover:border-primary/40 transition">
                <div className="h-10 w-10 rounded-xl gradient-primary text-primary-foreground flex items-center justify-center"><MessageCircle className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs text-ink-muted">WhatsApp</p>
                  <p className="font-semibold">01532202824</p>
                </div>
              </a>
              <a href="mailto:sitemeyar.work@gmail.com" className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 hover:border-primary/40 transition">
                <div className="h-10 w-10 rounded-xl gradient-primary text-primary-foreground flex items-center justify-center"><Mail className="h-5 w-5" /></div>
                <div>
                  <p className="text-xs text-ink-muted">Email</p>
                  <p className="font-semibold">sitemeyar.work@gmail.com</p>
                </div>
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a href="https://www.facebook.com/sitemeyar" aria-label="Facebook" target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-border hover:text-primary"><Facebook className="h-4 w-4" /></a>
              <a href="https://www.instagram.com/sitemeyar/" aria-label="Instagram" target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-border hover:text-primary"><Instagram className="h-4 w-4" /></a>
              <a href="https://linkedin.com/company/sitemeyar/" aria-label="LinkedIn" target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-border hover:text-primary"><Linkedin className="h-4 w-4" /></a>
              <a href="https://www.threads.com/@sitemeyar" aria-label="Threads" target="_blank" rel="noreferrer" className="p-2.5 rounded-full border border-border hover:text-primary"><AtSign className="h-4 w-4" /></a>
            </div>
          </div>

          <LeadForm />
        </div>
      </section>

      <FAQ />
    </SiteLayout>
  );
}
