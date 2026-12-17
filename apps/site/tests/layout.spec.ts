import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// Layout faults no page may have, at a phone, a tablet and a laptop width: a word or a piece of code broken inside
// itself, a page that scrolls sideways, a table column with nothing in it, and two plates on one host. Read from the
// sitemap, so a new page is checked without being named here. One test per page, loaded once and resized, so the
// suite grows with the pages and no single test does.
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https:\/\/crumza\.com([^<]*)<\/loc>/g)].map((match) => match[1] ?? '/');
const widths = [390, 834, 1440] as const;

/** The faults on the page as it lies now. Runs in the page. */
function faults(): string[] {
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

for (const path of paths) {
  test(`${path} lays out cleanly on a phone, a tablet and a laptop`, async ({ page }) => {
    const found: string[] = [];
    for (const [i, width] of widths.entries()) {
      await page.setViewportSize({ width, height: 900 });
      if (i === 0) await page.goto(path, { waitUntil: 'networkidle' });
      // Let the page settle at its new width before reading it.
      else
        await page.evaluate(
          () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
        );
      found.push(...(await page.evaluate(faults)).map((fault) => `${width} px: ${fault}`));
    }
    expect([...new Set(found)]).toEqual([]);
  });
}
