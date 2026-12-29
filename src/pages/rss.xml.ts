import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { parseProjectDate } from '../lib/seo';

export const GET: APIRoute = async ({ site }) => {
  const projects = (await getCollection('work')).sort((a, b) =>
    parseProjectDate(b.data.year).localeCompare(parseProjectDate(a.data.year)),
  );
  const feedUrl = new URL('/rss.xml', site);
  const lastBuild = new Date().toUTCString();

  const items = projects.map(({ id, data }) => {
    const url = new URL(`/work/${id}/`, site);
    const pubDate = new Date(parseProjectDate(data.year)).toUTCString();
    const categories = [
      data.field,
      ...data.stack.split('·').map((s) => s.trim()).filter(Boolean),
    ]
      .map((cat) => `<category><![CDATA[${cat}]]></category>`)
      .join('');

    return `<item>
      <title><![CDATA[${data.title}]]></title>
      <description><![CDATA[${data.summary} (${data.role})]]></description>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>teshanss200@gmail.com (M.W. Teshan Sachintha Sampath)</author>
      ${categories}
    </item>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Teshan Sachintha — Engineering Case Studies</title>
    <link>${site}</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <description>Commercial SaaS, applied AI/RAG, bare-SSH DevOps, electronics, and robotics builds by M.W. Teshan Sachintha Sampath.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    ${items.join('\n    ')}
  </channel>
</rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
};
