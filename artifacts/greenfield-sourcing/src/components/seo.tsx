import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { business, pageMeta } from '@/data/site';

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
    setMeta('og:site_name', business.brand, true);
    setMeta('og:image', 'https://greenfieldsourcing.co.ke/images/real/tv-wall.jpg', true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', finalTitle);
    setMeta('twitter:description', finalDescription);
    setMeta('twitter:image', 'https://greenfieldsourcing.co.ke/images/real/tv-wall.jpg');
    setMeta('twitter:site', '@greenfieldsourcing');
    setMeta('geo.region', 'KE');
    setMeta('geo.placename', business.location);
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = `https://greenfieldsourcing.co.ke${location === '/' ? '/' : location}`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Organization', name: business.name, alternateName: business.brand, url: 'https://greenfieldsourcing.co.ke/', telephone: business.phoneDisplay, contactPoint: { '@type': 'ContactPoint', telephone: business.phoneDisplay, contactType: 'customer service', areaServed: 'KE' } },
        { '@type': 'LocalBusiness', name: business.name, alternateName: business.brand, description: business.description, url: 'https://greenfieldsourcing.co.ke/', telephone: business.phoneDisplay, areaServed: business.serviceAreas.map((area) => ({ '@type': area === 'Kenya' ? 'Country' : 'Place', name: area })), address: { '@type': 'PostalAddress', addressLocality: 'Sabaki', addressCountry: 'KE' }, makesOffer: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Interior design' } }, { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Interior cleaning' } }, { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Carpet cleaning' } }, { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sofa cleaning' } }, { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'House cleaning' } }] },
        { '@type': 'WebSite', name: business.brand, url: 'https://greenfieldsourcing.co.ke/', description: business.description, inLanguage: 'en-KE' },
        { '@type': 'Service', name: 'Interior design', provider: { '@type': 'Organization', name: business.name }, areaServed: business.serviceAreas },
        { '@type': 'Service', name: 'Interior cleaning', provider: { '@type': 'Organization', name: business.name }, areaServed: business.serviceAreas },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: business.brand, item: 'https://greenfieldsourcing.co.ke/' }, ...(location !== '/' ? [{ '@type': 'ListItem', position: 2, name: finalTitle.split('|')[0].trim(), item: `https://greenfieldsourcing.co.ke${location}` }] : [])] },
      ],
    };
    let script = document.getElementById('greenfield-schema');
    if (!script) { script = document.createElement('script'); script.id = 'greenfield-schema'; script.setAttribute('type', 'application/ld+json'); document.head.appendChild(script); }
    script.textContent = JSON.stringify(schema);
  }, [location, title, description, meta]);
  return null;
}