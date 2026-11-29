/**
 * Builds a link that works under any base path (GitHub project page or custom domain).
 * Always use this for internal links and assets; never hardcode a leading "/".
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(path = '/'): string {
  if (/^([a-z]+:|#|\/\/)/i.test(path)) return path;
  return `${BASE}/${path.replace(/^\/+/, '')}`;
}

/** Absolute URL for canonical links, Open Graph tags and structured data. */
export function absoluteUrl(path = '/'): string {
  const site = (import.meta.env.SITE ?? '').replace(/\/+$/, '');
  return `${site}${url(path)}`;
}

/** True when `href` points at the page currently being rendered. */
export function isCurrent(href: string, pathname: string): boolean {
  const clean = (value: string) => value.replace(/#.*$/, '').replace(/\/+$/, '');
  return clean(url(href)) === clean(pathname);
}
