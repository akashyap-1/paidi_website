// Serves dist/ under the site's base path, the way GitHub Pages would.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DIST = path.join(ROOT, 'dist');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

/** Reads the base path the site was built with from the built home page. */
export function detectBase() {
  const index = path.join(DIST, 'index.html');
  if (!existsSync(index)) return '/';
  const match = /href="([^"]*?)favicon\.png"/.exec(readFileSync(index, 'utf8'));
  return match?.[1] || '/';
}

export async function startServer({ port = 0, base = detectBase() } = {}) {
  const prefix = base.replace(/\/+$/, '');

  const server = http.createServer(async (req, res) => {
    const requestPath = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
    const send = async (file, status = 200) => {
      const body = await readFile(file);
      res.writeHead(status, {
        'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(body);
    };
    const notFound = async () => {
      const page = path.join(DIST, '404.html');
      if (existsSync(page)) return send(page, 404);
      res.writeHead(404).end('Not found');
    };

    try {
      if (prefix && !requestPath.startsWith(`${prefix}/`) && requestPath !== prefix) return await notFound();
      const relative = requestPath.slice(prefix.length) || '/';
      let file = path.join(DIST, relative);
      if (!file.startsWith(DIST)) return await notFound();
      if (existsSync(file) && (await stat(file)).isDirectory()) {
        if (!requestPath.endsWith('/')) {
          res.writeHead(301, { Location: `${requestPath}/` }).end();
          return;
        }
        file = path.join(file, 'index.html');
      }
      if (!existsSync(file)) return await notFound();
      await send(file);
    } catch (error) {
      res.writeHead(500).end(String(error));
    }
  });

  await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
  const address = server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  return {
    base,
    origin: `http://127.0.0.1:${actualPort}`,
    url: (route = '/') => `http://127.0.0.1:${actualPort}${prefix}/${route.replace(/^\/+/, '')}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

// Run directly: `node scripts/lib/static-server.mjs [port]`
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = await startServer({ port: Number(process.argv[2] ?? 4321) });
  console.log(`Serving dist/ at ${server.url('/')}`);
}
