import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/sitemeyar-logo.jpg";

const links = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between container-px h-16 md:h-18">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Sitemeyar logo" className="h-8 w-auto md:h-9" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm font-medium text-ink-muted hover:text-foreground transition-colors rounded-md"
              activeProps={{ className: "px-3 py-2 text-sm font-semibold text-foreground rounded-md" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            to="/contact"
            search={{ intent: "audit" } as never}
            className="px-4 py-2 text-sm font-medium rounded-full border border-border hover:border-primary/40 hover:text-primary transition-colors"
          >
            Get Free Audit
          </Link>
          <Link
            to="/contact"
            className="px-4 py-2 text-sm font-semibold rounded-full text-primary-foreground gradient-primary shadow-elegant hover:opacity-95 transition"
          >
            Book Free Consultation
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden p-2 -mr-2 rounded-md"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-border/60">
          <div className="px-5 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm font-medium rounded-md hover:bg-muted"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Link to="/contact" onClick={() => setOpen(false)} className="flex-1 text-center px-4 py-2.5 text-sm rounded-full border border-border">Get Free Audit</Link>
              <Link to="/contact" onClick={() => setOpen(false)} className="flex-1 text-center px-4 py-2.5 text-sm font-semibold rounded-full text-primary-foreground gradient-primary">Book Consultation</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
