import { LeadForm } from "./LeadForm";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-60 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Let's build together</p>
          <h2 className="mt-3 text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Your next 12 months of growth <span className="text-gradient">starts with one call.</span>
          </h2>
          <p className="mt-5 text-ink-muted text-lg max-w-xl">
            Get a free strategy session and a personalised growth audit. No fluff, no
            pushy sales — just a clear, prioritised plan you can act on this week.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ink-muted">
            <li>• 30-minute discovery call with a senior strategist</li>
            <li>• Free website + SEO + GBP audit</li>
            <li>• Custom roadmap delivered within 48 hours</li>
          </ul>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
