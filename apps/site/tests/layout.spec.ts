import { expect, test } from '@playwright/test';
import { layoutFaults, browserPaths as paths, watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

// Layout faults no page may have, at a phone, a tablet and a laptop width: a word or a piece of code broken inside
// itself, a page that scrolls sideways, a table column with nothing in it, and two plates on one host. Read from the
// sitemap, so a new page is checked without being named here; the icon pages come as a sample (site-pages.ts). One
// test per page, loaded once and resized, so the suite grows with the pages and no single test does.
const widths = [390, 834, 1440] as const;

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
      found.push(...(await page.evaluate(layoutFaults)).map((fault) => `${width} px: ${fault}`));
    }
    expect([...new Set(found)]).toEqual([]);
  });
}
