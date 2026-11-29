// Full-page screenshots of every page at every breakpoint, taken from dist/
// served under the real base path. Run `npm run build` first.
//
//   node scripts/screenshots.mjs                      all pages, all widths -> screenshots/
//   node scripts/screenshots.mjs --pages home,about   only some pages
//   node scripts/screenshots.mjs --widths 375,1280    only some widths
//   node scripts/screenshots.mjs --fold               first viewport only
//   node scripts/screenshots.mjs --reduced            emulate prefers-reduced-motion
//   node scripts/screenshots.mjs --nojs               JavaScript disabled
//   node scripts/screenshots.mjs --out some/dir       write somewhere else
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { startServer, ROOT } from './lib/static-server.mjs';

export const PAGES = {
  home: '/',
  services: '/services/',
  approach: '/approach/',
  about: '/about/',
  faq: '/faq/',
  contact: '/contact/',
  'one-pager': '/one-pager/',
  privacy: '/privacy/',
  404: '/404.html',
};

export const VIEWPORTS = {
  375: { width: 375, height: 812 },
  768: { width: 768, height: 1024 },
  1280: { width: 1280, height: 800 },
  1920: { width: 1920, height: 1080 },
};

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};

const pages = option('pages', Object.keys(PAGES).join(',')).split(',');
const widths = option('widths', Object.keys(VIEWPORTS).join(',')).split(',');
const outDir = path.resolve(ROOT, option('out', 'screenshots'));
const suffix = flag('reduced') ? '-reduced-motion' : flag('nojs') ? '-no-js' : '';

/** Scrolls the page so every scroll-triggered reveal has fired, then returns to the top. */
async function settle(page) {
  await page.evaluate(async () => {
    const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      // Long enough for a 3D object to assemble while it is in view.
      await pause(650);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await pause(200);
  });
}

const server = await startServer();
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });
await mkdir(outDir, { recursive: true });

for (const width of widths) {
  const viewport = VIEWPORTS[width] ?? { width: Number(width), height: 900 };
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    javaScriptEnabled: !flag('nojs'),
    reducedMotion: flag('reduced') ? 'reduce' : 'no-preference',
  });
  for (const name of pages) {
    const route = PAGES[name];
    if (!route) continue;
    const page = await context.newPage();
    await page.goto(server.url(route), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    if (flag('nojs')) {
      // Let the CSS-only headline wipe finish.
      await page.waitForTimeout(1300);
    } else {
      if (!flag('fold')) await settle(page);
      // Let the skyline assemble and the entrance transitions finish.
      await page.waitForTimeout(name === 'home' ? 3600 : 1500);
    }
    const file = path.join(outDir, `${name}-${width}${suffix}.png`);
    await page.screenshot({ path: file, fullPage: !flag('fold') });
    console.log(path.relative(ROOT, file));
    await page.close();
  }
  await context.close();
}

await browser.close();
await server.close();
