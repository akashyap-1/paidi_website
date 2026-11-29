/**
 * Looks up optional assets at build time so every one of them can be missing
 * without breaking the page.
 *
 * Photos:  src/assets/team/<id>.jpg   optimized by Astro (AVIF/WebP, sized)   <- preferred
 *          public/team/<id>.jpg       served as-is
 * Logos:   public/logos/<name>.svg    (or .png)
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import type { ImageMetadata } from 'astro';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

const optimizable = import.meta.glob<{ default: ImageMetadata }>('../assets/team/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

function publicFile(folder: string, name: string, extensions: string[]): string | null {
  for (const extension of extensions) {
    if (existsSync(path.join(PUBLIC_DIR, folder, `${name}.${extension}`))) return `/${folder}/${name}.${extension}`;
  }
  return null;
}

export type Photo = { kind: 'optimized'; image: ImageMetadata } | { kind: 'public'; src: string } | null;

export function teamPhoto(id: string): Photo {
  for (const [file, module] of Object.entries(optimizable)) {
    if (path.basename(file).replace(/\.[^.]+$/, '') === id) return { kind: 'optimized', image: module.default };
  }
  const src = publicFile('team', id, ['jpg', 'jpeg', 'png', 'webp']);
  return src ? { kind: 'public', src } : null;
}

/** Site-relative path of a client logo, or null when the file has not been added yet. */
export function clientLogo(name: string): string | null {
  return publicFile('logos', name, ['svg', 'png', 'webp']);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]!.toUpperCase())
    .slice(0, 2)
    .join('');
}
