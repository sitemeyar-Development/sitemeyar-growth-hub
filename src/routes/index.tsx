import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { Services } from "@/components/site/Services";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Portfolio } from "@/components/site/Portfolio";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { posts } from "@/data/posts";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const featured = posts.slice(0, 3);
  return (
    <SiteLayout>
      <Hero />
      <TrustStrip />
      <Services />
      <WhyChoose />
      <Portfolio limit={6} />
      <Process />
      <Testimonials />

      {/* Blog teaser */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl container-px">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-primary">Insights</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">Field notes from the growth frontline.</h2>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">All articles <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group rounded-2xl overflow-hidden border border-border bg-card hover:shadow-elegant transition">
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">{p.category}</p>
                  <h3 className="mt-2 font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-muted line-clamp-2">{p.excerpt}</p>
                  <p className="mt-4 text-xs text-ink-muted">{p.date} • {p.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <FinalCTA />
    </SiteLayout>
  );
}
