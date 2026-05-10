import { Link } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import smt from "@/assets/portfolio-smt.jpg";
import daniel from "@/assets/portfolio-daniel.jpg";
import sobha from "@/assets/portfolio-sobha.jpg";
import baker from "@/assets/portfolio-baker.jpg";
import amedisys from "@/assets/portfolio-amedisys.jpg";
import oliz from "@/assets/portfolio-oliz.jpg";
import mike from "@/assets/portfolio-mike.jpg";

export const portfolioItems = [
  { img: smt, name: "Sarah Modern Tours & Travels", industry: "Travel Agency", url: "https://smttuae.com/", result: "+62% inbound leads in 90 days" },
  { img: daniel, name: "Restaurant Daniel", industry: "Restaurant & Food", url: "https://www.danielnyc.com/", result: "Premium reservation funnel rebuilt" },
  { img: sobha, name: "Sobha Realty", industry: "Real Estate", url: "https://sobharealty.com/", result: "Enterprise property catalog UX" },
  { img: baker, name: "Baker Street Dental", industry: "Dental Clinic", url: "https://www.bakerstreetdental.com/", result: "3.4× more booked appointments" },
  { img: amedisys, name: "Amedisys Home Health", industry: "Healthcare", url: "https://www.amedisys.com/", result: "Healthcare conversion redesign" },
  { img: oliz, name: "Oliz Store", industry: "E-commerce", url: "https://www.olizstore.com/", result: "Optimized PDP & checkout flow" },
  { img: mike, name: "Mike Murphy Law Group", industry: "Law Firm", url: "https://www.mikemurphylawgroup.com/", result: "Local SEO + lead capture" },
];

export function Portfolio({ limit }: { limit?: number }) {
  const items = limit ? portfolioItems.slice(0, limit) : portfolioItems;
  return (
    <section className="py-24 md:py-32" id="portfolio">
      <div className="mx-auto max-w-7xl container-px">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary">Portfolio</p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">Work that ships, ranks and scales.</h2>
            <p className="mt-4 text-ink-muted">A glimpse into recent builds across travel, real estate, healthcare, e-commerce and more.</p>
          </div>
          <a href="/Sitemeyar_Website_Development_Portfolio.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border border-border hover:border-primary/40 hover:text-primary transition">
            <Download className="h-4 w-4" /> Full Portfolio PDF
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p) => (
            <article key={p.name} className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-elegant transition">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img src={p.img} alt={`${p.name} website`} loading="lazy" className="h-full w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-primary">{p.industry}</p>
                <h3 className="mt-1.5 text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{p.result}</p>
                <div className="mt-4 flex items-center gap-2">
                  <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    Visit site <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <span className="text-border">•</span>
                  <Link to="/contact" className="text-sm text-ink-muted hover:text-foreground">Request case study</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
