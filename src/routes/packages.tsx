import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Check, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Packages — Website, SEO and GBP Pricing | Sitemeyar" },
      { name: "description", content: "Transparent monthly packages for website development, SEO and Google Business Profile optimization. Starter, Growth and Enterprise tiers." },
      { property: "og:title", content: "Sitemeyar Packages" },
      { property: "og:description", content: "Transparent pricing for websites, SEO and GBP. Pick a tier or request a custom plan." },
    ],
  }),
  component: PackagesPage,
});

const groups = [
  {
    name: "Website Development",
    tiers: [
      { name: "New Entrepreneur", price: "BDT 14,999", interval: "one-time", items: ["3 page website", "Mobile friendly", "Basic design", "Lead capture setup", "SEO feature ready", "Secure setup", "Delivery — 7 days"] },
      { name: "Growing Business", price: "BDT 24,999", interval: "/ month", featured: true, badge: "Most Popular", items: ["7 page website", "Custom design", "Mobile friendly", "Speed optimised", "SEO setup ready", "Blog page", "Security setup", "Lead capture", "Delivery — 15 days"] },
      { name: "Market Leader", price: "BDT 39,999", interval: "/ month", items: ["10–12 page website", "Advanced design", "Mobile friendly", "Full SEO setup", "Blog page", "Proper layout", "Payment gateway", "Delivery — 20–25 days"] },
    ],
  },
  {
    name: "SEO",
    tiers: [
      { name: "Starter", price: "BDT 24,999", interval: "/ month", items: ["On-page", "Off-page", "Technical", "2 blogs", "Foundational backlinks"] },
      { name: "Professional", price: "BDT 34,999", interval: "/ month", featured: true, badge: "Best Value", items: ["On-page", "Off-page", "Technical", "5 blogs", "Foundational backlinks"] },
      { name: "Enterprise", price: "BDT 49,999", interval: "/ month", items: ["On-page", "Off-page", "Technical", "8 blogs", "Foundational backlinks"] },
    ],
  },
  {
    name: "Google Business Profile",
    tiers: [
      { name: "Starter", price: "BDT 5,999", interval: "/ month", items: ["Basic optimization", "4 posts/month", "Basic keyword setup", "Standard management", "Photo uploads"] },
      { name: "Growth", price: "BDT 9,999", interval: "/ month", featured: true, badge: "Best Value", items: ["Full profile optimization", "8 posts/month", "Advanced keyword setup", "Review strategy included", "Photo & post management"] },
    ],
  },
];

function Tier({ t }: { t: typeof groups[0]["tiers"][0] }) {
  return (
    <div className={`relative rounded-3xl border p-7 ${t.featured ? "border-transparent bg-gradient-to-br from-primary to-[oklch(0.42_0.28_270)] text-primary-foreground shadow-elegant" : "border-border bg-card"}`}>
      {t.badge && (
        <span className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-semibold ${t.featured ? "bg-white text-primary" : "bg-primary text-primary-foreground"}`}>{t.badge}</span>
      )}
      <h3 className="text-lg font-semibold">{t.name}</h3>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-3xl font-bold">{t.price}</span>
        <span className={`text-xs ${t.featured ? "opacity-90" : "text-ink-muted"}`}>{t.interval}</span>
      </div>
      <ul className="mt-5 space-y-2.5">
        {t.items.map((i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <Check className={`h-4 w-4 mt-0.5 shrink-0 ${t.featured ? "" : "text-primary"}`} />
            {i}
          </li>
        ))}
      </ul>
      <Link to="/contact" className={`mt-7 inline-flex w-full items-center justify-center px-4 py-2.5 rounded-full text-sm font-semibold ${t.featured ? "bg-white text-primary hover:opacity-90" : "gradient-primary text-primary-foreground"}`}>
        Get Started
      </Link>
    </div>
  );
}

function PackagesPage() {
  return (
    <SiteLayout>
      <section className="relative pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="relative mx-auto max-w-7xl container-px text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Packages</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">Transparent pricing. <span className="text-gradient">Outsized outcomes.</span></h1>
          <p className="mt-5 text-lg text-ink-muted max-w-2xl mx-auto">Choose a package that matches where you are — or contact us for a fully custom plan.</p>
          <div className="mt-6 inline-flex items-center gap-1 text-xs text-ink-muted">
            {[1,2,3,4,5].map(i=> <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />)}
            <span className="ml-2">5.0 average client rating</span>
          </div>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.name} className="py-16">
          <div className="mx-auto max-w-7xl container-px">
            <h2 className="text-2xl md:text-3xl font-bold">{g.name} <span className="text-ink-muted">— Packages</span></h2>
            <div className={`mt-8 grid gap-6 ${g.tiers.length === 2 ? "md:grid-cols-2 max-w-3xl" : "md:grid-cols-3"}`}>
              {g.tiers.map((t) => <Tier key={t.name} t={t} />)}
            </div>
          </div>
        </section>
      ))}

      <FinalCTA />
    </SiteLayout>
  );
}
