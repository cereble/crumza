import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { localWorker } from './local.ts';
import { headersFor, parseHeaders, resolveAsset } from './platform.ts';

// Serves the built site as Cloudflare does in production: the files answer at the same clean addresses, with the same
// redirects, a real 404 and the headers dist/_headers names (scripts/platform.ts), and the site's Worker runs in front
// of them (scripts/local.ts). So the browser tests see the CSP, and a visit is counted here as it is there.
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

/** The static files, as an answer to a request. */
async function files(request: Request): Promise<Response> {
  const address = new URL(request.url);
  let path: string;
  try {
    path = decodeURIComponent(address.pathname);
  } catch {
    // An address that does not decode, such as a cut-off escape, is the client's mistake, never the server's end.
    return new Response('Bad request', { status: 400 });
  }
  const found = resolveAsset(path, isFile);
  if ('redirect' in found) {
    return new Response(null, { status: 307, headers: { location: `${found.redirect}${address.search}` } });
  }
  const headers = headersFor(rules(), path);
  headers.set('content-type', TYPES[extname(found.file)] ?? 'application/octet-stream');
  return new Response(readFileSync(join(root, found.file)), { status: found.status, headers: [...headers] });
}

const worker = localWorker({ fetch: files });

createServer(async (incoming, outgoing) => {
  const { method = 'GET', headers, url = '/' } = incoming;
  try {
    const parts: Buffer[] = [];
    for await (const part of incoming) parts.push(part);
    const sent = method === 'GET' || method === 'HEAD' ? null : Buffer.concat(parts);
    const given = Object.entries(headers).map(([name, value]): [string, string] => [name, String(value)]);
    const answer = await worker(new Request(`http://${headers.host}${url}`, { method, headers: given, body: sent }));
    outgoing.writeHead(answer.status, Object.fromEntries(answer.headers));
    outgoing.end(method === 'HEAD' ? undefined : Buffer.from(await answer.arrayBuffer()));
  } catch (error) {
    console.error(error);
    outgoing.writeHead(500).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`Crumza site: http://localhost:${port}/`));
