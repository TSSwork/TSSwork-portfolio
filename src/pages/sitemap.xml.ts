import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  const projects = (await getCollection('work')).sort((a, b) =>
    a.data.title.localeCompare(b.data.title),
  );
  // Project year ranges and build times are not page modification dates.
  const paths = ['/', '/archive/', ...projects.map(({ id }) => `/work/${id}/`)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
