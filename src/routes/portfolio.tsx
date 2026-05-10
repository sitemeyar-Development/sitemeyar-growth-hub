import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Portfolio } from "@/components/site/Portfolio";
import { FinalCTA } from "@/components/site/FinalCTA";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Web, SEO and GBP Case Studies | Sitemeyar" },
      { name: "description", content: "Browse Sitemeyar's portfolio: websites, SEO and GBP results across travel, real estate, healthcare, e-commerce and more." },
      { property: "og:title", content: "Sitemeyar Portfolio" },
      { property: "og:description", content: "Real builds, real results — across 12+ countries and 18+ industries." },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <SiteLayout>
      <section className="relative pt-20 pb-4 md:pt-28">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="relative mx-auto max-w-7xl container-px">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Portfolio</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight max-w-3xl">Selected work, real results.</h1>
          <p className="mt-5 text-lg text-ink-muted max-w-2xl">Travel, real estate, healthcare, dental, legal, e-commerce, interior design — every project shipped to drive measurable business outcomes.</p>
        </div>
      </section>
      <Portfolio />
      <CaseStudy />
      <FinalCTA />
    </SiteLayout>
  );
}

function CaseStudy() {
  const phases = [
    { t: "Problem", d: "Baker Street Dental was invisible in local search and losing booked appointments to faster competitors." },
    { t: "Strategy", d: "GBP rebuild, conversion-focused site refresh, schema-rich service pages and a review acquisition system." },
    { t: "Execution", d: "Site shipped in 18 days. GBP optimised across 9 secondary categories. Weekly posts and 5-star review flow." },
    { t: "Result", d: "3.4× more booked appointments in 90 days. Top-3 in the local map pack for 12 high-intent keywords." },
  ];
  return (
    <section className="py-24 md:py-32 bg-surface border-y border-border">
      <div className="mx-auto max-w-7xl container-px">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary">Case Study</p>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight max-w-3xl">From invisible to top-3 in 90 days.</h2>
        <div className="mt-12 grid md:grid-cols-4 gap-4">
          {phases.map((p, i) => (
            <div key={p.t} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs font-semibold text-primary">0{i+1}</p>
              <h3 className="mt-2 text-lg font-semibold">{p.t}</h3>
              <p className="mt-2 text-sm text-ink-muted">{p.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-4">
          {[
            { l: "Booked appointments", v: "3.4×" },
            { l: "Top-3 keywords", v: "12" },
            { l: "Profile actions / mo", v: "+612%" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-6">
              <p className="text-3xl font-bold text-gradient">{s.v}</p>
              <p className="mt-1 text-sm text-ink-muted">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
