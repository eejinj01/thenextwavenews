import type { APIRoute } from 'astro';
import { faviconPng } from '../favicon';
import { png } from '../og';

/** Square publisher logo for structured data (schema.org Organization logo). */
export const GET: APIRoute = () => png(faviconPng(512));
