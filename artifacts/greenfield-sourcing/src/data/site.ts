export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/interior-design', label: 'Interior Design' },
  { href: '/interior-cleaning', label: 'Interior Cleaning' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const business = {
  name: 'Greenfield Interior And Cleaning Services',
  brand: 'Greenfield Sourcing',
  tagline: 'Where style meets cleanliness.',
  description:
    'Premier interior design studio and professional cleaning specialists in Kenya. Based in Sabaki, delivering turnkey residential design, commercial fit-outs, space planning, gypsum ceilings, architectural lighting, and deep cleaning services nationwide.',
  phoneDisplay: '+254 724 724781',
  phoneHref: 'tel:+254724724781',
  whatsappNumber: '254724724781',
  whatsappHref: 'https://wa.me/254724724781',
  location: 'Sabaki, Kenya',
  city: 'Athi River / Nairobi Metropolitan',
  country: 'Kenya',
  coordinates: {
    latitude: -1.4285,
    longitude: 36.9644,
  },
  serviceAreas: [
    'Nairobi',
    'Sabaki',
    'Athi River',
    'Syokimau',
    'Kitengela',
    'Machakos',
    'Kiambu',
    'Mombasa',
    'Nakuru',
    'Kisumu',
    'Eldoret',
    'Nationwide Kenya',
  ],
};

export const getWhatsAppLink = (message?: string) => {
  const defaultMsg = 'Hello Greenfield Sourcing, I would like to inquire about your interior design and cleaning services in Kenya.';
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
};

const publicImage = (path: string) => {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  return `${base}/images/${path}`;
};

export const images = {
  logo: publicImage('logo.png'),
  logoWhite: publicImage('logo-white.png'),
  logoIcon: publicImage('logo-icon.png'),
  hero: publicImage('real/tv-wall-portrait.jpg'),
  tvWall: publicImage('real/tv-wall.jpg'),
  sofaCleaning: publicImage('real/sofa-cleaning.jpg'),
  sofaCleaningFinished: publicImage('real/sofa-cleaning-finished.jpg'),
  carpetCleaning: publicImage('real/carpet-cleaning.jpg'),
  commercialCarpet: publicImage('real/commercial-carpet.jpg'),
  wallCare: publicImage('real/wall-care.jpg'),
  interiorInstallation: publicImage('real/interior-installation.jpg'),
  technician: publicImage('real/technician.jpg'),
  loungeCleaning: publicImage('real/lounge-cleaning.jpg'),
  editorialLiving: publicImage('ai/editorial-living-room.jpg'),
  editorialOffice: publicImage('ai/editorial-office.jpg'),
};

export const designServices = [
  {
    title: 'Residential Interior Design',
    href: '/interior-design',
    description: 'Transformative residential interiors for living rooms, modern kitchens, luxury master suites, and bespoke architectural TV wall features in Kenya.',
    tone: 'image-slot-warm',
    image: images.tvWall,
    imageLabel: 'Greenfield work',
  },
  {
    title: 'Commercial & Office Fit-Outs',
    href: '/interior-design',
    description: 'Turnkey commercial workspace designs, acoustic paneling, corporate reception areas, executive suites, and collaborative environments.',
    tone: 'image-slot-deep',
    image: images.interiorInstallation,
    imageLabel: 'Greenfield work',
  },
  {
    title: 'Space Planning & 3D Visualization',
    href: '/interior-design',
    description: 'Precise 2D architectural space planning and photorealistic 3D rendering so you experience your renovated interior before installation begins.',
    tone: 'image-slot',
    image: images.editorialLiving,
    imageLabel: 'Editorial reference',
  },
  {
    title: 'Gypsum Ceilings & Lighting',
    href: '/interior-design',
    description: 'Architectural gypsum drop ceilings, recessed LED strip lighting, cove lighting, and acoustic drywalling engineered for modern Kenyan homes.',
    tone: 'image-slot-plum',
    image: images.hero,
    imageLabel: 'Greenfield work',
  },
];

export const cleaningServices = [
  {
    title: 'Professional Sofa Cleaning',
    href: '/sofa-cleaning',
    description: 'On-site extraction cleaning for fabric, velvet, and leather couches, removing stubborn stains, dust mites, and odors.',
    tone: 'image-slot-plum',
    image: images.sofaCleaning,
    imageLabel: 'Greenfield work',
  },
  {
    title: 'Deep Carpet & Rug Cleaning',
    href: '/carpet-cleaning',
    description: 'High-suction steam extraction and fabric-safe shampooing for residential wall-to-wall carpets and commercial office flooring.',
    tone: 'image-slot-deep',
    image: images.carpetCleaning,
    imageLabel: 'Greenfield work',
  },
  {
    title: 'Comprehensive House Cleaning',
    href: '/house-cleaning',
    description: 'Meticulous residential resets, move-in/move-out deep sanitization, kitchen degreasing, and detailed bathroom descaling.',
    tone: 'image-slot-warm',
    image: images.loungeCleaning,
    imageLabel: 'Greenfield work',
  },
  {
    title: 'Post-Construction Interior Cleaning',
    href: '/interior-cleaning',
    description: 'Specialized builder cleanups removing drywall dust, paint splatters, and grout haze after renovations or fit-outs before occupancy.',
    tone: 'image-slot',
    image: images.wallCare,
    imageLabel: 'Greenfield work',
  },
  {
    title: 'Commercial & Office Cleaning',
    href: '/interior-cleaning',
    description: 'Regular and scheduled corporate interior cleaning, commercial carpet washing, and hygiene maintenance for businesses in Kenya.',
    tone: 'image-slot-plum',
    image: images.commercialCarpet,
    imageLabel: 'Greenfield work',
  },
];

export const projects = [
  {
    id: 'design-01',
    title: 'Architectural TV Feature Wall',
    category: 'Interior Design',
    description: 'A completed media wall installation featuring fluted timber slats, integrated ambient LED cove illumination, and sintered stone.',
    tone: 'image-slot-warm',
    size: 'featured',
    image: images.tvWall,
    imageLabel: 'Greenfield work',
  },
  {
    id: 'design-02',
    title: 'Living Room Architecture & Fit-Out',
    category: 'Interior Design',
    description: 'Precision joinery and partition installation bringing structure, proportion, and modern elegance to an open-plan Kenyan home.',
    tone: 'image-slot-deep',
    size: 'tall',
    image: images.interiorInstallation,
    imageLabel: 'Greenfield work',
  },
  {
    id: 'clean-01',
    title: 'Luxury Velvet Sofa Care',
    category: 'Cleaning',
    description: 'Deep extraction shampooing removing embedded residue and revitalizing fabric fibers on an upscale sectional sofa.',
    tone: 'image-slot',
    size: 'standard',
    image: images.sofaCleaning,
    imageLabel: 'Greenfield work',
  },
  {
    id: 'clean-02',
    title: 'Commercial Carpet Restoration',
    category: 'Before & After',
    description: 'High-traffic commercial carpet restoration using industrial extraction machinery and non-toxic enzymatic shampoos.',
    tone: 'image-slot-plum',
    size: 'wide',
    image: images.carpetCleaning,
    imageLabel: 'Greenfield work',
  },
  {
    id: 'design-03',
    title: 'Warm Vertical Timber Installation',
    category: 'Interior Design',
    description: 'Handcrafted wood paneling and integrated media cabinetry finished to millimeter precision.',
    tone: 'image-slot-warm',
    size: 'standard',
    image: images.hero,
    imageLabel: 'Greenfield work',
  },
  {
    id: 'clean-03',
    title: 'Residential Deep Wall & Surface Care',
    category: 'Cleaning',
    description: 'Gentle wall wiping and delicate surface sanitization ensuring zero discoloration or abrasion on architectural paint finishes.',
    tone: 'image-slot-deep',
    size: 'tall',
    image: images.wallCare,
    imageLabel: 'Greenfield work',
  },
];

export const pageMeta: Record<string, { title: string; description: string; h1: string }> = {
  '/': {
    title: 'Greenfield Sourcing | Top Interior Design & Cleaning Services in Kenya',
    description:
      'Premier interior design studio and professional cleaning in Kenya. Based in Sabaki, serving Nairobi, Mombasa & nationwide. Custom residential fit-outs, space planning, sofa, carpet & deep cleaning.',
    h1: 'Spaces with presence. Care with purpose.',
  },
  '/interior-design': {
    title: 'Interior Design in Kenya | Best Interior Designers in Nairobi & Nationwide',
    description:
      'Top-rated interior design services in Kenya by Greenfield Sourcing. Turnkey residential and commercial interior fit-outs, custom TV walls, gypsum ceilings, lighting & space planning across Nairobi & nationwide.',
    h1: 'Interior Design Services in Kenya',
  },
  '/interior-cleaning': {
    title: 'Interior Cleaning Services in Kenya | Commercial & Residential Deep Cleaning',
    description:
      'Professional interior cleaning services across Kenya. Greenfield Sourcing provides deep house cleaning, post-construction cleanup, office sanitization, and upholstery care in Nairobi & nationwide.',
    h1: 'Professional Interior Cleaning Across Kenya',
  },
  '/carpet-cleaning': {
    title: 'Professional Carpet Cleaning Services in Kenya | Greenfield Sourcing',
    description:
      'Expert residential and commercial carpet cleaning in Kenya. Industrial steam extraction, stubborn stain removal, odor neutralizers, and fabric restoration across Nairobi and Kenya.',
    h1: 'Carpet Cleaning Services Across Kenya',
  },
  '/sofa-cleaning': {
    title: 'Professional Sofa & Couch Cleaning in Kenya | Greenfield Sourcing',
    description:
      'Best sofa and upholstery cleaning in Kenya. On-site fabric and leather couch shampooing, stain removal, and sanitization in Nairobi, Sabaki, and nationwide.',
    h1: 'Sofa & Upholstery Cleaning in Kenya',
  },
  '/house-cleaning': {
    title: 'House Cleaning Services in Kenya | Move-In, Move-Out & Deep Home Cleaning',
    description:
      'Trusted residential house cleaning in Kenya. Routine housekeeping, move-in/move-out resets, kitchen degreasing, and deep sanitization from Greenfield Sourcing.',
    h1: 'House Cleaning Services in Kenya',
  },
  '/projects': {
    title: 'Interior Design & Cleaning Projects Portfolio Kenya | Greenfield Sourcing',
    description:
      'Explore Greenfield Sourcing’s visual portfolio of completed Kenyan interior design projects, bespoke TV feature walls, modern spaces, and deep cleaning transformations.',
    h1: 'Interior Design & Care Projects in Kenya',
  },
  '/about': {
    title: 'About Greenfield Sourcing | Kenya’s Premier Interior Design & Cleaning Studio',
    description:
      'Learn about Greenfield Sourcing (Greenfield Interior And Cleaning Services). Founded in Sabaki, Kenya, uniting architectural interior design with immaculate post-fit-out care.',
    h1: 'About Greenfield Interior And Cleaning Services',
  },
  '/contact': {
    title: 'Contact Greenfield Sourcing | Hire Interior Designers & Cleaners in Kenya',
    description:
      'Contact Greenfield Sourcing for interior design consultations or professional cleaning quotes in Kenya. Phone/WhatsApp: +254 724 724781. Serving clients nationwide.',
    h1: 'Contact Greenfield Sourcing in Kenya',
  },
};

export const interiorDesignFaqs = [
  {
    q: 'How much does interior design cost in Kenya?',
    a: 'Interior design costs in Kenya depend on the scope, square footage, and level of bespoke customization. Greenfield Sourcing provides transparent estimates: initial consultations and 2D/3D space plans start at affordable design fees, while turnkey residential or commercial fit-outs are budgeted per room or per square meter with clear itemized bills of quantities. Call or WhatsApp +254 724 724781 for a custom quote.',
  },
  {
    q: 'What is included in Greenfield Sourcing’s interior design services?',
    a: 'Our complete design package includes initial on-site consultations, architectural space planning, 3D concept renders, material selection, custom joinery fabrication (such as modern TV feature walls, modular wardrobes, and kitchen cabinetry), gypsum ceiling designs with ambient LED lighting, and hands-on site management through to handover.',
  },
  {
    q: 'Do you work in Nairobi and other parts of Kenya?',
    a: 'Yes! While our administrative base is in Sabaki (Athi River / Machakos county), Greenfield Sourcing serves clients across all Nairobi suburbs (Kilimani, Westlands, Karen, Lavington, Runda, South B/C, Syokimau) as well as Kiambu, Mombasa, Nakuru, Kisumu, Eldoret, and nationwide.',
  },
  {
    q: 'Can Greenfield Sourcing handle both interior design and post-renovation cleaning?',
    a: 'Absolutely. That is our defining competitive strength: "Where style meets cleanliness." After our craftsmen complete your interior fit-out, our dedicated cleaning team performs an intensive builder’s clean—extracting dust, scrubbing surfaces, and sanitizing every corner so your home is ready for immediate luxury living.',
  },
  {
    q: 'How long does a typical interior fit-out take in Kenya?',
    a: 'Feature focal walls and single-room transformations usually take 7 to 14 days from 3D design approval to handover. Full home renovations and commercial corporate office fit-outs generally take 3 to 6 weeks, structured with clear milestone updates.',
  },
];

export const cleaningFaqs = [
  {
    q: 'How long do sofas and carpets take to dry after professional cleaning?',
    a: 'With our industrial high-suction extraction machinery, sofas and carpets generally dry within 3 to 5 hours depending on fabric thickness and room airflow, significantly faster than traditional manual soaking.',
  },
  {
    q: 'Are the cleaning solutions safe for children, pets, and delicate fabrics?',
    a: 'Yes. We utilize biodegradable, eco-friendly, and hypoallergenic cleaning agents specifically formulated to lift heavy dirt and biological stains without damaging delicate textile fibers or leaving noxious chemical fumes.',
  },
  {
    q: 'Do I need to bring my carpets or furniture to your facility?',
    a: 'No. Our professional team travels directly to your residence, apartment, or commercial facility anywhere in Kenya with fully equipped mobile units.',
  },
];
