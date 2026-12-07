import type { APIRoute } from 'astro';
import { BEATS, published, slugOf, fmtDate, type Article } from '../../lib';
import { renderOg, png, BEAT_HEX } from '../../og';

export async function getStaticPaths() {
  const all = await published();
  return all.map((a) => ({ params: { slug: slugOf(a) }, props: { a } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { a } = props as { a: Article };
  return png(
    await renderOg({
      title: a.data.title,
      kicker: a.data.sponsored ? `${BEATS[a.data.beat].name} · Paid partnership` : BEATS[a.data.beat].name,
      kickerColor: BEAT_HEX[a.data.beat],
      foot: fmtDate(a.data.date),
    }),
  );
};
