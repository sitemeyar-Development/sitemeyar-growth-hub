import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { FinalCTA } from "@/components/site/FinalCTA";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Download } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Build. Rank. Scale. | Sitemeyar" },
      { name: "description", content: "Sitemeyar is a digital growth agency with 5+ years of international experience helping brands build, rank and scale." },
      { property: "og:title", content: "About Sitemeyar" },
      { property: "og:description", content: "We help businesses build, rank, and scale through modern web, SEO, AI search and growth marketing." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative pt-20 pb-16 md:pt-28">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="relative mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-primary">About</p>
            <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">A growth team obsessed with <span className="text-gradient">measurable outcomes.</span></h1>
            <p className="mt-5 text-lg text-ink-muted">Sitemeyar is a digital growth agency with 5+ years of international experience. We help local businesses, startups and enterprises build modern websites, rank in search and AI engines, and scale predictably with paid media.</p>
            <a href="/Sitemeyar_Company_Profile.pdf" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-border hover:border-primary/40 hover:text-primary transition">
              <Download className="h-4 w-4" /> Download Company Profile
            </a>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl gradient-mesh border border-border overflow-hidden grid place-items-center">
            <div className="text-center px-6">
              <p className="text-6xl md:text-7xl font-bold text-gradient">5+ yrs</p>
              <p className="mt-2 text-ink-muted">in the international market</p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[["120+","Clients"],["12+","Countries"],["18+","Industries"]].map(([v,l]) => (
                  <div key={l} className="rounded-2xl bg-card border border-border p-4">
                    <p className="text-xl font-bold">{v}</p>
                    <p className="text-[11px] text-ink-muted">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid md:grid-cols-3 gap-8">
          {[
            { t: "Mission", d: "Help every business we touch build a digital presence that compounds — month after month." },
            { t: "Approach", d: "Strategy → design → engineering → optimisation → growth. One accountable team." },
            { t: "Promise", d: "Real humans, transparent reporting, and outcomes you can take to your board." },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-border bg-card p-7">
              <h3 className="text-lg font-semibold">{b.t}</h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <WhyChoose />
      <FinalCTA />
    </SiteLayout>
  );
}
