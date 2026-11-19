import { expect, test } from '@playwright/test';
import { openDocs } from './page.ts';

test('copy: a click puts the value on the clipboard, shows the tick and says so, then settles', async ({ page }) => {
  await page.addInitScript(() => {
    const copied: string[] = [];
    Object.defineProperty(window, 'copied', { value: copied });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (text: string) => void copied.push(text) },
    });
  });
  await openDocs(page);
  const copy = page.locator('#copy .cz-copy').nth(1);
  await copy.click();
  await expect(copy).toHaveAttribute('data-copied', '');
  await expect(copy.locator('[aria-live]')).toHaveText('Copied');
  expect(await page.evaluate(() => (window as unknown as { copied: string[] }).copied)).toEqual([
    'https://example.com/mcp',
  ]);
  await expect(copy).not.toHaveAttribute('data-copied', { timeout: 3000 });
  await expect(copy.locator('[aria-live]')).toHaveText('');
});

test('copy: a line with a value in it is as tall as any other line', async ({ page }) => {
  await openDocs(page);
  const gaps = await page
    .locator('#copy p')
    .first()
    .evaluate((p) => {
      const range = document.createRange();
      range.selectNodeContents(p);
      const tops = [...new Set([...range.getClientRects()].map((rect) => Math.round(rect.bottom)))].sort(
        (a, b) => a - b,
      );
      return tops.slice(1).map((top, i) => top - (tops[i] ?? top));
    });
  const leading = await page
    .locator('#copy p')
    .first()
    .evaluate((p) => Number.parseFloat(getComputedStyle(p).lineHeight));
  expect(gaps.length).toBeGreaterThan(0);
  for (const gap of gaps) expect(gap).toBe(leading);
});
