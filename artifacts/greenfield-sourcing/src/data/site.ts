export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/interior-design', label: 'Interior Design' },
  { href: '/interior-cleaning', label: 'Interior Cleaning' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const designServices = [
  { title: 'Residential interiors', href: '/interior-design', description: 'Spaces shaped around the rituals, rhythms and people who inhabit them.', tone: 'image-slot-warm' },
  { title: 'Commercial interiors', href: '/interior-design', description: 'Considered environments for hospitality, work and the way business is done.', tone: 'image-slot-deep' },
  { title: 'Space planning', href: '/interior-design', description: 'A clear architectural logic for every room, passage and point of pause.', tone: 'image-slot' },
  { title: 'Styling & sourcing', href: '/interior-design', description: 'Furniture, objects and finishes brought together with an editorial eye.', tone: 'image-slot-plum' },
];

export const cleaningServices = [
  { title: 'House cleaning', href: '/house-cleaning', description: 'A quiet, meticulous reset for homes that are lived in beautifully.', tone: 'image-slot-warm' },
  { title: 'Carpet cleaning', href: '/carpet-cleaning', description: 'Thoughtful care for the textures underfoot, from everyday upkeep to revival.', tone: 'image-slot-deep' },
  { title: 'Deep interior cleaning', href: '/interior-cleaning', description: 'The thorough pass: surfaces, details and the places often overlooked.', tone: 'image-slot' },
  { title: 'Commercial interiors', href: '/interior-cleaning', description: 'Professional presentation for workplaces, retail and shared environments.', tone: 'image-slot-plum' },
];

export const projects = [
  { id: 'design-01', title: 'A room for light', category: 'Interior Design', description: 'A calm visual study for a residential interior.', tone: 'image-slot-warm', size: 'featured' },
  { id: 'design-02', title: 'Material / rhythm', category: 'Interior Design', description: 'Palette and proportion as a wayfinding system.', tone: 'image-slot-deep', size: 'tall' },
  { id: 'clean-01', title: 'The considered reset', category: 'Cleaning', description: 'A professional care study for lived-in interiors.', tone: 'image-slot', size: 'standard' },
  { id: 'clean-02', title: 'Underfoot', category: 'Before & After', description: 'Carpet care, shown as a change in texture and tone.', tone: 'image-slot-plum', size: 'wide' },
  { id: 'design-03', title: 'Soft geometry', category: 'Interior Design', description: 'An editorial composition of warm neutrals and shadow.', tone: 'image-slot', size: 'standard' },
  { id: 'clean-03', title: 'Surface / silence', category: 'Cleaning', description: 'Detail-led care for the surfaces that hold a room together.', tone: 'image-slot-warm', size: 'tall' },
];

export const pageMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'Greenfield Sourcing | Interior Design & Cleaning Services in Kenya', description: 'Greenfield Sourcing brings considered interior design and meticulous professional interior cleaning together for spaces in Kenya.' },
  '/interior-design': { title: 'Interior Design Services in Kenya | Greenfield Sourcing', description: 'Explore residential and commercial interior design, space planning, styling and furniture sourcing by Greenfield Sourcing.' },
  '/interior-cleaning': { title: 'Interior Cleaning Services in Kenya | Greenfield Sourcing', description: 'Professional interior cleaning for homes, workplaces and shared spaces, delivered with care and attention to detail.' },
  '/carpet-cleaning': { title: 'Carpet Cleaning Services in Kenya | Greenfield Sourcing', description: 'Considered carpet cleaning for homes and interiors: a careful service for the textures underfoot.' },
  '/house-cleaning': { title: 'House Cleaning Services | Greenfield Sourcing Kenya', description: 'A thoughtful, detailed house cleaning service for lived-in spaces that deserve to feel cared for.' },
  '/projects': { title: 'Projects | Greenfield Sourcing', description: 'A visual archive of Greenfield Sourcing interior design and interior cleaning work.' },
  '/about': { title: 'About Greenfield Sourcing | Spaces with a point of view', description: 'Meet Greenfield Sourcing, a Kenyan design and interior care studio with a practical, editorial point of view.' },
  '/contact': { title: 'Contact Greenfield Sourcing | Request a Quote', description: 'Talk to Greenfield Sourcing about an interior design project or professional interior cleaning service.' },
};