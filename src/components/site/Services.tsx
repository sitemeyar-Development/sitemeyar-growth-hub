import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Code2, Search, MapPin, Megaphone, Camera } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Website Development",
    desc: "Conversion-focused, fast, SEO-ready websites built on modern stacks. Custom UX engineered to turn visitors into customers.",
    benefit: "Higher conversion. Lower CAC.",
    span: "lg:col-span-2 lg:row-span-2",
    accent: true,
  },
  {
    icon: Search,
    title: "SEO",
    desc: "Technical, on-page and off-page SEO with AEO/GEO and AI-search optimization for the next era of discovery.",
    benefit: "Compounding organic growth.",
    span: "lg:col-span-2",
  },
  {
    icon: MapPin,
    title: "GBP Optimization",
    desc: "Rank in the local map pack with full Google Business Profile setup, posts, reviews and ranking strategy.",
    benefit: "More calls, directions, sales.",
    span: "lg:col-span-2",
  },
  {
    icon: Megaphone,
    title: "Paid Ads",
    desc: "Meta, Google and YouTube campaigns engineered around ROAS — with creative, tracking and CRO baked in.",
    benefit: "Predictable lead flow.",
    span: "lg:col-span-2",
  },
  {
    icon: Camera,
    title: "Visual Content",
    desc: "Premium graphics, brand-aligned creatives and AI-assisted visual systems that match your brand voice.",
    benefit: "Stop the scroll, build trust.",
    span: "lg:col-span-2",
  },
];

export function Services() {
  return (
    <section className="py-24 md:py-32" id="services">
      <div className="mx-auto max-w-7xl container-px">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Services</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            A complete growth system, not a list of services.
          </h2>
          <p className="mt-4 text-ink-muted">
            Every engagement combines strategy, design, engineering and SEO so your investment compounds — month after month.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-6 gap-4 auto-rows-[minmax(190px,_auto)]">
          {services.map((s) => (
            <article
              key={s.title}
              className={`group relative rounded-2xl border border-border bg-card p-6 md:p-7 hover:shadow-elegant hover:-translate-y-0.5 transition ${s.span} ${s.accent ? "overflow-hidden" : ""}`}
            >
              {s.accent && <div className="absolute inset-0 gradient-mesh opacity-60 pointer-events-none" />}
              <div className="relative flex flex-col h-full">
                <div className="h-11 w-11 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground shadow-elegant">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl md:text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.desc}</p>
                <p className="mt-4 text-xs font-medium text-primary">{s.benefit}</p>
                <Link to="/services" className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:text-primary transition">
                  Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
