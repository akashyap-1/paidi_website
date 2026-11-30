/**
 * Shared Open Graph image, generated at build time as a static PNG:
 * navy type on white with the dot grid, the PAIDI logo and the tagline.
 * To override it, delete this file and add public/og.png (1200×630).
 */
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import path from 'node:path';
import { brand, hero, seo } from '../content/site';
import { plain } from '../lib/placeholder';

const require = createRequire(import.meta.url);
const font = (file: string) => readFile(require.resolve(`@fontsource/${file}`));

const WIDTH = 1200;
const HEIGHT = 630;
/** The logo is drawn 64px tall; its file is 743 x 192. */
const LOGO_HEIGHT = 64;
const LOGO_WIDTH = Math.round((LOGO_HEIGHT * 743) / 192);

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

  const logo = await readFile(path.resolve(process.cwd(), 'public/brand/logo.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  const tree = el(
    'div',
    {
      width: WIDTH,
      height: HEIGHT,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px',
      color: '#12283b',
      fontFamily: 'Figtree',
    },
    [
      el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
        { type: 'img', props: { src: logoSrc, alt: brand.name, width: LOGO_WIDTH, height: LOGO_HEIGHT } },
        el(
          'div',
          { display: 'flex', fontFamily: 'IBM Plex Mono', fontSize: 20, letterSpacing: '0.04em', color: '#1f4e79' },
          `// ${brand.city.toUpperCase()}`,
        ),
      ]),
      el(
        'div',
        { display: 'flex', fontSize: 96, fontWeight: 600, lineHeight: 0.98, letterSpacing: '-0.02em', maxWidth: 820 },
        plain(seo.tagline),
      ),
      el('div', { display: 'flex', alignItems: 'center', fontFamily: 'IBM Plex Mono', fontSize: 20, letterSpacing: '0.04em' }, [
        el('div', { display: 'flex', width: 10, height: 10, borderRadius: 5, backgroundColor: '#38729b', marginRight: 14 }),
        el('div', { display: 'flex', color: '#1f4e79' }, hero.hud.human),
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

  // The dot grid is drawn here and the type is laid over it.
  const dots: string[] = [];
  for (let y = 16; y < HEIGHT; y += 32) {
    for (let x = 16; x < WIDTH; x += 32) dots.push(`<circle cx="${x}" cy="${y}" r="1.4"/>`);
  }
  const ground = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}"><rect width="100%" height="100%" fill="#ffffff"/><g fill="rgba(31,78,121,0.2)">${dots.join('')}</g></svg>`;
  const type = await sharp(Buffer.from(svg)).resize(WIDTH, HEIGHT).png().toBuffer();
  const png = await sharp(Buffer.from(ground)).composite([{ input: type }]).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
