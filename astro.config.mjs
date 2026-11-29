// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), 'PUBLIC_');
/** First non-empty value. CI passes unset variables as empty strings. */
const pick = (/** @type {(string | undefined)[]} */ ...values) => values.find((value) => value && value.trim()) ?? '';

// Project-page defaults. For a custom domain set PUBLIC_SITE_URL to the domain
// and PUBLIC_BASE_PATH to "/" (see README, "Switching to a custom domain").
const site = pick(process.env.PUBLIC_SITE_URL, env.PUBLIC_SITE_URL, 'https://akashyap-1.github.io');
const rawBase = pick(process.env.PUBLIC_BASE_PATH, env.PUBLIC_BASE_PATH, '/paidi_website/');
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`;

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
