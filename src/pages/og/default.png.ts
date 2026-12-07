import type { APIRoute } from 'astro';
import { renderOg, png } from '../../og';

// Site-wide share image for the home, section and about pages.
export const GET: APIRoute = async () =>
  png(
    await renderOg({
      title: 'Brands, creators and commerce moving between Korea and the US',
      foot: 'Brands · Creators · Commerce',
    }),
  );
