/**
 * Shared Open Graph image, generated at build time as a static PNG:
 * navy type on white with the dot grid, the PAIDI wordmark and the tagline.
 * To override it, delete this file and add public/og.png (1200×630).
 */
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { brand, seo } from '../content/site';
import { plain } from '../lib/placeholder';

const require = createRequire(import.meta.url);
const font = (file: string) => readFile(require.resolve(`@fontsource/${file}`));

const WIDTH = 1200;
const HEIGHT = 630;

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export const GET: APIRoute = async () => {
  const [figtree600, figtree700, plex500] = await Promise.all([
    font('figtree/files/figtree-latin-600-normal.woff'),
    font('figtree/files/figtree-latin-700-normal.woff'),
    font('ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff'),
  ]);

  const tree = el(
    'div',
    {
      width: WIDTH,
      height: HEIGHT,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      backgroundColor: '#ffffff',
      backgroundImage: 'radial-gradient(rgba(31,78,121,0.16) 1.5px, transparent 1.5px)',
      backgroundSize: '32px 32px',
      color: '#12283b',
      fontFamily: 'Figtree',
    },
    [
      el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
        el('div', { display: 'flex', fontSize: 44, fontWeight: 700, letterSpacing: '0.08em' }, brand.name),
        el(
          'div',
          { display: 'flex', fontFamily: 'IBM Plex Mono', fontSize: 20, letterSpacing: '0.04em', color: '#1f4e79' },
          '// PHILADELPHIA, PA',
        ),
      ]),
      el(
        'div',
        { display: 'flex', fontSize: 92, fontWeight: 600, lineHeight: 0.98, letterSpacing: '-0.02em', maxWidth: 940 },
        plain(seo.tagline),
      ),
      el('div', { display: 'flex', alignItems: 'center', fontFamily: 'IBM Plex Mono', fontSize: 20, letterSpacing: '0.04em' }, [
        el('div', { display: 'flex', width: 10, height: 10, borderRadius: 5, backgroundColor: '#38729b', marginRight: 14 }),
        el('div', { display: 'flex', color: '#1f4e79' }, 'HUMAN-IN-THE-LOOP: ALWAYS'),
      ]),
    ],
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: [
      { name: 'Figtree', data: figtree600, weight: 600, style: 'normal' },
      { name: 'Figtree', data: figtree700, weight: 700, style: 'normal' },
      { name: 'IBM Plex Mono', data: plex500, weight: 500, style: 'normal' },
    ],
  });

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
