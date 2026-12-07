// Share images (Open Graph) rendered at build time: 1200x630 PNG.
// satori turns a small element tree into SVG; resvg turns the SVG into PNG.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`@fontsource/${pkg}/files/${file}`));

const FONTS = [
  { name: 'Archivo', data: font('archivo', 'archivo-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
  { name: 'Archivo', data: font('archivo', 'archivo-latin-800-normal.woff'), weight: 800 as const, style: 'normal' as const },
  { name: 'Archivo', data: font('archivo', 'archivo-latin-900-normal.woff'), weight: 900 as const, style: 'normal' as const },
  { name: 'Newsreader', data: font('newsreader', 'newsreader-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
];

export const OG = { width: 1200, height: 630 };
const C = { cob: '#1438d6', ink: '#111216', coral: '#ff5a3c', sky: '#8fd3ff', lime: '#d4f25c' };
export const BEAT_HEX = { brands: C.coral, creators: C.sky, commerce: C.lime } as const;

// Minimal element helper so this file needs no JSX setup.
type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.length === 1 ? children[0] : children },
});

// Three swells, one per beat, running across the foot of the card.
const swell = (color: string, y: number) =>
  `<path d="M0 ${y} C150 ${y - 34} 250 ${y - 34} 400 ${y} S650 ${y + 34} 800 ${y} S1050 ${y - 34} 1200 ${y}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round"/>`;
const SWELLS =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="120" viewBox="0 0 1200 120">${swell(C.coral, 30)}${swell(C.sky, 60)}${swell(C.lime, 90)}</svg>`,
  ).toString('base64');
const MARK =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="52" height="32" viewBox="0 0 26 16"><path d="M1 11c4-6 8-6 12 0s8 6 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
  ).toString('base64');

// Shrink long headlines so they always fit in four lines or fewer.
const titleSize = (t: string) => (t.length <= 45 ? 76 : t.length <= 70 ? 64 : t.length <= 95 ? 54 : 46);

interface Card { title: string; kicker?: string; kickerColor?: string; foot: string }

export async function renderOg({ title, kicker, kickerColor = '#fff', foot }: Card): Promise<Buffer> {
  const tree = h(
    'div',
    { width: '100%', height: '100%', flexDirection: 'column', background: C.cob, color: '#fff', fontFamily: 'Archivo' },
    h(
      'div',
      { alignItems: 'center', gap: 16, padding: '52px 72px 0', fontSize: 30, fontWeight: 800, letterSpacing: '-0.01em' },
      { type: 'img', props: { src: MARK, width: 52, height: 32 } },
      'The Next Wave News',
    ),
    h(
      'div',
      { flexDirection: 'column', justifyContent: 'center', flexGrow: 1, padding: '0 72px', gap: 26 },
      ...(kicker
        ? [
            h(
              'div',
              { alignSelf: 'flex-start', background: kickerColor, color: C.ink, fontSize: 26, fontWeight: 800, padding: '8px 18px', borderRadius: 999, textTransform: 'uppercase', letterSpacing: '0.06em' },
              kicker,
            ),
          ]
        : []),
      h('div', { fontSize: titleSize(title), fontWeight: 900, lineHeight: 1.06, letterSpacing: '-0.025em', maxWidth: 1056, textWrap: 'balance' }, title),
    ),
    h(
      'div',
      { justifyContent: 'space-between', padding: '0 72px 18px', fontSize: 24, fontWeight: 600, opacity: 0.92 },
      h('div', {}, foot),
      h('div', {}, 'thenextwavenews.com'),
    ),
    { type: 'img', props: { src: SWELLS, width: 1200, height: 120 } },
  );

  const svg = await satori(tree as never, { ...OG, fonts: FONTS });
  return new Resvg(svg, { fitTo: { mode: 'width', value: OG.width } }).render().asPng();
}

export const png = (buf: Buffer) =>
  new Response(new Uint8Array(buf), { headers: { 'Content-Type': 'image/png' } });
