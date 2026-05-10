import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Services } from "@/components/site/Services";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Process } from "@/components/site/Process";
import { FinalCTA } from "@/components/site/FinalCTA";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Websites, SEO, GBP, Paid Ads | Sitemeyar" },
      { name: "description", content: "End-to-end digital growth services: website development, SEO, AI search optimization, GBP, paid ads and visual content." },
      { property: "og:title", content: "Sitemeyar Services" },
      { property: "og:description", content: "End-to-end services that build, rank and scale your business." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="relative pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="relative mx-auto max-w-7xl container-px">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Services</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight max-w-3xl">A complete growth system, engineered for outcomes.</h1>
          <p className="mt-5 text-lg text-ink-muted max-w-2xl">Strategy, design, engineering, SEO and performance media — assembled into one accountable system.</p>
        </div>
      </section>
      <Services />
      <WhyChoose />
      <Process />
      <FinalCTA />
    </SiteLayout>
  );
}
