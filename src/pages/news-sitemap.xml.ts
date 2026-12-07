// Google News sitemap: only stories published in the last two days.
// Built at deploy time, so it refreshes whenever the site is rebuilt (every push to main).
import { SITE, published, urlOf, isoDate, absolute } from '../lib';

const WINDOW_MS = 2 * 24 * 60 * 60 * 1000;
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export async function GET() {
  const cutoff = Date.now() - WINDOW_MS;
  const recent = (await published()).filter((a) => a.data.date.valueOf() >= cutoff);
  const urls = recent
    .map(
      (a) => `  <url>
    <loc>${esc(absolute(urlOf(a)))}</loc>
    <news:news>
      <news:publication>
        <news:name>${esc(SITE.name)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${isoDate(a.data.date)}</news:publication_date>
      <news:title>${esc(a.data.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
