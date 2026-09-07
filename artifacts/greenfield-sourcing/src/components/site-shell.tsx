import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { business, navItems, images } from '@/data/site';

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <div className="grain min-h-[100dvh] bg-background text-foreground flex flex-col justify-between">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="page-shell flex h-[76px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3 py-1" data-testid="link-logo" aria-label="Greenfield Sourcing Home">
            <img
              src={images.logo}
              alt="Greenfield Sourcing"
              className="h-8 sm:h-9 md:h-10 w-auto max-w-[210px] sm:max-w-[270px] md:max-w-none object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              width="270"
              height="38"
            />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`relative py-2 text-[12px] font-medium transition-colors hover:text-accent ${
                  location === item.href ? 'text-accent' : 'text-foreground/75'
                }`}
              >
                {item.label}
                {location === item.href && (
                  <span className="absolute inset-x-0 -bottom-1 h-px bg-accent" />
                )}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={business.phoneHref}
              className="text-[11px] text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1.5"
            >
              <Phone size={13} /> {business.phoneDisplay}
            </a>
            <Link
              href="/contact"
              data-testid="link-header-quote"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[11px] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Get a quote{' '}
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            data-testid="button-mobile-menu"
            className="rounded-full border border-border p-2 lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <nav aria-label="Mobile navigation" className="border-t border-border bg-background px-[5vw] py-5 lg:hidden shadow-xl animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="border-b border-border/70 py-4 text-lg font-medium flex items-center justify-between"
                >
                  {item.label}
                  <ArrowUpRight size={16} className="text-muted-foreground" />
                </Link>
              ))}
            </div>
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle size={17} /> WhatsApp {business.phoneDisplay}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                data-testid="link-mobile-quote"
                className="inline-flex w-full items-center justify-between rounded-full bg-primary px-5 py-3 text-sm text-primary-foreground font-semibold"
              >
                Start a conversation <ArrowUpRight size={16} />
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-grow">{children}</main>

      {/* Floating WhatsApp Quick Action Button */}
      <aside aria-label="Quick contact" className="fixed bottom-6 right-6 z-50">
        <a
          href={business.whatsappHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Greenfield Sourcing on WhatsApp"
          data-testid="button-floating-whatsapp"
          className="group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white"></span>
          </span>
          <MessageCircle size={18} className="shrink-0" />
          <span className="text-xs font-semibold tracking-wide hidden sm:inline">WhatsApp Inquiries</span>
        </a>
      </aside>

      <footer className="bg-primary text-primary-foreground mt-auto">
        <div className="page-shell py-16 md:py-24">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Link href="/" className="inline-block mb-6 group" data-testid="link-footer-logo" aria-label="Greenfield Sourcing Home">
                <img
                  src={images.logoWhite}
                  alt="Greenfield Sourcing"
                  className="h-8 sm:h-9 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity"
                  width="250"
                  height="36"
                />
              </Link>
              <p className="display max-w-sm text-4xl leading-[.98] md:text-5xl">
                Spaces worth living in. Care worth noticing.
              </p>
              <p className="mt-7 max-w-sm text-sm leading-6 text-primary-foreground/65">
                Greenfield Sourcing provides turnkey interior design, architectural space planning, and professional deep interior cleaning nationwide across Kenya.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-[10px] text-primary-foreground/45 mono">
                <span>Nairobi</span> • <span>Sabaki</span> • <span>Athi River</span> • <span>Syokimau</span> • <span>Mombasa</span> • <span>Kisumu</span> • <span>Nakuru</span> • <span>Eldoret</span>
              </div>
            </div>
            <div>
              <p className="mono mb-5 text-[9px] text-primary-foreground/45 uppercase tracking-[.15em]">
                Services & Portfolio
              </p>
              <div className="flex flex-col items-start gap-3 text-sm text-primary-foreground/75">
                {navItems.slice(1).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-testid={`link-footer-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="mono mb-5 text-[9px] text-primary-foreground/45 uppercase tracking-[.15em]">
                Contact & Office
              </p>
              <div className="space-y-3 text-sm text-primary-foreground/75">
                <a
                  href={business.phoneHref}
                  data-testid="link-footer-phone"
                  className="block hover:text-accent font-medium"
                >
                  Direct Call: {business.phoneDisplay}
                </a>
                <a
                  href={business.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="link-footer-whatsapp"
                  className="block hover:text-accent font-medium"
                >
                  WhatsApp: {business.phoneDisplay}
                </a>
                <p className="text-primary-foreground/60 text-xs leading-5 pt-2">
                  Head Office: {business.location}<br />
                  Coverage: Residential & Commercial clients nationwide across Kenya
                </p>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-primary-foreground/15 pt-6 text-[10px] text-primary-foreground/45 md:flex-row">
            <span>© {new Date().getFullYear()} Greenfield Sourcing. All rights reserved.</span>
            <span className="mono">greenfieldsourcing.co.ke • Interior Design & Cleaning • Kenya</span>
          </div>
        </div>
      </footer>
    </div>
  );
}