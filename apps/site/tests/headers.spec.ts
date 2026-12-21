import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

const dist = new URL('../dist/', import.meta.url).pathname;

/** Every HTML file in the build. */
const pages = (readdirSync(dist, { recursive: true }) as string[]).filter((file) => file.endsWith('.html'));

// The policy allows inline scripts by hash alone, so a script the build forgot to hash would not run in production.
test('every inline script in the built pages has its hash in the content security policy', () => {
  const policy = /^\s+Content-Security-Policy: (.+)$/m.exec(readFileSync(join(dist, '_headers'), 'utf8'))?.[1] ?? '';
  const scripts = policy.split(';').find((directive) => directive.trim().startsWith('script-src')) ?? '';
  expect(scripts).not.toContain("'unsafe-inline'");
  const missing = new Set<string>();
  let inline = 0;
  for (const file of pages) {
    const html = readFileSync(join(dist, file), 'utf8');
    for (const [, attributes = '', text = ''] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (attributes.includes('src=') || attributes.includes('application/ld+json')) continue;
      inline++;
      const hash = `'sha256-${createHash('sha256').update(text).digest('base64')}'`;
      if (!scripts.includes(hash)) missing.add(`${file}: ${text.slice(0, 60)}`);
    }
  }
  expect(inline).toBeGreaterThan(pages.length);
  expect([...missing]).toEqual([]);
});

test('a page comes with the security headers and is checked again on each visit; a bundle is kept for good', async ({
  request,
}) => {
  const response = await request.get('/docs/components/button/');
  expect(response.status()).toBe(200);
  const headers = response.headers();
  expect(headers['content-security-policy']).toContain("frame-ancestors 'self'");
  expect(headers['content-security-policy']).toContain("script-src 'self' 'sha256-");
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['strict-transport-security']).toMatch(/max-age=\d{8}/);
  expect(headers['cache-control']).toContain('must-revalidate');
  const bundle = /<link rel="stylesheet" href="(\/assets\/site-[^"]+\.css)">/.exec(await response.text())?.[1];
  expect(bundle).toBeDefined();
  const asset = await request.get(bundle ?? '');
  expect(asset.status()).toBe(200);
  expect(asset.headers()['cache-control']).toBe('public, max-age=31536000, immutable');
});

test('an address that leads nowhere answers 404 with the not-found page', async ({ request }) => {
  for (const path of ['/no-such-page/', '/docs/components/no-such-part/', '/no-such-file.html']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(404);
    expect(await response.text(), path).toContain('Page not found');
  }
  const page = await request.get('/404', { maxRedirects: 0 });
  expect(await page.text()).not.toContain('rel="canonical"');
});

test('pages answer at their clean addresses, and a file name redirects there as on Cloudflare', async ({ request }) => {
  for (const app of ['editor', 'design', 'docs', 'sheets', 'slides']) {
    expect((await request.get(`/showcase/desktop/${app}`, { maxRedirects: 0 })).status(), app).toBe(200);
  }
  const named = await request.get('/showcase/desktop/editor.html?a=1', { maxRedirects: 0 });
  expect(named.status()).toBe(307);
  expect(named.headers().location).toBe('/showcase/desktop/editor?a=1');
  const index = await request.get('/docs/index.html', { maxRedirects: 0 });
  expect(index.headers().location).toBe('/docs/');
  expect((await request.get('/docs', { maxRedirects: 0 })).headers().location).toBe('/docs/');
});

test('an address that does not decode answers 400, and the server keeps serving', async ({ request }) => {
  expect((await request.get('/%E0%A4%A')).status()).toBe(400);
  expect((await request.get('/')).status()).toBe(200);
});
