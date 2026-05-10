const steps = [
  { n: "01", t: "Discovery Call", d: "We map your business, customer, and growth bottlenecks." },
  { n: "02", t: "Strategy Planning", d: "A custom roadmap covering site, SEO, GBP, ads and content." },
  { n: "03", t: "Design & Development", d: "Conversion-focused UX, semantic build, on-page SEO baked in." },
  { n: "04", t: "Optimization", d: "Speed, accessibility, schema, AI-search and CRO tuning." },
  { n: "05", t: "Launch", d: "Migration, tracking, analytics and a clean go-live." },
  { n: "06", t: "Growth Support", d: "Monthly reporting, iteration and continuous performance gains." },
];

export function Process() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl container-px">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Process</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">A proven path from kickoff to compounding growth.</h2>
        </div>
        <div className="mt-14 relative">
          <div className="hidden md:block absolute left-0 right-0 top-9 h-px bg-border" />
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="relative">
                <div className="h-[72px] flex items-end">
                  <div className="h-9 w-9 rounded-full gradient-primary text-primary-foreground text-sm font-bold flex items-center justify-center shadow-elegant relative z-10">
                    {s.n}
                  </div>
                </div>
                <h3 className="mt-4 font-semibold">{s.t}</h3>
                <p className="mt-1 text-sm text-ink-muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
