import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, BEATS, published, urlOf } from '../lib';

export async function GET(context: APIContext) {
  const items = await published();
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site!,
    items: items.map((a) => ({
      title: a.data.title,
      description: a.data.dek,
      pubDate: a.data.date,
      link: urlOf(a),
      categories: [BEATS[a.data.beat].name],
    })),
  });
}
