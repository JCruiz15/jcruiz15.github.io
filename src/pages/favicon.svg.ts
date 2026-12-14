import type { APIRoute } from 'astro';
import { monogram, svg } from '../og';

export const GET: APIRoute = async () => {
  const body = await svg(monogram(64, 14), 64, 64);
  return new Response(body, { headers: { 'Content-Type': 'image/svg+xml' } });
};
