import { Brain, Code2, Sparkles, Target, TrendingUp, Users, Zap, LayoutGrid } from "lucide-react";

const items = [
  { icon: Brain, title: "Strategy + Design Combined", desc: "Every pixel and every word is anchored to a measurable business outcome." },
  { icon: Code2, title: "SEO-Friendly Development", desc: "Semantic, fast, accessible builds engineered for Core Web Vitals and rankings." },
  { icon: Sparkles, title: "AI Search Optimization Ready", desc: "AEO and GEO frameworks so you appear in ChatGPT, Gemini and Perplexity answers." },
  { icon: Target, title: "Business-Focused Execution", desc: "We optimise for revenue and qualified leads — not vanity metrics." },
  { icon: TrendingUp, title: "Conversion-Driven Systems", desc: "CRO, analytics and tracking woven into every project from day one." },
  { icon: Users, title: "Human Support", desc: "A senior strategist on every account. Real humans on WhatsApp, not bots." },
  { icon: Zap, title: "Fast Turnaround", desc: "Sprints that ship — most websites delivered in 7–25 days." },
  { icon: LayoutGrid, title: "Modern Design Systems", desc: "Brand-aligned, scalable design systems that grow with your business." },
];

export function WhyChoose() {
  return (
    <section className="py-24 md:py-32 bg-surface border-y border-border">
      <div className="mx-auto max-w-7xl container-px">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Why Sitemeyar</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">
            The discipline of an enterprise team, the speed of a startup.
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl bg-card border border-border p-6 hover:shadow-soft transition">
              <div className="h-10 w-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold">{it.title}</h3>
              <p className="mt-1.5 text-sm text-ink-muted">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
