import { createHash } from 'node:crypto';

// Script elements that hold data, not code: the policy does not govern them, and their hashes would only grow it.
const DATA = /\btype\s*=\s*["']?application\/(?:ld\+)?json/i;

/** The text of every inline script in a page that a browser would run: classic, module or speculation rules. */
export function inlineScripts(html: string): string[] {
  const found: string[] = [];
  for (const [, attributes = '', text = ''] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\bsrc\s*=/i.test(attributes) || DATA.test(attributes)) continue;
    found.push(text);
  }
  return found;
}

/** A script's source as a policy names it. */
export const cspHash = (text: string): string =>
  `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;

/** The hashes of every inline script across the pages, once each, in a stable order. */
export const cspHashes = (pages: Iterable<string>): string[] =>
  [...new Set([...pages].flatMap((html) => inlineScripts(html).map(cspHash)))].sort();

/**
 * The site's policy: everything from its own origin, inline scripts only by hash, inline styles allowed (the pages
 * and the kit set custom properties in style attributes), images also as data: addresses (drawn in CSS), and framed
 * by its own pages alone (the desktop playground frames its demos).
 */
export const contentSecurityPolicy = (hashes: readonly string[]): string =>
  [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self'",
    "frame-src 'self'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join('; ');

/** Bundles carry a hash of their content in their names, so the same address never serves other bytes. */
export const IMMUTABLE = 'public, max-age=31536000, immutable';

/**
 * Cloudflare's _headers: security headers on every response, and the hashed bundles under /assets/ cached for good.
 * Pages keep Cloudflare's default, revalidated on every visit. A line is limited to 2,000 characters there.
 */
export function headersFile(hashes: readonly string[]): string {
  const text = `/*
  Content-Security-Policy: ${contentSecurityPolicy(hashes)}
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

/assets/*
  ! Cache-Control
  Cache-Control: ${IMMUTABLE}
`;
  const long = text.split('\n').find((line) => line.length > 2000);
  if (long)
    throw new Error(`A _headers line is ${long.length} characters, over Cloudflare's 2,000: ${long.slice(0, 80)}`);
  return text;
}
