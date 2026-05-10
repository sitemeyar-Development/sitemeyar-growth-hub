import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { posts } from "@/data/posts";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Insights on SEO, AI Search & Growth | Sitemeyar" },
      { name: "description", content: "Long-form, practical insights on website development, SEO, AEO, GEO, AI search, GBP and paid media." },
      { property: "og:title", content: "Sitemeyar Blog" },
      { property: "og:description", content: "Field notes from the growth frontline." },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [feat, ...rest] = posts;
  return (
    <SiteLayout>
      <section className="relative pt-20 pb-12 md:pt-28">
        <div className="absolute inset-0 gradient-hero pointer-events-none" />
        <div className="relative mx-auto max-w-7xl container-px">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">Blog</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight max-w-3xl">Insights for operators serious about growth.</h1>
          <p className="mt-5 text-lg text-ink-muted max-w-2xl">Practical, long-form playbooks on websites, SEO, AI search, GBP and performance marketing.</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl container-px">
          <Link to="/blog/$slug" params={{ slug: feat.slug }} className="group grid lg:grid-cols-2 gap-8 rounded-3xl border border-border bg-card overflow-hidden hover:shadow-elegant transition">
            <div className="aspect-[16/10] lg:aspect-auto bg-muted overflow-hidden">
              <img src={feat.cover} alt={feat.title} className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Featured • {feat.category}</p>
              <h2 className="mt-3 text-2xl md:text-4xl font-bold leading-tight">{feat.title}</h2>
              <p className="mt-4 text-ink-muted">{feat.excerpt}</p>
              <p className="mt-5 text-xs text-ink-muted">{feat.date} • {feat.readTime}</p>
            </div>
          </Link>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-elegant transition">
                <div className="aspect-[16/10] bg-muted overflow-hidden">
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
    </SiteLayout>
  );
}
