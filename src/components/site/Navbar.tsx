import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import mark from "@/assets/sitemeyar-mark.png";

const links = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/packages", label: "Packages" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 shrink-0 ${className}`}>
      <img src={mark} alt="Sitemeyar" className="h-7 w-7 md:h-8 md:w-8 object-contain" />
      <span className="text-[17px] md:text-lg font-bold tracking-tight text-foreground">
        Sitemeyar
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <div className="mx-auto max-w-7xl px-3 sm:px-5 pt-3 md:pt-4">
        <div
          className={`pointer-events-auto flex items-center justify-between gap-3 rounded-full pl-4 pr-2 md:pl-6 md:pr-2 h-13 md:h-15 transition-all duration-300 ${
            scrolled
              ? "glass border border-border/70 shadow-[0_8px_28px_-12px_rgba(22,57,238,0.18)]"
              : "bg-white/85 backdrop-blur-md border border-border/40 shadow-[0_4px_18px_-10px_rgba(16,24,40,0.12)]"
          }`}
          style={{ height: "56px" }}
        >
          <Wordmark />

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="px-3 py-2 text-sm font-medium text-ink-muted hover:text-foreground transition-colors rounded-full"
                activeProps={{ className: "px-3 py-2 text-sm font-semibold text-foreground rounded-full" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center px-4 md:px-5 h-10 text-sm font-semibold rounded-full text-primary-foreground gradient-primary shadow-elegant hover:opacity-95 transition"
            >
              Book Free Consultation
            </Link>
            <button
              aria-label="Toggle menu"
              aria-expanded={open}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-border/60 bg-white/70 hover:bg-white"
              onClick={() => setOpen((s) => !s)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-0 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      >
        <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" />
        <div
          className={`absolute top-20 left-3 right-3 rounded-3xl glass border border-border/60 shadow-[0_30px_80px_-20px_rgba(16,24,40,0.25)] p-4 transition-transform duration-300 ${
            open ? "translate-y-0" : "-translate-y-4"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-base font-medium rounded-2xl hover:bg-muted text-foreground"
                activeProps={{ className: "px-4 py-3 text-base font-semibold rounded-2xl bg-primary-soft text-primary" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-border/60 grid gap-2">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-3 text-sm font-semibold rounded-full text-primary-foreground gradient-primary shadow-elegant"
            >
              Book Free Consultation
            </Link>
            <a
              href="https://wa.me/8801532202824"
              target="_blank"
              rel="noreferrer"
              className="w-full text-center px-4 py-3 text-sm font-semibold rounded-full border border-border bg-white"
              onClick={() => setOpen(false)}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
