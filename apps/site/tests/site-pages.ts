import { readFileSync } from 'node:fs';

export { motionEnds, PATIENCE, watchConsole } from '../../../packages/ui/tests/browser.ts';

// Every page the sitemap lists, read from the build, so a new page is checked without being named here.
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
export const allPaths: readonly string[] = [...sitemap.matchAll(/<loc>https:\/\/crumza\.com([^<]*)<\/loc>/g)].map(
  (match) => match[1] ?? '/',
);

const isIconPage = (path: string): boolean => /^\/docs\/icons\/[^/]+\/$/.test(path);

/** The icon docs pages, hundreds of them, all drawn by one template from the icons' data. */
export const iconPaths: readonly string[] = allPaths.filter(isIconPage).sort();

/**
 * The pages a browser loads: every page, except that the icon pages come as a fixed sample, every eighth and the ten
 * with the longest names, which stress the layout most. Loading all of them took CI past its limit; every icon page
 * is still read from the build without a browser in pages.spec.ts.
 */
export const browserPaths: readonly string[] = (() => {
  const longest = [...iconPaths].sort((a, b) => b.length - a.length || a.localeCompare(b)).slice(0, 10);
  const sample = new Set([...iconPaths.filter((_, i) => i % 8 === 0), ...longest]);
  return allPaths.filter((path) => !isIconPage(path) || sample.has(path));
})();
