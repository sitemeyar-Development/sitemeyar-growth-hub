export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  cover: string;
  toc: { id: string; label: string }[];
  body: { type: "h2" | "h3" | "p" | "ul" | "cta"; id?: string; text?: string; items?: string[] }[];
  faqs: { q: string; a: string }[];
};

const cover = (seed: string) => `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=1600&q=80`;

export const posts: BlogPost[] = [
  {
    slug: "modern-website-development-2026",
    title: "Modern Website Development in 2026: A Strategic Playbook for Growth",
    excerpt: "What separates a website that converts from one that just looks good — and how to architect for SEO, AI search and conversion from day one.",
    category: "Website Development",
    readTime: "10 min read",
    date: "May 02, 2026",
    author: "Sitemeyar Team",
    cover: cover("1551434678-e076c223a692"),
    toc: [
      { id: "intro", label: "Why your website is your hardest-working employee" },
      { id: "stack", label: "Choosing the right stack" },
      { id: "ux", label: "Conversion-focused UX" },
      { id: "seo", label: "SEO-ready foundations" },
      { id: "ai", label: "Designing for AI search" },
      { id: "speed", label: "Performance & Core Web Vitals" },
      { id: "checklist", label: "The launch-ready checklist" },
    ],
    body: [
      { type: "h2", id: "intro", text: "Why your website is your hardest-working employee" },
      { type: "p", text: "A modern website isn't a brochure — it's a 24/7 sales engine. Every section should answer a question, reduce a doubt, or move a visitor closer to a decision. In 2026, with AI-powered search rapidly reshaping discovery, your site has to satisfy both humans and machines." },
      { type: "h2", id: "stack", text: "Choosing the right stack" },
      { type: "p", text: "There is no single 'best' stack — but there are sensible defaults. For most marketing sites, a hybrid SSR/SSG framework like Next.js or TanStack Start gives you fast page loads, SEO friendliness, and modern DX. For e-commerce, Shopify Hydrogen or WooCommerce on WordPress remain pragmatic." },
      { type: "h2", id: "ux", text: "Conversion-focused UX" },
      { type: "p", text: "Conversion isn't a CTA color — it's the entire information architecture. Hero sections must answer 'what, who, why' in under three seconds. Trust strips, social proof, and friction-removing CTAs must appear before the fold." },
      { type: "ul", items: ["A focused hero with a single primary CTA", "Trust indicators within the first viewport", "Service cards anchored to a measurable benefit", "Sticky lead capture for high-intent visitors"] },
      { type: "h2", id: "seo", text: "SEO-ready foundations" },
      { type: "p", text: "Semantic HTML, clean URLs, schema markup, dynamic metadata and a logical internal linking strategy are non-negotiable. Build with rendering paths Google can crawl natively." },
      { type: "h2", id: "ai", text: "Designing for AI search" },
      { type: "p", text: "AEO and GEO are the new layers above traditional SEO. Use entity-based content, FAQ schema, and clear factual statements so ChatGPT, Gemini and Perplexity can quote you confidently." },
      { type: "h2", id: "speed", text: "Performance & Core Web Vitals" },
      { type: "p", text: "Aim for an LCP under 2.5s, CLS under 0.1, and INP under 200ms. Lazy-load below the fold, ship modern image formats, and budget your JavaScript carefully." },
      { type: "h2", id: "checklist", text: "The launch-ready checklist" },
      { type: "ul", items: ["All pages have unique titles + descriptions", "OG and Twitter cards configured", "Schema markup on services, FAQs and reviews", "Analytics + tracking validated", "Sitemap and robots.txt deployed", "Fallback UI for forms + offline states"] },
      { type: "cta" },
    ],
    faqs: [
      { q: "How long does a modern website take to build?", a: "Most marketing sites ship in 2–4 weeks. Larger e-commerce or enterprise builds take 6–12 weeks." },
      { q: "Should I use WordPress or a custom stack?", a: "WordPress is great for content-heavy sites that need non-technical editors. Custom stacks (Next.js, TanStack) win on speed, security and bespoke UX." },
    ],
  },
  {
    slug: "seo-guide-2026",
    title: "The 2026 SEO Guide: Ranking in Google and AI Answers",
    excerpt: "Technical SEO, on-page, off-page and AI-search — what actually moves the needle this year, and what's now noise.",
    category: "SEO",
    readTime: "12 min read",
    date: "Apr 24, 2026",
    author: "Sitemeyar Team",
    cover: cover("1432888622747-4eb9a8efeb07"),
    toc: [
      { id: "fundamentals", label: "SEO fundamentals that still matter" },
      { id: "technical", label: "Technical SEO" },
      { id: "onpage", label: "On-page SEO" },
      { id: "offpage", label: "Off-page & links" },
      { id: "topical", label: "Topical authority" },
      { id: "ai", label: "AI search & SGE" },
    ],
    body: [
      { type: "h2", id: "fundamentals", text: "SEO fundamentals that still matter" },
      { type: "p", text: "Search has changed, but the foundations haven't: relevance, authority, experience. The brands that win in 2026 obsess over genuinely helpful content, fast experiences and earned trust." },
      { type: "h2", id: "technical", text: "Technical SEO" },
      { type: "ul", items: ["Crawl budget hygiene", "Rendering paths Google can read", "Schema for products, FAQs, reviews and orgs", "Internal linking that surfaces important pages"] },
      { type: "h2", id: "onpage", text: "On-page SEO" },
      { type: "p", text: "Keyword strategy is now intent strategy. Map every page to a single dominant intent, supported by 5–10 semantically related queries." },
      { type: "h2", id: "offpage", text: "Off-page & links" },
      { type: "p", text: "Forget mass directory spam. Real PR, niche partnerships, and being quoted in industry roundups now drive 80% of link value." },
      { type: "h2", id: "topical", text: "Topical authority" },
      { type: "p", text: "Cluster content around an entity. Three deep articles around one topic outperform thirty thin ones — every time." },
      { type: "h2", id: "ai", text: "AI search & SGE" },
      { type: "p", text: "AEO and GEO push your brand into AI Overviews and chatbots. Use direct factual statements, structured data and named-entity consistency." },
      { type: "cta" },
    ],
    faqs: [
      { q: "Is SEO still worth it in 2026?", a: "More than ever — organic and AI-search now drive a combined majority of high-intent discovery." },
      { q: "How fast can I rank?", a: "Local rankings can move in 30 days. Competitive national terms typically take 4–9 months." },
    ],
  },
  {
    slug: "aeo-vs-geo-vs-seo",
    title: "AEO vs GEO vs SEO: What Actually Wins in AI Search",
    excerpt: "A practical breakdown of Answer Engine Optimization, Generative Engine Optimization, and how they sit on top of classic SEO.",
    category: "AI Search",
    readTime: "9 min read",
    date: "Apr 12, 2026",
    author: "Sitemeyar Team",
    cover: cover("1677442136019-21780ecad995"),
    toc: [
      { id: "definitions", label: "Definitions that actually matter" },
      { id: "aeo", label: "AEO in practice" },
      { id: "geo", label: "GEO in practice" },
      { id: "stack", label: "How to combine all three" },
    ],
    body: [
      { type: "h2", id: "definitions", text: "Definitions that actually matter" },
      { type: "p", text: "SEO ranks pages. AEO answers questions. GEO gets your brand quoted inside generative responses. They overlap — and they all reward clarity, structure and trust." },
      { type: "h2", id: "aeo", text: "AEO in practice" },
      { type: "p", text: "Use FAQ schema, conversational headings, and direct one-sentence answers followed by deeper context. Aim for the featured snippet shape." },
      { type: "h2", id: "geo", text: "GEO in practice" },
      { type: "p", text: "GEO is brand mention engineering. Get cited in third-party content the LLMs train on — Reddit, niche publications, industry directories — with consistent factual claims." },
      { type: "h2", id: "stack", text: "How to combine all three" },
      { type: "p", text: "Build SEO foundations first, layer AEO on every page, then run a continuous GEO PR motion. The compound effect is enormous." },
      { type: "cta" },
    ],
    faqs: [
      { q: "Is AEO replacing SEO?", a: "No — it sits on top. Strong SEO is still required for AI engines to find and trust your content." },
    ],
  },
  {
    slug: "google-business-profile-mastery",
    title: "Google Business Profile Mastery: Dominate the Local Map Pack",
    excerpt: "A complete framework to rank #1 in Google Maps, get more calls, and convert local intent into walk-ins.",
    category: "GBP",
    readTime: "11 min read",
    date: "Apr 03, 2026",
    author: "Sitemeyar Team",
    cover: cover("1606857521015-7f9fcf423740"),
    toc: [
      { id: "setup", label: "Profile setup that ranks" },
      { id: "categories", label: "Categories & services" },
      { id: "posts", label: "Posts, photos & reviews" },
      { id: "geo", label: "Geo-relevance signals" },
    ],
    body: [
      { type: "h2", id: "setup", text: "Profile setup that ranks" },
      { type: "p", text: "Most profiles are 50% complete. Fill every field — hours, attributes, services, products, Q&A — and align with your website NAP." },
      { type: "h2", id: "categories", text: "Categories & services" },
      { type: "p", text: "Pick one primary category that matches your highest-intent search term. Add up to 9 secondary categories that map to revenue-driving services." },
      { type: "h2", id: "posts", text: "Posts, photos & reviews" },
      { type: "ul", items: ["Weekly posts with calls-to-action", "10–20 fresh photos per month", "A review acquisition system that runs every week"] },
      { type: "h2", id: "geo", text: "Geo-relevance signals" },
      { type: "p", text: "Geo-tagged photos, citations across local directories, and content on your site about service areas all push your map ranking up." },
      { type: "cta" },
    ],
    faqs: [
      { q: "How long until my GBP ranks?", a: "Most profiles see top-3 movement within 30–60 days when run consistently." },
    ],
  },
  {
    slug: "performance-marketing-meta-google",
    title: "Performance Marketing in 2026: Meta + Google That Actually Pays Back",
    excerpt: "Tracking, creative and structure — the real levers behind a profitable paid-ads engine.",
    category: "Paid Ads",
    readTime: "10 min read",
    date: "Mar 21, 2026",
    author: "Sitemeyar Team",
    cover: cover("1611162617213-7d7a39e9b1d7"),
    toc: [
      { id: "tracking", label: "Tracking is everything" },
      { id: "creative", label: "Creative is the new targeting" },
      { id: "structure", label: "Account structure" },
      { id: "scale", label: "Scaling without breaking ROAS" },
    ],
    body: [
      { type: "h2", id: "tracking", text: "Tracking is everything" },
      { type: "p", text: "Server-side tracking, CAPI, Enhanced Conversions and clean offline-conversion uploads are the foundation. Optimise toward your real money event, not a click." },
      { type: "h2", id: "creative", text: "Creative is the new targeting" },
      { type: "p", text: "Algorithms find audiences — your ad has to convince them. UGC, before-and-after, and founder-led video consistently outperform polished studio ads." },
      { type: "h2", id: "structure", text: "Account structure" },
      { type: "p", text: "Consolidate. One broad campaign per goal, fed with rich creative testing, beats a dozen tiny ad sets fighting for budget." },
      { type: "h2", id: "scale", text: "Scaling without breaking ROAS" },
      { type: "p", text: "Scale through creative volume and offer iteration, not aggressive budget jumps. Increase budgets 20–30% per week on winners." },
      { type: "cta" },
    ],
    faqs: [
      { q: "How much should I spend to start?", a: "A useful test budget is roughly 30× your target CPA. Lower than that and the algorithm can't learn." },
    ],
  },
  {
    slug: "visual-content-that-converts",
    title: "Visual Content That Converts: Building a Brand-Aligned Creative System",
    excerpt: "Why your ads, social and website images need to live inside a system — and how to design one with AI in the loop.",
    category: "Visual Content",
    readTime: "8 min read",
    date: "Mar 09, 2026",
    author: "Sitemeyar Team",
    cover: cover("1542744095-291d1f67b221"),
    toc: [
      { id: "system", label: "Why a system beats one-offs" },
      { id: "tokens", label: "Visual tokens & guidelines" },
      { id: "ai", label: "Adding AI to the workflow" },
      { id: "measure", label: "How to measure visual performance" },
    ],
    body: [
      { type: "h2", id: "system", text: "Why a system beats one-offs" },
      { type: "p", text: "Inconsistent visuals quietly erode trust. A creative system codifies tone, layout, color and typography so every asset compounds your brand equity." },
      { type: "h2", id: "tokens", text: "Visual tokens & guidelines" },
      { type: "p", text: "Define a tight palette, two type families, and a small set of layout templates. Resist the urge to add — discipline is the brand." },
      { type: "h2", id: "ai", text: "Adding AI to the workflow" },
      { type: "p", text: "Use AI for ideation, alternates, and background work — not as the final source of truth. A human director still wins." },
      { type: "h2", id: "measure", text: "How to measure visual performance" },
      { type: "p", text: "Tag creative variants in your ad platform and your analytics. Watch hook-rate, hold-rate and CTR — not just CPM." },
      { type: "cta" },
    ],
    faqs: [
      { q: "Can AI replace a designer?", a: "Not yet. AI accelerates designers — direction, taste and brand judgment still come from humans." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
