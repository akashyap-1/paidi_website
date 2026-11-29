// Rewrites PLACEHOLDERS.md from what is still open:
//   - every `TODO:` string in src/content/site.ts
//   - LinkedIn URLs still set to "TODO"
//   - missing logo and headshot files
//   - environment variables that are not set
// Run with `npm run placeholders`.
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'src', 'content', 'site.ts');
const site = await import(pathToFileURL(CONTENT).href);
const source = (await readFile(CONTENT, 'utf8')).split('\n');

const PATTERN = /^TODO(?:\[([^\]]*)\])?:\s*/;

/** Which page each top-level export of site.ts belongs to. */
const PAGE_OF = {
  brand: 'Site-wide',
  cta: 'Site-wide',
  ctaBand: 'Site-wide',
  seo: 'Site-wide',
  footer: 'Site-wide',
  hero: 'Home (`/`)',
  clients: 'Home (`/`)',
  buildPreview: 'Home (`/`)',
  processIntro: 'Home (`/`)',
  process: 'Home (`/`) and Approach (`/approach/`)',
  ethics: 'Home (`/`) and Approach (`/approach/`)',
  testimonials: 'Home (`/`)',
  servicesPage: 'Services (`/services/`)',
  services: 'Services (`/services/`)',
  approachPage: 'Approach (`/approach/`)',
  aboutPage: 'About (`/about/`)',
  team: 'About (`/about/`)',
  members: 'About (`/about/`)',
  advisors: 'About (`/about/`)',
  faqPage: 'FAQ (`/faq/`)',
  faq: 'FAQ (`/faq/`)',
  contactPage: 'Contact (`/contact/`)',
  onePager: 'One-pager (`/one-pager/`)',
  privacyPage: 'Privacy (`/privacy/`)',
  notFound: '404',
};

/** Line number of a string in site.ts, searching forward so repeated strings map in order. */
const cursors = new Map();
function lineOf(text) {
  const needle = text.slice(0, 60);
  const from = cursors.get(needle) ?? 0;
  for (let i = from; i < source.length; i++) {
    if (source[i].includes(needle)) {
      cursors.set(needle, i + 1);
      return i + 1;
    }
  }
  return null;
}

const byPage = new Map();
const add = (page, row) => byPage.set(page, [...(byPage.get(page) ?? []), row]);

function walk(value, trail, page) {
  if (typeof value === 'string') {
    const match = PATTERN.exec(value);
    if (match) {
      const line = lineOf(value);
      add(page, {
        where: trail,
        line,
        note: match[1] || 'Write the final copy',
        current: value.slice(match[0].length),
      });
    }
    return;
  }
  if (Array.isArray(value)) value.forEach((item, index) => walk(item, `${trail}[${index}]`, page));
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) walk(child, `${trail}.${key}`, page);
  }
}

for (const [name, value] of Object.entries(site)) {
  if (typeof value === 'function') continue;
  walk(value, name, PAGE_OF[name] ?? 'Other');
}

// LinkedIn links.
const linkedin = [];
if (site.brand.linkedin === 'TODO') linkedin.push('`brand.linkedin` (company page; footer link)');
for (const [group, people] of [['team', site.team], ['members', site.members], ['advisors', site.advisors]]) {
  people.forEach((person, index) => {
    if (person.linkedin === 'TODO') linkedin.push(`\`${group}[${index}].linkedin\` (${person.name.replace(PATTERN, '')})`);
  });
}

// Assets.
const has = (...parts) => existsSync(path.join(ROOT, ...parts));
const assets = [];
for (const client of site.clients.items) {
  if (!['svg', 'png', 'webp'].some((ext) => has('public', 'logos', `${client.logo}.${ext}`))) {
    assets.push(`\`public/logos/${client.logo}.svg\` (or \`.png\`): ${client.name} logo. Until it exists the site shows a text wordmark in a dashed box.`);
  }
}
for (const person of [...site.team, ...site.members, ...site.advisors]) {
  const found = ['jpg', 'jpeg', 'png', 'webp'].some((ext) => has('src', 'assets', 'team', `${person.id}.${ext}`) || has('public', 'team', `${person.id}.${ext}`));
  if (!found) {
    assets.push(`\`src/assets/team/${person.id}.jpg\` (optimized) or \`public/team/${person.id}.jpg\`: photo of ${person.name.replace(PATTERN, '')}. Until it exists the site shows initials and \`PHOTO_PENDING\`.`);
  }
}
if (!has('public', 'brand', 'logo.svg')) {
  assets.push('`public/brand/logo.svg`: the real logo. Until then a dashed "LOGO" square is shown. Swap it in `src/components/Logo.astro` (one file).');
}
assets.push('Open Graph image: generated at build by `src/pages/og.png.ts`. To use a designed image instead, delete that file and add `public/og.png` (1200 × 630).');

// Environment variables.
const envFile = has('.env') ? await readFile(path.join(ROOT, '.env'), 'utf8') : '';
const envSet = (name) => Boolean(process.env[name]) || new RegExp(`^${name}=\\S+`, 'm').test(envFile);
const ENV = [
  ['PUBLIC_SITE_URL', 'The site origin. Defaults to `https://akashyap-1.github.io`. Set it for a custom domain.'],
  ['PUBLIC_BASE_PATH', 'The sub-path. Defaults to `/paidi_website/`. Set to `/` for a custom domain.'],
  ['PUBLIC_FORM_ENDPOINT', 'Formspree-compatible endpoint for the contact form. Unset: the form opens a prefilled email.'],
  ['PUBLIC_BOOKING_URL', 'Cal.com or Calendly link. Unset: the contact page shows `BOOKING_LINK_PENDING`.'],
  ['PUBLIC_CONTACT_EMAIL', 'Address shown on the site and used for email fallbacks. Unset: "Email address to come".'],
];

const total = [...byPage.values()].reduce((sum, rows) => sum + rows.length, 0);
const out = [];
out.push('# Placeholders');
out.push('');
out.push('Everything the team still needs to supply before launch. This file is generated: run `npm run placeholders` to refresh it after editing.');
out.push('');
out.push(`- **${total}** copy placeholders in \`src/content/site.ts\``);
out.push(`- **${linkedin.length}** LinkedIn links`);
out.push(`- **${assets.length - 1}** missing asset files`);
out.push(`- **${ENV.filter(([name]) => !envSet(name)).length}** environment variables not set`);
out.push('');
out.push('How placeholders work: a string in `src/content/site.ts` that starts with `TODO:` (or `TODO[note]:`) is a placeholder. In `npm run dev` it is outlined with a dashed line and a TODO tag. In a production build the text after the prefix is shown as-is. To finish one, replace the whole string with the real copy.');
out.push('');
out.push('## Copy, by page');
const order = [...new Set(Object.values(PAGE_OF))];
for (const page of order) {
  const rows = byPage.get(page);
  if (!rows?.length) continue;
  out.push('');
  out.push(`### ${page}`);
  out.push('');
  out.push('| Where in `site.ts` | Line | What to write | Shown on the site until then |');
  out.push('|---|---|---|---|');
  for (const row of rows) {
    const cell = (text) => String(text).replace(/\|/g, '\\|');
    out.push(`| \`${row.where}\` | ${row.line ? `[${row.line}](src/content/site.ts#L${row.line})` : ''} | ${cell(row.note)} | ${cell(row.current)} |`);
  }
}
out.push('');
out.push('## Testimonials');
out.push('');
out.push('`testimonials.items` holds three placeholder cards (the third is hidden). No quote on the site is real yet. Before launch, either replace each with a real quote the client has approved, or set `hidden: true` on every card: the section disappears when no card is visible.');
out.push('');
out.push('## LinkedIn links');
out.push('');
out.push('Each is set to `"TODO"` in `src/content/site.ts`, which renders the icon disabled. Replace with the full profile URL.');
out.push('');
linkedin.forEach((line) => out.push(`- ${line}`));
out.push('');
out.push('## Assets');
out.push('');
assets.forEach((line) => out.push(`- ${line}`));
out.push('');
out.push('## Environment variables');
out.push('');
out.push('Set locally in `.env` (copy `.env.example`) and for the deployed site as repository variables (Settings → Secrets and variables → Actions → Variables).');
out.push('');
out.push('| Variable | Status | What it does |');
out.push('|---|---|---|');
for (const [name, text] of ENV) out.push(`| \`${name}\` | ${envSet(name) ? 'set' : 'not set'} | ${text} |`);
out.push('');
out.push('## Facts to confirm');
out.push('');
out.push('- **Raphy**: full name (`members[0].name`).');
out.push("- **Jonathon Beschen**: title (`advisors[1].role`). Ben Franklin Technology Partners appears only as part of his title.");
out.push('- **Privacy page**: have the notice reviewed, then remove the "Draft notice" line (`privacyPage.reviewNote`).');
out.push('- **Services copy**: the ten capability descriptions are first drafts written from the brief. They are not marked `TODO`, so read them once.');
out.push('- **Hero HUD coordinates and "EST. 2026"**: taken from the brief (`hero.meta`).');
out.push('');

await writeFile(path.join(ROOT, 'PLACEHOLDERS.md'), out.join('\n'));
console.log(`PLACEHOLDERS.md written: ${total} copy placeholders, ${linkedin.length} LinkedIn links, ${assets.length - 1} missing assets.`);
