import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { business, locations, navItems } from '@/data/site';

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  return <div className="grain min-h-[100dvh] bg-background text-foreground">
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="page-shell flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" data-testid="link-logo">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-[17px] font-serif text-primary-foreground">G</span>
          <span className="leading-none"><span className="block font-serif text-[21px] tracking-[-.03em]">Greenfield</span><span className="mono mt-1 block text-[8px] text-muted-foreground">Sourcing / Kenya</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.slice(1).map((item) => <Link key={item.href} href={item.href} data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`} className={`relative py-2 text-[12px] transition-colors hover:text-accent ${location === item.href ? 'text-accent' : 'text-foreground/75'}`}>{item.label}{location === item.href && <span className="absolute inset-x-0 -bottom-1 h-px bg-accent" />}</Link>)}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <Link href="/contact" data-testid="link-header-quote" className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[11px] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">Get a quote <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
        </div>
        <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} data-testid="button-mobile-menu" className="rounded-full border border-border p-2 lg:hidden" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {open && <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-[5vw] py-5 lg:hidden">
        <div className="flex flex-col gap-1">{navItems.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`} className="border-b border-border/70 py-4 text-lg">{item.label}</Link>)}</div>
        <Link href="/contact" onClick={() => setOpen(false)} data-testid="link-mobile-quote" className="mt-5 inline-flex w-full items-center justify-between rounded-full bg-primary px-5 py-3 text-sm text-primary-foreground">Start a conversation <ArrowUpRight size={16} /></Link>
      </nav>}
    </header>
    <main>{children}</main>
    <footer className="bg-primary text-primary-foreground">
      <div className="page-shell py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div><p className="display max-w-sm text-4xl leading-[.98] md:text-5xl">Spaces worth living in. Care worth noticing.</p><p className="mt-7 max-w-xs text-sm leading-6 text-primary-foreground/65">Interior design and professional interior cleaning, brought together with a calm point of view.</p></div>
          <div><p className="mono mb-5 text-[9px] text-primary-foreground/45">Explore</p><div className="flex flex-col items-start gap-3 text-sm text-primary-foreground/75">{navItems.slice(1).map((item) => <Link key={item.href} href={item.href} data-testid={`link-footer-${item.label.toLowerCase().replace(/\s+/g, '-')}`} className="transition-colors hover:text-accent">{item.label}</Link>)}</div></div>
          <div><p className="mono mb-5 text-[9px] text-primary-foreground/45">Talk to us</p><div className="space-y-3 text-sm text-primary-foreground/75"><a href={business.phoneHref} data-testid="link-footer-phone" className="block hover:text-accent">{business.phoneDisplay}</a><a href={business.whatsappHref} target="_blank" rel="noreferrer" data-testid="link-footer-whatsapp" className="block hover:text-accent">WhatsApp / {business.phoneDisplay}</a><p>Office: {business.location}<br />Serving clients nationwide across Kenya</p></div></div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/15 pt-8"><p className="mono mb-4 text-[9px] text-primary-foreground/45">Service areas</p><div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-primary-foreground/75">{locations.map((location) => <Link key={location.slug} href={`/locations/${location.slug}`} className="transition-colors hover:text-accent">{location.name}</Link>)}</div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-primary-foreground/15 pt-5 text-[10px] text-primary-foreground/45 md:flex-row"><span>© {new Date().getFullYear()} Greenfield Sourcing</span><span className="mono">Design / Care / Kenya</span></div>
      </div>
    </footer>
  </div>;
}