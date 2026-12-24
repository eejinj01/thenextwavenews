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
  url: 'https://thenextwavenews.com',
  description: 'Brands, creators and commerce moving between Korea and the United States.',
  contact: 'thenextwave@khordllc.com',
  /** Shown in the footer and on /about/. */
  offices: [
    { name: 'New York HQ', lines: ['One World Trade Center, 85th Floor', 'New York, NY 10007'] },
    { name: 'Wyoming HQ', lines: ['1910 Thomes Ave', 'Cheyenne, WY 82001-3527'] },
  ],
  /** Times on the site are shown in US Eastern time (EST/EDT). Article dates are written in it too. */
  tz: 'America/New_York',
  desk: 'The Next Wave desk',
  editor: 'Eejin Jang',
  /** Official profiles of the publication (schema.org sameAs). Add social accounts here as they are created. */
  sameAs: ['https://thenextwavenews.beehiiv.com/'] as string[],
};

/** Article slug = file name without the leading date, e.g. 2026-12-06-foo.md -> foo */
export const slugOf = (a: Article) => a.id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
export const urlOf = (a: Article) => `/news/${slugOf(a)}/`;

export async function published(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((x, y) => y.data.date.valueOf() - x.data.date.valueOf() || Number(y.data.lead) - Number(x.data.lead));
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: SITE.tz });

/** "Dec 6, 2026, 9:09 AM EST" (EDT in summer) */
export const fmtDateTime = (d: Date) =>
  `${fmtDate(d)}, ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: SITE.tz, timeZoneName: 'short' })}`;

/** ISO 8601 in the site time zone, with its offset: "2026-12-06T23:09:00+09:00" */
export function isoDate(d: Date): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: SITE.tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'longOffset',
    }).formatToParts(d).map((p) => [p.type, p.value]),
  );
  const offset = parts.timeZoneName === 'GMT' ? '+00:00' : parts.timeZoneName.replace('GMT', '');
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}${offset}`;
}

export const absolute = (path: string) => new URL(path, SITE.url).href;
export const DESK_URL = '/about/desk/';

export const ORG_ID = absolute('/#organization');

/** Full NewsMediaOrganization, printed on every page (Base.astro). */
export const ORGANIZATION = {
  '@type': 'NewsMediaOrganization',
  '@id': ORG_ID,
  name: SITE.name,
  url: absolute('/'),
  description: SITE.description,
  logo: { '@type': 'ImageObject', url: absolute('/logo-512.png'), width: 512, height: 512 },
  image: absolute('/og/default.png'),
  email: SITE.contact,
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'editorial', email: SITE.contact, availableLanguage: ['English', 'Korean'] }],
  address: { '@type': 'PostalAddress', streetAddress: 'One World Trade Center, 85th Floor', addressLocality: 'New York', addressRegion: 'NY', postalCode: '10007', addressCountry: 'US' },
  parentOrganization: { '@type': 'Organization', '@id': 'https://khordllc.com/#organization', url: 'https://khordllc.com/', name: 'KHORD LLC', address: { '@type': 'PostalAddress', streetAddress: '1910 Thomes Ave', addressLocality: 'Cheyenne', addressRegion: 'WY', postalCode: '82001-3527', addressCountry: 'US' } },
  publishingPrinciples: absolute('/about/editorial-policy/'),
  ethicsPolicy: absolute('/about/editorial-policy/'),
  correctionsPolicy: absolute('/about/corrections/'),
  verificationFactCheckingPolicy: absolute('/about/editorial-policy/#sourcing'),
  ownershipFundingInfo: absolute('/about/#ownership'),
  masthead: absolute('/about/desk/'),
  actionableFeedbackPolicy: absolute('/about/corrections/'),
  sameAs: SITE.sameAs,
};

/** schema.org publisher on articles: points at the organization above. */
export const PUBLISHER = {
  '@type': 'NewsMediaOrganization',
  '@id': ORG_ID,
  name: SITE.name,
  url: absolute('/'),
  logo: { '@type': 'ImageObject', url: absolute('/logo-512.png'), width: 512, height: 512 },
};

/** JSON for a <script type="application/ld+json">, safe against a stray "</script>". */
export const ldJson = (data: object) => JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
