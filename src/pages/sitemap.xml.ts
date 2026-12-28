import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
export const GET: APIRoute = async ({ site }) => {
  const paths = [
    '/',
    '/archive/',
    ...(await getCollection('work')).map((p) => '/work/' + p.id + '/'),
  ];
  const urls = paths
    .map((path) => `<url><loc>${new URL(path, site)}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
