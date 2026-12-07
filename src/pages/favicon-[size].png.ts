import type { APIRoute } from 'astro';
import { FAVICON_SIZES, faviconPng } from '../favicon';
import { png } from '../og';

export const getStaticPaths = () => FAVICON_SIZES.map((s) => ({ params: { size: String(s) } }));

export const GET: APIRoute = ({ params }) => png(faviconPng(Number(params.size)));
