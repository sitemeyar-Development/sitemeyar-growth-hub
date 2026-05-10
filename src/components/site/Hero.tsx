import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, BarChart3, Search, TrendingUp, Globe2, Bot, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero pointer-events-none" />
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-70" />
      <div className="relative mx-auto max-w-7xl container-px pt-20 pb-24 md:pt-28 md:pb-32 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface/60 backdrop-blur text-xs font-medium text-ink-muted"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            AI-era growth, built for measurable results
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            Turn your online presence into a{" "}
            <span className="text-gradient">client-generating machine</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-lg text-ink-muted max-w-2xl"
          >
            We build conversion-focused websites, scalable SEO systems, AI-search visibility,
            GBP growth and performance marketing campaigns that help businesses grow sustainably.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-primary-foreground gradient-primary shadow-elegant hover:opacity-95 transition">
              Book Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold border border-border bg-card hover:border-primary/40 hover:text-primary transition">
              Get Free Audit
            </Link>
          </motion.div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted">
            {["SEO Optimized","AI Search Ready","Fast Loading","Mobile Optimized","Conversion Focused"].map(t => (
              <div key={t} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-primary"/> {t}</div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative h-[460px] md:h-[540px]">
          <FloatingDashboard />
        </div>
      </div>
    </section>
  );
}

function FloatingDashboard() {
  return (
    <div className="relative w-full h-full">
      {/* Main dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute right-0 top-4 w-[92%] rounded-2xl border border-border bg-card shadow-elegant overflow-hidden"
      >
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-surface">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          <span className="ml-3 text-[11px] text-ink-muted">analytics.sitemeyar.com</span>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-muted">Organic traffic</p>
              <p className="text-2xl font-bold">+184%</p>
            </div>
            <div className="text-xs px-2 py-1 rounded-full bg-primary-soft text-primary font-semibold">Last 90 days</div>
          </div>
          <Sparkline />
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { l: "Keywords", v: "1,284", icon: Search },
              { l: "Conv.", v: "6.2%", icon: TrendingUp },
              { l: "GBP calls", v: "+312", icon: BarChart3 },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-border p-3">
                <s.icon className="h-4 w-4 text-primary" />
                <p className="mt-2 text-sm font-semibold">{s.v}</p>
                <p className="text-[11px] text-ink-muted">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
        className="absolute left-0 bottom-8 w-[78%] rounded-2xl border border-border bg-card shadow-soft p-4"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground"><Bot className="h-4 w-4" /></div>
          <div>
            <p className="text-xs font-semibold">AI Search Visibility</p>
            <p className="text-[11px] text-ink-muted">ChatGPT • Gemini • Perplexity</p>
          </div>
          <span className="ml-auto text-[11px] font-semibold text-primary">Top 3</span>
        </div>
        <div className="space-y-2">
          {[78, 92, 64].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[10px] w-10 text-ink-muted">Q{i+1}</span>
              <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full gradient-primary rounded-full" style={{ width: `${w}%` }} />
              </div>
              <span className="text-[10px] tabular-nums">{w}%</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }}
        className="absolute -top-2 left-2 rounded-xl border border-border bg-card shadow-soft px-3 py-2.5 flex items-center gap-2"
      >
        <Globe2 className="h-4 w-4 text-primary" />
        <div>
          <p className="text-[11px] text-ink-muted leading-none">Global rank</p>
          <p className="text-sm font-semibold leading-tight">#1 in your area</p>
        </div>
      </motion.div>
    </div>
  );
}

function Sparkline() {
  const points = [10, 18, 14, 22, 30, 28, 38, 44, 40, 52, 60, 72];
  const max = Math.max(...points);
  const w = 280, h = 70;
  const step = w / (points.length - 1);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${i*step},${h - (p / max) * h}`).join(" ");
  const area = `${path} L ${w},${h} L 0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-20">
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.48 0.27 268)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="oklch(0.48 0.27 268)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#g)" />
      <path d={path} fill="none" stroke="oklch(0.48 0.27 268)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
