import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { pageMeta } from '@/data/site';

export function SEO({ title, description }: { title?: string; description?: string }) {
  const [location] = useLocation();
  const meta = pageMeta[location] ?? { title: 'Page not found | Greenfield Sourcing', description: 'The requested Greenfield Sourcing page could not be found.' };
  useEffect(() => {
    const finalTitle = title ?? meta.title;
    const finalDescription = description ?? meta.description;
    document.title = finalTitle;
    const setMeta = (name: string, content: string, property = false) => {
      const key = property ? 'property' : 'name';
      let el = document.head.querySelector(`meta[${key}="${name}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(key, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('description', finalDescription);
    setMeta('og:title', finalTitle, true);
    setMeta('og:description', finalDescription, true);
    setMeta('og:type', 'website', true);
    setMeta('og:url', `https://greenfieldsourcing.co.ke${location}`, true);
    setMeta('twitter:card', 'summary_large_image');
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = `https://greenfieldsourcing.co.ke${location === '/' ? '/' : location}`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Organization', name: 'Greenfield Sourcing', url: 'https://greenfieldsourcing.co.ke/', email: '[GREENFIELD_EMAIL]', telephone: '[GREENFIELD_PHONE]' },
        { '@type': 'LocalBusiness', name: 'Greenfield Sourcing', url: 'https://greenfieldsourcing.co.ke/', telephone: '[GREENFIELD_PHONE]', email: '[GREENFIELD_EMAIL]', areaServed: '[GREENFIELD_SERVICE_AREA]', address: { '@type': 'PostalAddress', addressLocality: '[GREENFIELD_LOCATION]', addressCountry: 'KE' } },
        { '@type': 'WebSite', name: 'Greenfield Sourcing', url: 'https://greenfieldsourcing.co.ke/' },
        { '@type': 'Service', name: 'Interior design', provider: { '@type': 'Organization', name: 'Greenfield Sourcing' }, areaServed: '[GREENFIELD_SERVICE_AREA]' },
        { '@type': 'Service', name: 'Interior cleaning', provider: { '@type': 'Organization', name: 'Greenfield Sourcing' }, areaServed: '[GREENFIELD_SERVICE_AREA]' },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Greenfield Sourcing', item: 'https://greenfieldsourcing.co.ke/' }, ...(location !== '/' ? [{ '@type': 'ListItem', position: 2, name: finalTitle.split('|')[0].trim(), item: `https://greenfieldsourcing.co.ke${location}` }] : [])] },
      ],
    };
    let script = document.getElementById('greenfield-schema');
    if (!script) { script = document.createElement('script'); script.id = 'greenfield-schema'; script.setAttribute('type', 'application/ld+json'); document.head.appendChild(script); }
    script.textContent = JSON.stringify(schema);
  }, [location, title, description, meta]);
  return null;
}