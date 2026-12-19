import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { headersFor, parseHeaders, resolveAsset } from './platform.ts';

// A static server for the built site that answers as Cloudflare does in production (scripts/platform.ts): the same
// clean addresses and redirects, a real 404, and the headers dist/_headers names, so the browser tests see the CSP.
const root = new URL('../dist/', import.meta.url).pathname;
const port = Number(process.env.PORT ?? 4777);
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.map': 'application/json',
  '.json': 'application/json',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
};

const isFile = (path: string): boolean => {
  const file = join(root, path);
  return file.startsWith(root) && existsSync(file) && statSync(file).isFile();
};

// The build swaps dist in whole, so _headers is read again for each request rather than once.
const rules = (): ReturnType<typeof parseHeaders> =>
  existsSync(join(root, '_headers')) ? parseHeaders(readFileSync(join(root, '_headers'), 'utf8')) : [];

createServer((request, response) => {
  let address: URL;
  let path: string;
  try {
    address = new URL(request.url ?? '/', 'http://local');
    path = decodeURIComponent(address.pathname);
  } catch {
    // An address that does not decode, such as a cut-off escape, is the client's mistake, never the server's end.
    response.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Bad request');
    return;
  }
  const found = resolveAsset(path, isFile);
  if ('redirect' in found) {
    response.writeHead(307, { location: `${found.redirect}${address.search}` }).end();
    return;
  }
  const headers = Object.fromEntries(headersFor(rules(), path));
  headers['content-type'] = TYPES[extname(found.file)] ?? 'application/octet-stream';
  response.writeHead(found.status, headers);
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(join(root, found.file))
    .on('error', () => response.destroy())
    .pipe(response);
}).listen(port, '127.0.0.1', () => console.log(`Crumza site: http://localhost:${port}/`));
