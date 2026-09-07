import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { business, pageMeta, interiorDesignFaqs, cleaningFaqs } from '@/data/site';

export function SEO({ title, description }: { title?: string; description?: string }) {
  const [location] = useLocation();
  const meta = pageMeta[location] ?? {
    title: 'Page Not Found | Greenfield Sourcing Kenya',
    description: 'The requested Greenfield Sourcing interior design or cleaning page could not be found.',
    h1: 'Page Not Found',
  };

  useEffect(() => {
    const finalTitle = title ?? meta.title;
    const finalDescription = description ?? meta.description;
    document.title = finalTitle;

    const setMeta = (name: string, content: string, property = false) => {
      const key = property ? 'property' : 'name';
      let el = document.head.querySelector(`meta[${key}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(key, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', finalDescription);
    setMeta('keywords', 'interior design kenya, interior designers nairobi, best interior designers in kenya, commercial fit-outs nairobi, house cleaning services kenya, sofa cleaning kenya, carpet cleaning kenya, turnkey interior design kenya, greenfield sourcing');
    setMeta('author', 'Greenfield Interior And Cleaning Services');
    setMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('og:title', finalTitle, true);
    setMeta('og:description', finalDescription, true);
    setMeta('og:type', 'website', true);
    setMeta('og:url', `https://greenfieldsourcing.co.ke${location === '/' ? '/' : location}`, true);
    setMeta('og:site_name', business.brand, true);
    setMeta('og:locale', 'en_KE', true);
    setMeta('og:image', 'https://greenfieldsourcing.co.ke/images/real/tv-wall.jpg', true);
    setMeta('og:image:width', '1200', true);
    setMeta('og:image:height', '800', true);
    setMeta('og:image:alt', 'Greenfield Sourcing bespoke interior design in Kenya', true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', finalTitle);
    setMeta('twitter:description', finalDescription);
    setMeta('twitter:image', 'https://greenfieldsourcing.co.ke/images/real/tv-wall.jpg');
    setMeta('twitter:site', '@greenfieldsourcing');

    // Geo signals for Google Kenya Local Search
    setMeta('geo.region', 'KE');
    setMeta('geo.placename', business.location);
    setMeta('geo.position', `${business.coordinates.latitude};${business.coordinates.longitude}`);
    setMeta('ICBM', `${business.coordinates.latitude}, ${business.coordinates.longitude}`);

    // Self-referencing canonical
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://greenfieldsourcing.co.ke${location === '/' ? '/' : location}`;

    // Dynamic FAQ schema if on design or cleaning pages
    const faqs = location === '/interior-design'
      ? interiorDesignFaqs
      : location === '/interior-cleaning' || location === '/carpet-cleaning' || location === '/sofa-cleaning' || location === '/house-cleaning'
      ? cleaningFaqs
      : [];

    const graphItems: any[] = [
      {
        '@type': ['LocalBusiness', 'ProfessionalService', 'HomeAndConstructionBusiness'],
        '@id': 'https://greenfieldsourcing.co.ke/#business',
        name: business.name,
        alternateName: business.brand,
        legalName: business.name,
        url: 'https://greenfieldsourcing.co.ke/',
        logo: 'https://greenfieldsourcing.co.ke/images/logo.png',
        image: 'https://greenfieldsourcing.co.ke/images/real/tv-wall.jpg',
        description: business.description,
        telephone: business.phoneDisplay,
        priceRange: '$$',
        currenciesAccepted: 'KES',
        paymentAccepted: 'Cash, M-Pesa, Bank Transfer, Cheque',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sabaki, Mombasa Road',
          addressLocality: 'Sabaki',
          addressRegion: 'Machakos / Nairobi Metropolitan',
          addressCountry: 'KE',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: business.coordinates.latitude,
          longitude: business.coordinates.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '08:00',
            closes: '18:00',
          },
        ],
        areaServed: business.serviceAreas.map((area) => ({
          '@type': area === 'Nationwide Kenya' ? 'Country' : 'City',
          name: area,
        })),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Greenfield Services',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Turnkey Interior Design in Kenya',
                description: 'Full-service residential and commercial interior design, 3D architectural rendering, gypsum ceilings, custom millwork, and lighting.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Professional Sofa & Upholstery Cleaning',
                description: 'On-site extraction cleaning for fabric, velvet, and leather couches across Kenya.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Commercial & Residential Carpet Cleaning',
                description: 'Deep steam shampooing and stain removal for home rugs and commercial wall-to-wall carpeting.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Deep House & Post-Construction Cleaning',
                description: 'Comprehensive residential resets, move-in/move-out sanitization, and builder cleanups after fit-outs.',
              },
            },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://greenfieldsourcing.co.ke/#website',
        name: business.brand,
        url: 'https://greenfieldsourcing.co.ke/',
        description: business.description,
        inLanguage: 'en-KE',
        publisher: {
          '@id': 'https://greenfieldsourcing.co.ke/#business',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://greenfieldsourcing.co.ke/',
          },
          ...(location !== '/'
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: finalTitle.split('|')[0].trim(),
                  item: `https://greenfieldsourcing.co.ke${location}`,
                },
              ]
            : []),
        ],
      },
    ];

    if (faqs.length > 0) {
      graphItems.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      });
    }

    const schema = {
      '@context': 'https://schema.org',
      '@graph': graphItems,
    };

    let script = document.getElementById('greenfield-schema');
    if (!script) {
      script = document.createElement('script');
      script.id = 'greenfield-schema';
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema, null, 2);
  }, [location, title, description, meta]);

  return null;
}