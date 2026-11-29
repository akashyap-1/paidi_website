// Automated checks against the built site, served under its real base path.
// Run `npm run build` first, then `npm run verify`.
//
// Checks: every internal link and asset resolves, no console errors, no
// horizontal scroll at any breakpoint, one <h1> per page, reduced-motion and
// no-JS rendering, keyboard operation of the menu, accordion and form, the JS
// budget for the home page, and banned words in the built HTML.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { chromium } from 'playwright';
import { startServer, DIST } from './lib/static-server.mjs';

const PAGES = ['/', '/services/', '/approach/', '/about/', '/faq/', '/contact/', '/one-pager/', '/privacy/', '/404.html'];
const WIDTHS = [375, 768, 1280, 1920];
const BANNED = [
  'empower',
  'unlock',
  'supercharge',
  'revolutionize',
  'seamless',
  'cutting-edge',
  'cutting edge',
  'lorem ipsum',
  'high school',
  'student',
  'grade',
];

const failures = [];
const notes = [];
const fail = (message) => failures.push(message);
const pass = (message) => notes.push(message);

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** Visible text of an HTML document, without scripts, styles and tags. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ');
}

const server = await startServer();
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] });

// --- 1. Links and assets -----------------------------------------------------
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const seen = new Map();
  const check = async (target) => {
    if (seen.has(target)) return seen.get(target);
    const response = await context.request.get(target, { failOnStatusCode: false });
    seen.set(target, response.status());
    return response.status();
  };

  for (const route of PAGES) {
    const page = await context.newPage();
    const bad = [];
    page.on('response', (response) => {
      const expected404 = route === '/404.html' && response.url() === server.url(route);
      if (response.status() >= 400 && !expected404) bad.push(`${response.status()} ${response.url()}`);
    });
    await page.goto(server.url(route), { waitUntil: 'networkidle' });
    const hrefs = await page.$$eval('a[href]', (links) => links.map((link) => link.getAttribute('href')));
    for (const href of hrefs) {
      if (!href || /^(mailto:|tel:|https?:\/\/(?!127\.0\.0\.1))/.test(href) || href.startsWith('#')) continue;
      if (!href.startsWith(server.base)) {
        fail(`${route}: internal link escapes the base path: ${href}`);
        continue;
      }
      const status = await check(server.origin + href.replace(/#.*$/, ''));
      if (status >= 400) fail(`${route}: broken link ${href} (${status})`);
      const hash = href.includes('#') ? href.split('#')[1] : '';
      if (hash) {
        const target = await context.newPage();
        await target.goto(server.origin + href.replace(/#.*$/, ''));
        if (!(await target.$(`[id="${hash}"]`))) fail(`${route}: link target #${hash} missing on ${href}`);
        await target.close();
      }
    }
    bad.forEach((line) => fail(`${route}: failed request ${line}`));
    await page.close();
  }
  for (const asset of ['/paidi-one-pager.pdf', '/og.png', '/favicon.svg', '/sitemap-index.xml', '/robots.txt']) {
    const status = await check(server.url(asset));
    if (status >= 400) fail(`missing asset ${asset} (${status})`);
  }
  pass(`links and assets resolve under ${server.base} (${seen.size} URLs checked)`);
  await context.close();
}

// --- 2. Console errors, horizontal scroll, headings, at every breakpoint -----
for (const width of WIDTHS) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  for (const route of PAGES) {
    const page = await context.newPage();
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error' && !/404 \(Not Found\)/.test(message.text())) errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(String(error)));
    await page.goto(server.url(route), { waitUntil: 'networkidle' });
    await page.waitForTimeout(route === '/' ? 2600 : 300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) fail(`${route} @${width}: horizontal scroll (${overflow}px)`);
    const h1 = await page.$$eval('h1', (nodes) => nodes.length);
    if (h1 !== 1) fail(`${route}: expected one <h1>, found ${h1}`);
    if (errors.length) fail(`${route} @${width}: console errors: ${errors.join(' | ')}`);
    if (width === 375) {
      const small = await page.$$eval('a[href], button, summary, input, select, textarea', (nodes) =>
        nodes
          .filter((node) => {
            const rect = node.getBoundingClientRect();
            const style = getComputedStyle(node);
            if (!rect.width || style.visibility === 'hidden' || node.closest('[aria-hidden="true"]')) return false;
            if (node.closest('.hp')) return false;
            // Links inside running text are exempt from the target-size rule.
            if (node.matches('a') && style.display === 'inline') return false;
            return rect.height < 43.5;
          })
          .map((node) => `${node.tagName.toLowerCase()} "${(node.textContent || '').trim().slice(0, 30)}"`),
      );
      if (small.length) fail(`${route} @375: tap targets under 44px: ${[...new Set(small)].join(', ')}`);
    }
    await page.close();
  }
  await context.close();
}
pass(`no console errors, no horizontal scroll, one <h1> per page at ${WIDTHS.join(', ')}px`);

// --- 3. Reduced motion: no motion, all content visible -----------------------
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  for (const route of PAGES) {
    const page = await context.newPage();
    let threeLoaded = false;
    page.on('request', (request) => {
      if (/skyline3d/.test(request.url())) threeLoaded = true;
    });
    await page.goto(server.url(route), { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const hidden = await page.$$eval('[data-reveal], [data-clip]', (nodes) =>
      nodes.filter((node) => {
        const style = getComputedStyle(node);
        return Number(style.opacity) < 1 || (style.clipPath !== 'none' && style.clipPath.includes('100%'));
      }).length,
    );
    if (hidden) fail(`${route} (reduced motion): ${hidden} elements still hidden`);
    if (threeLoaded) fail(`${route} (reduced motion): the particle skyline was loaded`);
    await page.close();
  }
  pass('reduced motion: all content visible at once, particle skyline not loaded');
  await context.close();
}

// --- 4. No JavaScript ---------------------------------------------------------
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false });
  for (const route of PAGES) {
    const page = await context.newPage();
    await page.goto(server.url(route), { waitUntil: 'load' });
    const state = await page.evaluate(() => {
      const visible = (el) => Boolean(el) && getComputedStyle(el).opacity === '1' && el.getBoundingClientRect().height > 0;
      return {
        h1: visible(document.querySelector('h1')),
        nav: document.querySelectorAll('header nav a, #footer-nav a').length,
        footer: visible(document.querySelector('footer')),
        hiddenReveals: [...document.querySelectorAll('[data-reveal], [data-clip]')].filter((el) => getComputedStyle(el).opacity !== '1').length,
      };
    });
    if (!state.h1) fail(`${route} (no JS): headline not visible`);
    if (!state.nav) fail(`${route} (no JS): no navigation links`);
    if (!state.footer) fail(`${route} (no JS): footer not visible`);
    if (state.hiddenReveals) fail(`${route} (no JS): ${state.hiddenReveals} elements hidden`);
    if (route === '/') {
      const skyline = await page.$eval('.stage-fallback', (el) => getComputedStyle(el).opacity === '1' && el.getBoundingClientRect().height > 100);
      if (!skyline) fail('home (no JS): static skyline not shown');
    }
    if (route === '/contact/') {
      const action = await page.$eval('[data-contact-form]', (form) => form.getAttribute('action') ?? '');
      if (!action.startsWith('mailto:')) fail('contact (no JS): form has no mailto fallback');
    }
    await page.close();
  }
  pass('no JS: headline, navigation, content and footer readable; static skyline shown; form falls back to mailto');
  await context.close();
}

// --- 5. Keyboard ---------------------------------------------------------------
{
  // Mobile menu: open with Enter, focus stays inside, Esc closes and returns focus.
  const mobile = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const page = await mobile.newPage();
  await page.goto(server.url('/'), { waitUntil: 'networkidle' });
  await page.focus('[data-menu-open]');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  if (!(await page.$eval('[data-menu]', (dialog) => dialog.open))) fail('keyboard: menu did not open with Enter');
  const lock = await page.evaluate(() => getComputedStyle(document.documentElement).overflow);
  if (lock !== 'hidden') fail('keyboard: page scroll is not locked while the menu is open');
  let escaped = false;
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press('Tab');
    if (!(await page.evaluate(() => Boolean(document.activeElement?.closest('[data-menu]'))))) escaped = true;
  }
  if (escaped) fail('keyboard: focus left the open menu');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  if (await page.$eval('[data-menu]', (dialog) => dialog.open)) fail('keyboard: Esc did not close the menu');
  if (!(await page.evaluate(() => document.activeElement?.matches('[data-menu-open]')))) fail('keyboard: focus did not return to the menu button');
  await mobile.close();

  const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 } });

  // Accordion: Enter opens and closes.
  const faq = await desktop.newPage();
  await faq.goto(server.url('/faq/'), { waitUntil: 'networkidle' });
  await faq.focus('details[data-accordion] summary');
  await faq.keyboard.press('Enter');
  await faq.waitForTimeout(700);
  if (!(await faq.$eval('details[data-accordion]', (el) => el.open))) fail('keyboard: accordion did not open with Enter');
  await faq.keyboard.press('Enter');
  await faq.waitForTimeout(700);
  if (await faq.$eval('details[data-accordion]', (el) => el.open)) fail('keyboard: accordion did not close with Enter');
  await faq.close();

  // Form: submitting empty shows inline errors and moves focus to the first one.
  const contact = await desktop.newPage();
  await contact.goto(server.url('/contact/'), { waitUntil: 'networkidle' });
  await contact.focus('#cf-name');
  await contact.keyboard.press('Enter');
  await contact.waitForTimeout(200);
  const form = await contact.evaluate(() => ({
    errors: [...document.querySelectorAll('[data-contact-form] .error')].filter((el) => !el.hidden).length,
    focus: document.activeElement?.id,
  }));
  if (form.errors < 4) fail(`keyboard: expected inline form errors, found ${form.errors}`);
  if (form.focus !== 'cf-name') fail('keyboard: focus did not move to the first invalid field');
  await contact.fill('#cf-email', 'not-an-email');
  await contact.keyboard.press('Tab');
  const emailError = await contact.$eval('#cf-email-error', (el) => el.textContent);
  if (!/valid email/i.test(emailError ?? '')) fail('form: invalid email is not reported');

  // A filled-in form posts JSON to the endpoint and shows the success state.
  let posted = null;
  await contact.route('**/form-endpoint-test', async (route) => {
    posted = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await contact.evaluate((endpoint) => {
    document.querySelector('[data-contact-form]').dataset.endpoint = endpoint;
  }, `${server.origin}/form-endpoint-test`);
  await contact.fill('#cf-name', 'Test Person');
  await contact.fill('#cf-email', 'test@example.com');
  await contact.fill('#cf-company', 'Example Co');
  await contact.selectOption('#cf-size', { index: 2 });
  await contact.fill('#cf-workflow', 'Weekly reporting.');
  await contact.focus('[data-submit]');
  await contact.keyboard.press('Enter');
  await contact.waitForTimeout(1500);
  const sent = await contact.evaluate(() => ({
    success: !document.querySelector('[data-success]').hidden,
    label: document.querySelector('[data-success-label]').textContent,
    formHidden: document.querySelector('[data-contact-form]').hidden,
  }));
  if (!posted || posted.email !== 'test@example.com' || !posted.team_size) fail('form: JSON was not posted to the endpoint');
  if (!sent.success || !sent.formHidden || sent.label !== 'MESSAGE_SENT') fail(`form: success state not shown (${JSON.stringify(sent)})`);

  // With no endpoint, a honeypot hit is swallowed and a failed request offers the email fallback.
  await contact.reload({ waitUntil: 'networkidle' });
  await contact.route('**/form-endpoint-fail', (route) => route.fulfill({ status: 500, body: 'no' }));
  await contact.evaluate((endpoint) => {
    document.querySelector('[data-contact-form]').dataset.endpoint = endpoint;
  }, `${server.origin}/form-endpoint-fail`);
  await contact.fill('#cf-name', 'Test Person');
  await contact.fill('#cf-email', 'test@example.com');
  await contact.fill('#cf-company', 'Example Co');
  await contact.selectOption('#cf-size', { index: 1 });
  await contact.fill('#cf-workflow', 'Weekly reporting.');
  await contact.click('[data-submit]');
  await contact.waitForTimeout(1200);
  const failed = await contact.evaluate(() => ({
    shown: !document.querySelector('[data-failure]').hidden,
    href: document.querySelector('[data-failure-link]').getAttribute('href') ?? '',
  }));
  if (!failed.shown || !failed.href.startsWith('mailto:')) fail('form: error state with mailto fallback not shown');
  await contact.close();
  await desktop.close();
  pass('keyboard: menu overlay (focus trap, Esc, scroll lock), accordion and form all operable; form success and error states work');
}

// --- 6. JavaScript budget for the home page -----------------------------------
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  const scripts = new Set();
  page.on('response', (response) => {
    const pathname = new URL(response.url()).pathname;
    if (response.request().resourceType() === 'script' || pathname.endsWith('.js')) scripts.add(pathname);
  });
  await page.goto(server.url('/'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  let total = 0;
  const parts = [];
  for (const pathname of scripts) {
    const file = path.join(DIST, pathname.slice(server.base.length));
    const size = zlib.gzipSync(await readFile(file)).length;
    total += size;
    parts.push(`${path.basename(file)} ${(size / 1024).toFixed(1)}KB`);
  }
  const html = await readFile(path.join(DIST, 'index.html'), 'utf8');
  const inline = [...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].reduce((sum, match) => sum + zlib.gzipSync(match[1]).length, 0);
  total += inline;
  const summary = `home JS (gzip): ${(total / 1024).toFixed(1)}KB total [${parts.join(', ')}, inline ${(inline / 1024).toFixed(1)}KB]`;
  if (total > 200 * 1024) fail(`${summary} exceeds the 200KB budget`);
  else pass(summary);
  await context.close();
}

await browser.close();
await server.close();

// --- 7. Banned words and price-like strings in the built HTML -----------------
{
  const files = await htmlFiles(DIST);
  for (const file of files) {
    const text = visibleText(await readFile(file, 'utf8'));
    const lower = text.toLowerCase();
    for (const word of BANNED) {
      if (new RegExp(`\\b${word}`, 'i').test(lower)) fail(`${path.relative(DIST, file)}: banned word "${word}"`);
    }
    if (/\$\s?\d|\d\s?(usd|dollars)\b/i.test(text)) fail(`${path.relative(DIST, file)}: price-like string`);
    if (text.includes('$')) fail(`${path.relative(DIST, file)}: "$" appears in visible text`);
    if (/TODO[:\[]/.test(text)) fail(`${path.relative(DIST, file)}: raw TODO marker in production output`);
  }
  pass(`banned-word and price scan clean across ${files.length} HTML files`);
}

console.log(notes.map((line) => `  ok  ${line}`).join('\n'));
if (failures.length) {
  console.log(`\n${failures.length} problem(s):`);
  console.log(failures.map((line) => `  !!  ${line}`).join('\n'));
  process.exit(1);
}
console.log('\nAll checks passed.');
