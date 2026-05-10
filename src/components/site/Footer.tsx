import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, MessageCircle, Mail, AtSign } from "lucide-react";
import mark from "@/assets/sitemeyar-mark.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl container-px py-16 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="inline-flex items-center gap-2">
            <img src={mark} alt="Sitemeyar" className="h-9 w-9 object-contain" />
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-foreground">Sitemeyar</span>
              <span className="block text-[11px] font-semibold tracking-wider text-primary uppercase">Build. Rank. Scale.</span>
            </div>
          </Link>
          <p className="text-sm text-ink-muted max-w-sm">
            Sitemeyar is a result-focused digital growth agency helping businesses
            build, rank, and scale through modern websites, SEO, AI search and
            performance marketing.
          </p>
          <a
            href="https://wa.me/8801532202824"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-primary-foreground gradient-primary shadow-elegant"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li><Link to="/services" className="hover:text-foreground">Website Development</Link></li>
            <li><Link to="/services" className="hover:text-foreground">SEO</Link></li>
            <li><Link to="/services" className="hover:text-foreground">GBP Optimization</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Paid Ads</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Visual Content</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/portfolio" className="hover:text-foreground">Portfolio</Link></li>
            <li><Link to="/packages" className="hover:text-foreground">Packages</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4 text-primary" /><span>01532202824</span></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><span>sitemeyar.work@gmail.com</span></li>
          </ul>
          <div className="flex items-center gap-3 mt-4">
            <a href="https://www.facebook.com/sitemeyar" aria-label="Facebook" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border hover:text-primary"><Facebook className="h-4 w-4" /></a>
            <a href="https://www.instagram.com/sitemeyar/" aria-label="Instagram" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border hover:text-primary"><Instagram className="h-4 w-4" /></a>
            <a href="https://linkedin.com/company/sitemeyar/" aria-label="LinkedIn" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border hover:text-primary"><Linkedin className="h-4 w-4" /></a>
            <a href="https://www.threads.com/@sitemeyar" aria-label="Threads" target="_blank" rel="noreferrer" className="p-2 rounded-full border border-border hover:text-primary"><AtSign className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl container-px py-5 flex flex-col md:flex-row gap-2 items-center justify-between text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} Sitemeyar. Build. Rank. Scale.</p>
          <p>Crafted for businesses who want measurable growth.</p>
        </div>
      </div>
    </footer>
  );
}
