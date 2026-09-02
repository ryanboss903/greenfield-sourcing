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
    'We specialize in professional interior design and cleaning services, with customer satisfaction coming first.',
  phoneDisplay: '+254 724 724781',
  phoneHref: 'tel:+254724724781',
  whatsappHref: 'https://wa.me/254724724781',
  location: 'Galana River, Kenya',
  serviceAreas: ['Galana River, Kenya', 'Nairobi County, Kenya', 'Machakos County, Kenya', 'Kajiado County, Kenya'],
};

const publicImage = (path: string) => `${import.meta.env.BASE_URL}images/${path}`;

export const images = {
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

export const locations = [
  { slug: 'nairobi', name: 'Nairobi', county: 'Nairobi County', description: 'Interior design and professional cleaning services for homes, offices and commercial interiors across Nairobi.' },
  { slug: 'machakos', name: 'Machakos', county: 'Machakos County', description: 'Thoughtful interior design, house cleaning and interior care for clients in Machakos and surrounding areas.' },
  { slug: 'kajiado', name: 'Kajiado', county: 'Kajiado County', description: 'Professional interior design and cleaning services for residential and commercial spaces in Kajiado.' },
];

export const designServices = [
  { title: 'Residential interiors', href: '/interior-design', description: 'Spaces shaped around the rituals, rhythms and people who inhabit them.', tone: 'image-slot-warm', image: images.editorialLiving, imageLabel: 'Editorial reference' },
  { title: 'Commercial interiors', href: '/interior-design', description: 'Considered environments for hospitality, work and the way business is done.', tone: 'image-slot-deep', image: images.tvWall, imageLabel: 'Greenfield work' },
  { title: 'Space planning', href: '/interior-design', description: 'A clear architectural logic for every room, passage and point of pause.', tone: 'image-slot', image: images.interiorInstallation, imageLabel: 'Greenfield work' },
  { title: 'Styling & sourcing', href: '/interior-design', description: 'Furniture, objects and finishes brought together with an editorial eye.', tone: 'image-slot-plum', image: images.editorialOffice, imageLabel: 'Editorial reference' },
];

export const cleaningServices = [
  { title: 'House cleaning', href: '/house-cleaning', description: 'A quiet, meticulous reset for homes that are lived in beautifully.', tone: 'image-slot-warm', image: images.loungeCleaning, imageLabel: 'Greenfield work' },
  { title: 'Carpet cleaning', href: '/carpet-cleaning', description: 'Thoughtful care for the textures underfoot, from everyday upkeep to revival.', tone: 'image-slot-deep', image: images.carpetCleaning, imageLabel: 'Greenfield work' },
  { title: 'Sofa cleaning', href: '/sofa-cleaning', description: 'Careful cleaning for the upholstered pieces that anchor a room.', tone: 'image-slot-plum', image: images.sofaCleaning, imageLabel: 'Greenfield work' },
  { title: 'Deep interior cleaning', href: '/interior-cleaning', description: 'The thorough pass: surfaces, details and the places often overlooked.', tone: 'image-slot', image: images.wallCare, imageLabel: 'Greenfield work' },
  { title: 'Commercial interiors', href: '/interior-cleaning', description: 'Professional presentation for workplaces, retail and shared environments.', tone: 'image-slot-plum', image: images.commercialCarpet, imageLabel: 'Greenfield work' },
];

export const projects = [
  { id: 'design-01', title: 'A room for light', category: 'Interior Design', description: 'A finished feature wall with warm timber, stone and considered lighting.', tone: 'image-slot-warm', size: 'featured', image: images.tvWall, imageLabel: 'Greenfield work' },
  { id: 'design-02', title: 'Material / rhythm', category: 'Interior Design', description: 'A living space taking shape through proportion, texture and installation.', tone: 'image-slot-deep', size: 'tall', image: images.interiorInstallation, imageLabel: 'Greenfield work' },
  { id: 'clean-01', title: 'The considered reset', category: 'Cleaning', description: 'Professional sofa and upholstery care, photographed in progress.', tone: 'image-slot', size: 'standard', image: images.sofaCleaning, imageLabel: 'Greenfield work' },
  { id: 'clean-02', title: 'Underfoot', category: 'Before & After', description: 'Carpet care with the equipment and attention the texture needs.', tone: 'image-slot-plum', size: 'wide', image: images.carpetCleaning, imageLabel: 'Greenfield work' },
  { id: 'design-03', title: 'Soft geometry', category: 'Interior Design', description: 'A completed interior detail with a warm, architectural point of view.', tone: 'image-slot', size: 'standard', image: images.tvWall, imageLabel: 'Greenfield work' },
  { id: 'clean-03', title: 'Surface / silence', category: 'Cleaning', description: 'Detail-led care for the surfaces that hold a room together.', tone: 'image-slot-warm', size: 'tall', image: images.wallCare, imageLabel: 'Greenfield work' },
];

export const pageMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Greenfield Sourcing | Interior Design & Cleaning in Kenya', description: 'Greenfield Interior And Cleaning Services brings professional interior design, house cleaning, sofa cleaning and interior care to Galana River, Nairobi, Machakos and Kajiado.' },
  '/interior-design': { title: 'Interior Design Services in Kenya | Greenfield Sourcing', description: 'Greenfield Sourcing offers residential and commercial interior design, space planning, styling, furniture and décor coordination across Galana River, Nairobi, Machakos and Kajiado.' },
  '/interior-cleaning': { title: 'Interior Cleaning Services in Kenya | Greenfield Sourcing', description: 'Professional interior cleaning for homes, workplaces and commercial interiors across Galana River, Nairobi, Machakos and Kajiado.' },
  '/carpet-cleaning': { title: 'Carpet Cleaning Services in Kenya | Greenfield Sourcing', description: 'Book professional carpet cleaning for residential and commercial interiors across Galana River, Nairobi, Machakos and Kajiado.' },
  '/sofa-cleaning': { title: 'Sofa Cleaning Services in Kenya | Greenfield Sourcing', description: 'Careful sofa and upholstery cleaning for homes and interiors across Galana River, Nairobi, Machakos and Kajiado.' },
  '/house-cleaning': { title: 'House Cleaning Services in Kenya | Greenfield Sourcing', description: 'Thoughtful house cleaning, residential cleaning and move-in or move-out cleaning across Galana River, Nairobi, Machakos and Kajiado.' },
  '/projects': { title: 'Projects | Greenfield Sourcing', description: 'A visual archive of Greenfield Sourcing interior design and interior cleaning work.' },
  '/about': { title: 'About Greenfield Interior And Cleaning Services | Kenya', description: 'Learn about Greenfield Sourcing, a Kenyan business bringing professional interior design and cleaning services together across Galana River, Nairobi, Machakos and Kajiado.' },
  '/contact': { title: 'Contact Greenfield Sourcing | Request Interior Design or Cleaning', description: 'Contact Greenfield Interior And Cleaning Services by phone or WhatsApp for interior design, house cleaning, sofa cleaning or interior care in Kenya.' },
};

for (const location of locations) {
  pageMeta[`/locations/${location.slug}`] = {
    title: `${location.name} Interior Design & Cleaning Services | Greenfield`,
    description: `${location.description} Contact Greenfield Sourcing for a quote on your space.`,
  };
}