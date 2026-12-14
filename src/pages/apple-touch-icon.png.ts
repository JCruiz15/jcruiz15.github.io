import type { APIRoute } from 'astro';
import { monogram, png } from '../og';

export const GET: APIRoute = async () => {
  const body = await png(monogram(180, 0), 180, 180);
  return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/png' } });
};
