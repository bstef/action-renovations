import type { APIRoute } from 'astro';
import { services } from '../data/services';

export const prerender = true;

// Add new public pages here.
const paths = [
  '/',
  '/about/',
  '/services/',
  ...services.map((service) => `/services/${service.slug}/`),
  '/service-area/',
  '/our-work/',
  '/reviews/',
  '/social/',
  '/financing/',
  '/contact/',
  '/privacy-policy/',
  '/terms-of-use/',
];

export const GET: APIRoute = ({ site }) => {
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
