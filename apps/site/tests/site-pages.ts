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

/** The layout faults on the page as it lies now: see layout.spec.ts for what counts as one. Runs in the page. */
export function layoutFaults(): string[] {
  const out: string[] = [];
  const root = document.scrollingElement ?? document.documentElement;
  if (root.scrollWidth > window.innerWidth + 1) out.push(`scrolls sideways: ${root.scrollWidth} px`);
  // A word is broken when its letters sit on two lines; a break after a hyphen or a slash is ordinary. Text that sits
  // on one line cannot break a word, so only text over several lines is read word by word.
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines = (): number =>
    new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (!parent || parent.closest('svg, canvas, pre, [aria-hidden="true"], .cz-sr, [hidden]')) continue;
    if (!parent.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
    range.selectNodeContents(node);
    if (lines() < 2) continue;
    const text = node.textContent ?? '';
    for (const match of text.matchAll(/\S{4,}/g)) {
      const start = match.index ?? 0;
      range.setStart(node, start);
      range.setEnd(node, start + match[0].length);
      if (lines() < 2) continue;
      // Find where the word turns the line, and allow it only after a hyphen or a slash.
      let ordinary = false;
      for (let i = 1; i < match[0].length; i++) {
        range.setStart(node, start + i);
        range.setEnd(node, start + i + 1);
        const top = Math.round(range.getClientRects()[0]?.top ?? 0);
        range.setStart(node, start);
        range.setEnd(node, start + 1);
        if (top !== Math.round(range.getClientRects()[0]?.top ?? 0)) {
          ordinary = /[-/]/.test(match[0][i - 1] ?? '');
          break;
        }
      }
      if (!ordinary) out.push(`breaks "${match[0]}" in <${parent.tagName.toLowerCase()} class="${parent.className}">`);
    }
  }
  // One plate per host: a second would sit still while the first follows the choice.
  for (const host of document.querySelectorAll('[data-cz-glide-host]')) {
    const plates = host.querySelectorAll(':scope > .cz-glide').length;
    if (plates > 1) out.push(`${plates} plates in <${host.tagName.toLowerCase()} class="${host.className}">`);
  }
  for (const table of document.querySelectorAll('table')) {
    const rows = [...table.tBodies].flatMap((body) => [...body.rows]);
    const columns = Math.max(0, ...rows.map((row) => row.cells.length));
    for (let i = 0; i < columns; i++) {
      if (rows.every((row) => !row.cells[i]?.textContent?.trim())) out.push(`a table column ${i + 1} is empty`);
    }
  }
  return out;
}
