/**
 * What Cloudflare's static assets do with a request, as wrangler.jsonc configures them, for the local server: the
 * address a file answers at (html_handling "auto-trailing-slash"), the not-found page with a real 404
 * (not_found_handling "404-page"), and the headers _headers adds.
 */

/** A file to answer with and its status, or an address to send the browser to (a 307, the query kept). */
export type Resolved = { readonly file: string; readonly status: 200 | 404 } | { readonly redirect: string };

/**
 * Where a decoded path leads, given whether a path inside the site is a file: `/folder/` serves folder/index.html,
 * `/file` serves file.html, and every other spelling of either redirects to it. An address that leads nowhere, or out
 * of the site, gets the nearest 404.html.
 */
export function resolveAsset(pathname: string, isFile: (path: string) => boolean): Resolved {
  const missing = (): Resolved => {
    const parts = pathname.split('/').slice(1, -1);
    for (let depth = parts.length; depth >= 0; depth--) {
      const file = [...parts.slice(0, depth), '404.html'].join('/');
      if (!parts.slice(0, depth).includes('..') && isFile(file)) return { file, status: 404 };
    }
    return { file: '404.html', status: 404 };
  };
  if (!pathname.startsWith('/') || pathname.split('/').some((part) => part === '..' || part === '.')) return missing();
  const path = pathname.slice(1);
  const folder = (base: string): boolean => isFile(`${base}index.html`);
  if (path === '' || path.endsWith('/')) {
    if (folder(path)) return { file: `${path}index.html`, status: 200 };
    if (path && isFile(`${path.slice(0, -1)}.html`)) return { redirect: `/${path.slice(0, -1)}` };
    return missing();
  }
  for (const index of ['index.html', 'index']) {
    if (path === index || path.endsWith(`/${index}`)) {
      const base = path.slice(0, -index.length);
      if (folder(base)) return { redirect: `/${base}` };
    }
  }
  if (path.endsWith('.html')) {
    return isFile(path) ? { redirect: `/${path.slice(0, -'.html'.length)}` } : missing();
  }
  if (isFile(path)) return { file: path, status: 200 };
  if (isFile(`${path}.html`)) return { file: `${path}.html`, status: 200 };
  if (folder(`${path}/`)) return { redirect: `/${path}/` };
  return missing();
}

/** A _headers rule: a path pattern, the headers it detaches, and the headers it sets. */
export interface HeaderRule {
  readonly pattern: string;
  readonly detach: string[];
  readonly set: [name: string, value: string][];
}

/** Reads _headers: a pattern on a line of its own, its headers indented under it, `! Name` to detach one. */
export function parseHeaders(text: string): HeaderRule[] {
  const rules = new Map<string, HeaderRule>();
  let rule: HeaderRule | undefined;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      const pattern = line.trim();
      rule = rules.get(pattern) ?? { pattern, detach: [], set: [] };
      rules.set(pattern, rule);
      continue;
    }
    if (!rule) continue;
    const entry = line.trim();
    if (entry.startsWith('! ')) rule.detach.push(entry.slice(2).trim().toLowerCase());
    else {
      const colon = entry.indexOf(':');
      if (colon > 0) rule.set.push([entry.slice(0, colon).trim().toLowerCase(), entry.slice(colon + 1).trim()]);
    }
  }
  // Rules apply in the byte order of their patterns, not in the order the file lists them.
  return [...rules.values()].sort((a, b) => Buffer.compare(Buffer.from(a.pattern), Buffer.from(b.pattern)));
}

/** A pattern as a test of a path: `*` matches anything, `:name` one segment. */
const matcher = (pattern: string): RegExp =>
  new RegExp(
    `^${pattern
      .split(/(\*|:[A-Za-z]\w*)/)
      .map((part) =>
        part === '*' ? '.*' : part.startsWith(':') ? '[^/]+' : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      )
      .join('')}$`,
  );

/** Cloudflare's own header on an asset, without Authorization or Range: browsers keep it and ask again each time. */
const DEFAULTS: readonly [string, string][] = [['cache-control', 'public, max-age=0, must-revalidate']];

/**
 * The headers a path gets, names in lower case: Cloudflare's defaults, then every matching rule's. A rule replaces a
 * default, joins a header an earlier rule set with a comma, and detaches before it sets.
 */
export function headersFor(rules: readonly HeaderRule[], pathname: string): Map<string, string> {
  const headers = new Map<string, string>(DEFAULTS);
  const ruled = new Set<string>();
  for (const rule of rules) {
    if (!rule.pattern.startsWith('/') || !matcher(rule.pattern).test(pathname)) continue;
    for (const name of rule.detach) {
      headers.delete(name);
      ruled.delete(name);
    }
    for (const [name, value] of rule.set) {
      const before = headers.get(name);
      headers.set(name, before !== undefined && ruled.has(name) ? `${before}, ${value}` : value);
      ruled.add(name);
    }
  }
  return headers;
}
