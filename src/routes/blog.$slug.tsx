import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { getPost, posts, type BlogPost } from "@/data/posts";
import { useEffect, useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} | Sitemeyar Blog` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.excerpt },
          { property: "og:image", content: loaderData.post.cover },
          { property: "og:type", content: "article" },
        ]
      : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: loaderData.post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          },
        ]
      : [],
  }),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData() as { post: BlogPost };
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
      setProgress(Math.min(100, Math.max(0, scrolled * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <SiteLayout>
      <div className="fixed top-16 md:top-18 left-0 right-0 h-0.5 bg-transparent z-40">
        <div className="h-full gradient-primary" style={{ width: `${progress}%` }} />
      </div>

      <article className="pt-12 md:pt-16">
        <div className="mx-auto max-w-7xl container-px">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-primary"><ArrowLeft className="h-4 w-4" /> All articles</Link>
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">{post.category}</p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{post.title}</h1>
            <p className="mt-4 text-lg text-ink-muted">{post.excerpt}</p>
            <p className="mt-5 text-xs text-ink-muted">{post.date} • {post.readTime} • {post.author}</p>
          </div>
          <div className="mt-10 aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden border border-border">
            <img src={post.cover} alt={post.title} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mx-auto max-w-7xl container-px mt-14 grid lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">On this page</p>
              <ul className="mt-3 space-y-2 text-sm">
                {post.toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-ink-muted hover:text-primary transition flex items-start gap-1">
                      <ChevronRight className="h-3.5 w-3.5 mt-0.5 shrink-0" /> {t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="lg:col-span-9 order-1 lg:order-2 max-w-3xl">
            <div className="prose-content space-y-5">
              {post.body.map((b, i) => {
                if (b.type === "h2") return <h2 key={i} id={b.id} className="text-2xl md:text-3xl font-bold mt-10 scroll-mt-28">{b.text}</h2>;
                if (b.type === "h3") return <h3 key={i} className="text-xl font-semibold mt-6">{b.text}</h3>;
                if (b.type === "p") return <p key={i} className="text-base text-foreground/90 leading-[1.8]">{b.text}</p>;
                if (b.type === "ul") return (
                  <ul key={i} className="list-disc pl-5 space-y-1.5 text-foreground/90">
                    {b.items?.map((it, j) => <li key={j}>{it}</li>)}
                  </ul>
                );
                if (b.type === "cta") return (
                  <div key={i} className="my-8 rounded-2xl border border-border bg-surface p-6 md:p-8">
                    <p className="text-sm font-semibold text-primary">Want this implemented for your business?</p>
                    <h3 className="mt-1 text-xl font-bold">Get a free audit + roadmap from Sitemeyar.</h3>
                    <Link to="/contact" className="mt-4 inline-flex px-5 py-2.5 rounded-full text-sm font-semibold text-primary-foreground gradient-primary">Book free consultation</Link>
                  </div>
                );
                return null;
              })}

              <h2 className="text-2xl md:text-3xl font-bold mt-12">Frequently asked questions</h2>
              <div className="divide-y divide-border border-y border-border">
                {post.faqs.map((f) => (
                  <details key={f.q} className="py-4 group">
                    <summary className="cursor-pointer font-semibold list-none flex items-center justify-between">
                      {f.q}
                      <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
                    </summary>
                    <p className="mt-2 text-sm text-ink-muted">{f.a}</p>
                  </details>
                ))}
              </div>

              <div className="mt-12 flex items-center gap-4 rounded-2xl border border-border p-5 bg-card">
                <div className="h-12 w-12 rounded-full gradient-primary text-primary-foreground flex items-center justify-center font-bold">S</div>
                <div>
                  <p className="font-semibold">{post.author}</p>
                  <p className="text-xs text-ink-muted">Strategists, designers and engineers shipping growth at Sitemeyar.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-7xl container-px mt-20 md:mt-28">
          <h2 className="text-2xl md:text-3xl font-bold">Keep reading</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-elegant transition">
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">{p.category}</p>
                  <h3 className="mt-2 font-semibold leading-snug">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-3xl container-px">
            <LeadForm />
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
