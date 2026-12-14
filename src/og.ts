/** Build-time image rendering (Open Graph cards, favicon) with satori + sharp. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

const nm = join(process.cwd(), 'node_modules');
const font = (pkg: string, file: string) => readFileSync(join(nm, pkg, 'files', file));

const fonts = [
  { name: 'Fraunces', data: font('@fontsource/fraunces', 'fraunces-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Fraunces', data: font('@fontsource/fraunces', 'fraunces-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
  { name: 'Plex', data: font('@fontsource/ibm-plex-sans', 'ibm-plex-sans-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Plex', data: font('@fontsource/ibm-plex-sans', 'ibm-plex-sans-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
  { name: 'PlexMono', data: font('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
];

export const C = {
  bg: '#F6F4EF',
  surface: '#FCFBF8',
  border: '#DCD6CB',
  text: '#1E2227',
  muted: '#5A616B',
  accent: '#994B29',
  soft: '#F2E6DC',
};

type Node = { type: string; props: Record<string, unknown> };
export const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

export async function svg(node: Node, width: number, height: number) {
  return satori(node as never, { width, height, fonts });
}

export async function png(node: Node, width: number, height: number) {
  const s = await svg(node, width, height);
  return sharp(Buffer.from(s)).png({ compressionLevel: 9 }).toBuffer();
}

export function ogCard(opts: { eyebrow: string; title: string; accentDot?: boolean; sub: string; footer: string }) {
  return h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      background: C.bg,
      padding: '72px 80px',
      fontFamily: 'Plex',
      color: C.text,
    },
    h(
      'div',
      { display: 'flex', alignItems: 'center', gap: 16, fontFamily: 'PlexMono', fontSize: 22, letterSpacing: 2.5, color: C.muted, textTransform: 'uppercase' },
      h('div', { width: 12, height: 12, borderRadius: 6, background: C.accent }),
      opts.eyebrow,
    ),
    h(
      'div',
      { display: 'flex', flexDirection: 'column', gap: 28 },
      h(
        'div',
        { display: 'flex', fontFamily: 'Fraunces', fontWeight: 400, fontSize: opts.title.length > 22 ? 84 : 104, lineHeight: 1.04, letterSpacing: -2 },
        opts.title,
        ...(opts.accentDot === false ? [] : [h('span', { color: C.accent }, '.')]),
      ),
      h('div', { display: 'flex', fontSize: 32, lineHeight: 1.4, color: C.muted, maxWidth: 940 }, opts.sub),
    ),
    h(
      'div',
      { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 2, borderTopStyle: 'solid', borderTopColor: C.border, paddingTop: 28, fontSize: 24, color: C.muted },
      h('div', { display: 'flex', fontFamily: 'PlexMono' }, opts.footer),
      h(
        'div',
        { display: 'flex', fontFamily: 'Fraunces', fontWeight: 500, fontSize: 30, color: C.text },
        'JC',
        h('span', { color: C.accent }, '.'),
      ),
    ),
  );
}

export function monogram(size: number, radius: number) {
  return h(
    'div',
    {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: C.bg,
      borderRadius: radius,
      boxSizing: 'border-box',
      fontFamily: 'Fraunces',
      fontWeight: 500,
      fontSize: size * 0.5,
      letterSpacing: -size * 0.02,
      color: C.accent,
      paddingBottom: size * 0.04,
    },
    'JC',
  );
}
