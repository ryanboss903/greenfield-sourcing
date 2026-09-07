import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const appDir = path.resolve(__dirname, '..');
const distDir = path.resolve(appDir, 'dist');
const publicDir = path.resolve(appDir, 'public');

const CANONICAL_DOMAIN = 'https://greenfieldsourcing.co.ke';
const TODAY = new Date().toISOString().split('T')[0];

const routes = [
  {
    path: '/',
    title: 'Greenfield Sourcing | Top Interior Design & Cleaning Services in Kenya',
    description: 'Premier interior design studio and professional cleaning in Kenya. Based in Sabaki, serving Nairobi, Mombasa & nationwide. Custom residential fit-outs, space planning, sofa, carpet & deep cleaning.',
    h1: 'Spaces with presence. Care with purpose.',
    priority: '1.0',
    changefreq: 'weekly',
    schemaType: 'LocalBusiness',
  },
  {
    path: '/interior-design',
    title: 'Interior Design in Kenya | Best Interior Designers in Nairobi & Nationwide',
    description: 'Top-rated interior design services in Kenya by Greenfield Sourcing. Turnkey residential and commercial interior fit-outs, custom TV walls, gypsum ceilings, lighting & space planning across Nairobi & nationwide.',
    h1: 'Interior Design Services in Kenya',
    priority: '0.95',
    changefreq: 'weekly',
    schemaType: 'InteriorDesignService',
  },
  {
    path: '/interior-cleaning',
    title: 'Interior Cleaning Services in Kenya | Commercial & Residential Deep Cleaning',
    description: 'Professional interior cleaning services across Kenya. Greenfield Sourcing provides deep house cleaning, post-construction cleanup, office sanitization, and upholstery care in Nairobi & nationwide.',
    h1: 'Professional Interior Cleaning Across Kenya',
    priority: '0.9',
    changefreq: 'weekly',
    schemaType: 'CleaningService',
  },
  {
    path: '/carpet-cleaning',
    title: 'Professional Carpet Cleaning Services in Kenya | Greenfield Sourcing',
    description: 'Expert residential and commercial carpet cleaning in Kenya. Industrial steam extraction, stubborn stain removal, odor neutralizers, and fabric restoration across Nairobi and Kenya.',
    h1: 'Carpet Cleaning Services Across Kenya',
    priority: '0.85',
    changefreq: 'monthly',
    schemaType: 'CleaningService',
  },
  {
    path: '/sofa-cleaning',
    title: 'Professional Sofa & Couch Cleaning in Kenya | Greenfield Sourcing',
    description: 'Best sofa and upholstery cleaning in Kenya. On-site fabric and leather couch shampooing, stain removal, and sanitization in Nairobi, Sabaki, and nationwide.',
    h1: 'Sofa & Upholstery Cleaning in Kenya',
    priority: '0.85',
    changefreq: 'monthly',
    schemaType: 'CleaningService',
  },
  {
    path: '/house-cleaning',
    title: 'House Cleaning Services in Kenya | Move-In, Move-Out & Deep Home Cleaning',
    description: 'Trusted residential house cleaning in Kenya. Routine housekeeping, move-in/move-out resets, kitchen degreasing, and deep sanitization from Greenfield Sourcing.',
    h1: 'House Cleaning Services in Kenya',
    priority: '0.85',
    changefreq: 'monthly',
    schemaType: 'CleaningService',
  },
  {
    path: '/projects',
    title: 'Interior Design & Cleaning Projects Portfolio Kenya | Greenfield Sourcing',
    description: 'Explore Greenfield Sourcing’s visual portfolio of completed Kenyan interior design projects, bespoke TV feature walls, modern spaces, and deep cleaning transformations.',
    h1: 'Interior Design & Care Projects in Kenya',
    priority: '0.85',
    changefreq: 'weekly',
    schemaType: 'CreativeWork',
  },
  {
    path: '/about',
    title: 'About Greenfield Sourcing | Kenya’s Premier Interior Design & Cleaning Studio',
    description: 'Learn about Greenfield Sourcing (Greenfield Interior And Cleaning Services). Founded in Sabaki, Kenya, uniting architectural interior design with immaculate post-fit-out care.',
    h1: 'About Greenfield Interior And Cleaning Services',
    priority: '0.8',
    changefreq: 'monthly',
    schemaType: 'AboutPage',
  },
  {
    path: '/contact',
    title: 'Contact Greenfield Sourcing | Hire Interior Designers & Cleaners in Kenya',
    description: 'Contact Greenfield Sourcing for interior design consultations or professional cleaning quotes in Kenya. Phone/WhatsApp: +254 724 724781. Serving clients nationwide.',
    h1: 'Contact Greenfield Sourcing in Kenya',
    priority: '0.9',
    changefreq: 'monthly',
    schemaType: 'ContactPage',
  },
];

console.log('🚀 Running Greenfield Sourcing Daily SEO & Pre-render Engine...');

// 1. Generate Sitemap.xml with today's lastmod timestamp
const generateSitemap = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${CANONICAL_DOMAIN}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml.trim() + '\n');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml.trim() + '\n');
  }
  console.log(`✅ Sitemap generated with ${routes.length} URLs (lastmod: ${TODAY})`);
};

// 2. Generate Robots.txt
const generateRobots = () => {
  const robots = `User-agent: *
Allow: /

Sitemap: ${CANONICAL_DOMAIN}/sitemap.xml
`;
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots);
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'robots.txt'), robots);
  }
  console.log('✅ Robots.txt generated');
};

// 3. Generate .htaccess for Truehost / Apache servers
const generateHtaccess = () => {
  const htaccess = `# Greenfield Sourcing - Truehost Apache Configuration
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Force HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Serve existing files directly
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # Fallback to index.html for client-side routing
  RewriteRule ^ index.html [L]
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Gzip Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json
</IfModule>
`;
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, '.htaccess'), htaccess);
    console.log('✅ .htaccess generated in dist/ for Truehost cPanel');
  }
};

// 4. Pre-render static HTML for every route inside dist/
const prerenderRoutes = () => {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.log('⚠️ dist/index.html not found, skipping pre-rendering. Run vite build first.');
    return;
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf8');

  for (const r of routes) {
    let pageHtml = baseHtml;

    // Update <title>
    pageHtml = pageHtml.replace(/<title>.*?<\/title>/, `<title>${r.title}</title>`);

    // Update meta description
    pageHtml = pageHtml.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/,
      `<meta name="description" content="${r.description}" />`
    );

    // Update canonical link
    const canonicalUrl = `${CANONICAL_DOMAIN}${r.path === '/' ? '/' : r.path}`;
    pageHtml = pageHtml.replace(
      /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );

    // Update OG tags
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/,
      `<meta property="og:title" content="${r.title}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/,
      `<meta property="og:description" content="${r.description}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );

    // Update Twitter tags
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/,
      `<meta name="twitter:title" content="${r.title}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/,
      `<meta name="twitter:description" content="${r.description}" />`
    );

    // Inject semantic content into <div id="root"> for web crawlers before JS executes
    const semanticContent = `
    <header style="padding: 1.5rem 5vw; border-bottom: 1px solid #e5e5e5; display: flex; justify-content: space-between; align-items: center;">
      <a href="/" style="display: flex; align-items: center; text-decoration: none;">
        <img src="/images/logo.png" alt="Greenfield Sourcing" style="height: 38px; width: auto;" />
      </a>
      <nav style="display: flex; gap: 1.25rem;">
        <a href="/" style="text-decoration: none; color: #4a4a4a; font-size: 0.85rem;">Home</a>
        <a href="/interior-design" style="text-decoration: none; color: #4a4a4a; font-size: 0.85rem;">Interior Design</a>
        <a href="/interior-cleaning" style="text-decoration: none; color: #4a4a4a; font-size: 0.85rem;">Interior Cleaning</a>
        <a href="/projects" style="text-decoration: none; color: #4a4a4a; font-size: 0.85rem;">Projects</a>
        <a href="/about" style="text-decoration: none; color: #4a4a4a; font-size: 0.85rem;">About</a>
        <a href="/contact" style="text-decoration: none; color: #4a4a4a; font-size: 0.85rem;">Contact</a>
      </nav>
    </header>
    <main style="padding: 3rem 5vw; max-width: 1200px; margin: 0 auto;">
      <h1 style="font-size: 2.5rem; font-weight: 700; color: #1a1a1a; margin-bottom: 1.5rem;">${r.h1}</h1>
      <p style="font-size: 1.1rem; line-height: 1.7; color: #4a4a4a; margin-bottom: 2rem;">${r.description}</p>
      <div style="margin-top: 2rem; display: flex; gap: 1rem;">
        <a href="/contact" style="background: #1a1a1a; color: white; padding: 0.75rem 1.5rem; border-radius: 9999px; text-decoration: none; font-size: 0.85rem;">Request a Quote</a>
        <a href="https://wa.me/254724724781" style="background: #25D366; color: white; padding: 0.75rem 1.5rem; border-radius: 9999px; text-decoration: none; font-size: 0.85rem;">WhatsApp +254 724 724781</a>
      </div>
    </main>
    <footer style="background: #1a1a1a; color: white; padding: 3rem 5vw; margin-top: 4rem;">
      <img src="/images/logo-white.png" alt="Greenfield Sourcing" style="height: 32px; width: auto; margin-bottom: 1.5rem; display: block;" />
      <p style="font-size: 0.85rem; color: #a0a0a0;">Greenfield Sourcing • Sabaki, Kenya • Nationwide coverage including Nairobi, Mombasa, Kisumu, Nakuru &amp; Eldoret.</p>
    </footer>
    `;

    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${semanticContent}</div>`);

    if (r.path === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml);
    } else {
      const routeFolder = path.join(distDir, r.path.replace(/^\//, ''));
      if (!fs.existsSync(routeFolder)) {
        fs.mkdirSync(routeFolder, { recursive: true });
      }
      fs.writeFileSync(path.join(routeFolder, 'index.html'), pageHtml);
    }
  }

  console.log(`✅ Pre-rendered static HTML generated for all ${routes.length} routes!`);
};

generateSitemap();
generateRobots();
generateHtaccess();
prerenderRoutes();

console.log('🎉 Greenfield SEO Engine execution complete!');
