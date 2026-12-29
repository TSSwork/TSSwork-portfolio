import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { parseProjectDate } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const projects = (await getCollection('work')).sort((a, b) =>
    a.data.title.localeCompare(b.data.title),
  );
  const today = new Date().toISOString().slice(0, 10);

  const entries = [
    { path: '/', lastmod: today, priority: '1.0' },
    { path: '/archive/', lastmod: today, priority: '0.9' },
    ...projects.map((p) => ({
      path: `/work/${p.id}/`,
      lastmod: parseProjectDate(p.data.year),
      priority: ['casette', 'greenhouse', 'suwalink', 'rf-observer', 'zenpos', 'supermarkets'].includes(p.id)
        ? '0.85'
        : '0.75',
    })),
  ];

  const urls = entries
    .map(
      ({ path, lastmod, priority }) =>
        `  <url>\n    <loc>${new URL(path, site)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
