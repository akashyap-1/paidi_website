// Renders /one-pager/ to a real PDF after the build (runs as `postbuild`).
// Writes public/paidi-one-pager.pdf and copies it into dist/.
// This script never fails the build: without Playwright or Chromium it logs a
// warning, and the page's own Print button still works.
import { copyFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { startServer, ROOT, DIST } from './lib/static-server.mjs';

const OUT_PUBLIC = path.join(ROOT, 'public', 'paidi-one-pager.pdf');
const OUT_DIST = path.join(DIST, 'paidi-one-pager.pdf');

const warn = (message) => console.warn(`[one-pager-pdf] ${message}`);

async function main() {
  if (!existsSync(path.join(DIST, 'one-pager', 'index.html'))) {
    warn('dist/one-pager/ not found; skipping.');
    return;
  }

  let chromium;
  try {
    ({ chromium } = await import('playwright'));
  } catch {
    warn('Playwright is not installed; skipping PDF render. The print button still works.');
    return;
  }

  const server = await startServer();
  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto(server.url('/one-pager/'), { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);
    await mkdir(path.dirname(OUT_PUBLIC), { recursive: true });
    await page.pdf({ path: OUT_PUBLIC, format: 'Letter', printBackground: true, preferCSSPageSize: true });
    await copyFile(OUT_PUBLIC, OUT_DIST);
    console.log('[one-pager-pdf] wrote public/paidi-one-pager.pdf and dist/paidi-one-pager.pdf');
  } catch (error) {
    warn(`could not render the PDF (${error instanceof Error ? error.message.split('\n')[0] : error}).`);
    warn('Run `npx playwright install chromium` to enable it. The print button still works.');
    if (existsSync(OUT_PUBLIC) && !existsSync(OUT_DIST)) await copyFile(OUT_PUBLIC, OUT_DIST).catch(() => {});
  } finally {
    await browser?.close().catch(() => {});
    await server.close();
  }
}

main().catch((error) => warn(`unexpected error: ${error}`));
