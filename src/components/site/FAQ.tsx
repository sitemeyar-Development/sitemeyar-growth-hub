import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const faqs = [
  { q: "How long does it take to rank on Google?", a: "Most clients see meaningful movement in 60–90 days, with strong compounding growth between months 4–9. Local GBP results often appear within the first 30 days." },
  { q: "What is AI Search Optimization (AEO/GEO)?", a: "AEO and GEO prepare your brand to appear inside AI answers from ChatGPT, Gemini, Perplexity and AI Overviews — using semantic content, schema and entity-based optimisation." },
  { q: "Do you work with international clients?", a: "Yes. We've shipped projects across 12+ countries including the UAE, USA, UK and India. Async-friendly with weekly syncs." },
  { q: "How is GBP optimization different from regular SEO?", a: "GBP focuses on the local map pack — categories, services, posts, photos, reviews, geo-relevance — to drive calls, directions and walk-ins from your area." },
  { q: "Can you manage paid ads with SEO?", a: "Absolutely. Our growth retainers blend SEO, GBP and paid ads with shared tracking so each channel amplifies the others." },
  { q: "Do you provide visual content with marketing?", a: "Yes — brand-aligned graphics, ad creatives and AI-assisted visual systems are built in to most engagements." },
  { q: "Will my website be mobile-friendly and fast?", a: "Every site we ship targets >90 PageSpeed, perfect responsive layouts, and Core Web Vitals in the green." },
  { q: "What does a custom package include?", a: "Anything off the standard menu — custom stack websites, multi-region SEO, large e-commerce builds. Just message us on WhatsApp." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32" id="faq">
      <div className="mx-auto max-w-4xl container-px">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">FAQ</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">Questions, answered.</h2>
        </div>
        <div className="mt-12 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left py-5 flex items-center justify-between gap-6 hover:text-primary transition"
              >
                <span className="font-semibold">{f.q}</span>
                {open === i ? <Minus className="h-5 w-5 text-primary shrink-0" /> : <Plus className="h-5 w-5 text-ink-muted shrink-0" />}
              </button>
              <div className={`overflow-hidden transition-all ${open === i ? "max-h-96 pb-5" : "max-h-0"}`}>
                <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
