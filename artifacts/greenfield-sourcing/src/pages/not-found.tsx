import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { SEO } from '@/components/seo';

export default function NotFound() {
  return <><SEO title="Page not found | Greenfield Sourcing" /><div className="page-shell flex min-h-[70vh] flex-col justify-center py-20"><p className="eyebrow">404 / not found</p><h1 className="display mt-6 text-[6rem] leading-[.82] md:text-[10rem]">A room<br /><em>unfound.</em></h1><p className="mt-8 max-w-sm text-sm leading-6 text-muted-foreground">The page you are looking for has moved, or perhaps it was never furnished.</p><Link href="/" data-testid="link-404-home" className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-primary px-5 py-3 text-[11px] font-semibold text-primary-foreground">Return home <ArrowUpRight size={15} /></Link></div></>;
}
