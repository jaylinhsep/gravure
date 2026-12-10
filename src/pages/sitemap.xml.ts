import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const siteUrl = 'https://m.mucinbaobi.com';

const staticPairs = [
  { vi: '/vi/', en: '/en/', priority: '1.0' },
  { vi: '/vi/machines/', en: '/en/machines/', priority: '0.9' },
  { vi: '/vi/accessories/', en: '/en/accessories/', priority: '0.85' },
];

export const GET: APIRoute = async () => {
  const docs = await getCollection('docs');
  const slugs = Array.from(new Set(docs.map((d) => d.data.slugKey))).sort();

  const urlNodes: string[] = [];

  for (const pair of staticPairs) {
    for (const lang of ['vi', 'en'] as const) {
      const loc = `${siteUrl}${pair[lang]}`;
      urlNodes.push(`  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="vi" href="${siteUrl}${pair.vi}" />
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}${pair.en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${pair.vi}" />
    <changefreq>weekly</changefreq>
    <priority>${pair.priority}</priority>
  </url>`);
    }
  }

  for (const slug of slugs) {
    const viDoc = docs.find((d) => d.data.lang === 'vi' && d.data.slugKey === slug);
    const enDoc = docs.find((d) => d.data.lang === 'en' && d.data.slugKey === slug);
    const priority = slug.startsWith('machines/') ? '0.8' : '0.9';
    for (const [lang, entry] of [
      ['vi', viDoc],
      ['en', enDoc],
    ] as const) {
      if (!entry) continue;
      const loc = `${siteUrl}/${lang}/docs/${slug}/`;
      urlNodes.push(`  <url>
    <loc>${loc}</loc>
    ${viDoc ? `<xhtml:link rel="alternate" hreflang="vi" href="${siteUrl}/vi/docs/${slug}/" />` : ''}
    ${enDoc ? `<xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en/docs/${slug}/" />` : ''}
    ${viDoc ? `<xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/vi/docs/${slug}/" />` : ''}
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
