import { Star, Check } from "lucide-react";

const reviews = [
  { name: "Rashed K.", role: "Founder, Cleaning Co.", text: "Calls from Google increased almost overnight after the GBP rebuild. Sitemeyar simply gets local SEO.", rating: 5, type: "review" },
  { name: "Maya I.", role: "Marketing Lead, Clinic", text: "The website is finally a real sales asset — fast, clear, and converting. Booked appointments are up 3.4×.", rating: 5, type: "review" },
  { name: "Daniel S.", role: "E-com Owner", text: "Best agency we've worked with. Strategy → execution → reporting was tight. ROAS is now consistent.", rating: 5, type: "review" },
];

const chats = [
  { author: "Client", color: "bg-card", msgs: ["Just saw the new traffic report 🔥", "Calls are way up this week!"] },
  { author: "Sitemeyar", color: "gradient-primary text-primary-foreground", msgs: ["That's the GBP optimisation kicking in ✨", "Want me to push the next batch of posts?"] },
  { author: "Client", color: "bg-card", msgs: ["Yes please. Send me the package upgrade too 💼"] },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-surface border-y border-border">
      <div className="mx-auto max-w-7xl container-px grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Loved by operators</p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">Results that earn referrals.</h2>
          <p className="mt-4 text-ink-muted">From local clinics to enterprise real-estate brands, our clients keep coming back — and bringing friends.</p>

          <div className="mt-8 space-y-4">
            {reviews.map((r) => (
              <div key={r.name} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-3 text-sm leading-relaxed">"{r.text}"</p>
                <p className="mt-3 text-xs text-ink-muted"><span className="font-semibold text-foreground">{r.name}</span> — {r.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp-style chat */}
        <div className="relative">
          <div className="rounded-3xl border border-border bg-[oklch(0.97_0.02_150)] p-4 md:p-6 shadow-elegant">
            <div className="flex items-center gap-3 pb-3 border-b border-border/60">
              <div className="h-10 w-10 rounded-full gradient-primary text-primary-foreground flex items-center justify-center text-sm font-bold">S</div>
              <div>
                <p className="text-sm font-semibold">Sitemeyar</p>
                <p className="text-[11px] text-ink-muted flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-green-500" /> online</p>
              </div>
              <Check className="ml-auto h-4 w-4 text-primary" />
            </div>
            <div className="mt-4 space-y-3">
              {chats.map((c, i) => (
                <div key={i} className={`flex ${c.author === "Sitemeyar" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] space-y-1.5`}>
                    {c.msgs.map((m, j) => (
                      <div key={j} className={`px-3.5 py-2 rounded-2xl text-sm shadow-soft ${c.color} ${c.author === "Sitemeyar" ? "rounded-br-sm" : "rounded-bl-sm"}`}>
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
