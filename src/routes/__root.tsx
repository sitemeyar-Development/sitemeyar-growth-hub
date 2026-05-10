import faviconHref from "@/assets/sitemeyar-mark-favicon.png?url";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-ink-muted">The page you're looking for doesn't exist.</p>
        <Link to="/" className="mt-6 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground gradient-primary shadow-elegant">
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">This page didn't load</h1>
        <p className="mt-2 text-sm text-ink-muted">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground gradient-primary">Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sitemeyar, Build. Rank. Scale." },
      { name: "description", content: "Sitemeyar is a result-focused digital growth agency, websites, SEO, AI search, GBP optimization and paid ads that scale your business." },
      { name: "author", content: "Sitemeyar" },
      { property: "og:site_name", content: "Sitemeyar" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Sitemeyar, Build. Rank. Scale." },
      { property: "og:description", content: "Conversion-focused websites, scalable SEO, AI search and GBP optimization for ambitious brands." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#1639ee" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: faviconHref },
      { rel: "apple-touch-icon", href: faviconHref },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Sitemeyar",
          url: "https://sitemeyar.com",
          email: "sitemeyar.work@gmail.com",
          telephone: "+8801532202824",
          sameAs: [
            "https://www.facebook.com/sitemeyar",
            "https://www.instagram.com/sitemeyar/",
            "https://linkedin.com/company/sitemeyar/",
            "https://www.threads.com/@sitemeyar",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
