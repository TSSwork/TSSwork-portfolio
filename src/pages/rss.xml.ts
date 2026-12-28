import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('work');
  const items = projects.map(({ id, data }) => {
    const url = new URL('/work/' + id + '/', site);
    return `<item><title><![CDATA[${data.title}]]></title><description><![CDATA[${data.summary}]]></description><link>${url}</link><guid>${url}</guid></item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Teshan Sachintha</title><link>${site}</link><description>Project stories</description>${items.join('')}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml' } },
  );
};
