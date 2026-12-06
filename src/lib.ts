import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

export const BEATS = {
  brands: { name: 'Brands', color: 'var(--coral)', what: 'Korean beauty, food and fashion labels entering the US, and the launches, pop-ups and partnerships behind them.' },
  creators: { name: 'Creators', color: 'var(--sky)', what: 'The people building audiences across YouTube, Instagram, TikTok and Xiaohongshu, and how they get paid.' },
  commerce: { name: 'Commerce', color: 'var(--lime)', what: 'Channels, pricing, logistics and the numbers that decide whether a cross-border launch works.' },
} as const;
export type BeatKey = keyof typeof BEATS;

export const SITE = {
  name: 'The Next Wave News',
  description: 'Brands, creators and commerce moving between Korea and the United States.',
  contact: 'contact@thenextwavenews.com',
};

/** Article slug = file name without the leading date, e.g. 2026-12-06-foo.md -> foo */
export const slugOf = (a: Article) => a.id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
export const urlOf = (a: Article) => `/news/${slugOf(a)}/`;

export async function published(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((x, y) => y.data.date.valueOf() - x.data.date.valueOf() || Number(y.data.lead) - Number(x.data.lead));
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
