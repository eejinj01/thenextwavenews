// PNG favicons rendered from public/favicon.svg at build time.
// Google Search asks for a square icon whose size is a multiple of 48px.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';

export const FAVICON_SIZES = [48, 96, 144, 192] as const;

export function faviconPng(size: number): Buffer {
  const svg = readFileSync(join(process.cwd(), 'public', 'favicon.svg'), 'utf8');
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
}
