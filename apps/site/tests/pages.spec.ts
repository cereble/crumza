import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// Every page the sitemap lists, read from the build, so a new page is checked without being named here.
const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https:\/\/crumza\.com([^<]*)<\/loc>/g)].map((match) => match[1] ?? '/');

for (const path of paths) {
  test(`${path} loads clean, with its title, description, one h1 and working links`, async ({ page, request }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(String(error)));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(5);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://crumza.com${path}`);
    const heavy = await page.evaluate(() =>
      [...document.querySelectorAll('body *')]
        .filter((node) => Number(getComputedStyle(node).fontWeight) > 400)
        .map((node) => `${node.tagName}.${node.getAttribute('class') ?? ''}`),
    );
    expect(heavy, `${path} uses type above weight 400`).toEqual([]);
    const links = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')].map((link) => link.getAttribute('href') ?? ''),
    );
    for (const href of new Set(links.map((link) => link.split('#')[0] ?? ''))) {
      if (!href || href.endsWith('.txt')) continue;
      expect((await request.get(href)).status(), href).toBe(200);
    }
    expect(errors).toEqual([]);
  });
}

// Two sizes on a docs page, as the house rules ask of a page with no hero: the title at the display size and everything
// a person reads at the text size. Live previews show components as they are, and keycaps are the one small label.
test('docs pages read at one size, with the title as the only larger one', async ({ page }) => {
  // One visit per docs page, so this walks the whole set.
  test.setTimeout(240_000);
  for (const path of paths.filter((path) => path.startsWith('/docs/'))) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const off = await page.evaluate(() => {
      const found: string[] = [];
      for (const element of document.querySelectorAll<HTMLElement>('.docs *')) {
        if (element.closest('.docs-preview, .docs-brand-stage, .docs-inline-demo, svg, .cz-kbd')) continue;
        if (![...element.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim())) continue;
        const size = getComputedStyle(element).fontSize;
        const allowed = element.matches('h1') ? '40px' : '14px';
        if (size !== allowed) found.push(`${element.tagName.toLowerCase()}.${element.className}: ${size}`);
      }
      return [...new Set(found)];
    });
    expect(off, path).toEqual([]);
  }
});

test('every example draws a preview and its code', async ({ page }) => {
  test.setTimeout(240_000);
  for (const path of paths.filter((path) => path.startsWith('/docs/components/') && path !== '/docs/components/')) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const previews = page.locator('.docs-preview-inner');
    const count = await previews.count();
    expect(count, path).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      // A progress bar is a few pixels tall, so a preview counts as drawn when it has any height and real width.
      const box = await previews.nth(i).boundingBox();
      expect(box?.height ?? 0, `${path} example ${i + 1}`).toBeGreaterThan(1);
      expect(box?.width ?? 0, `${path} example ${i + 1}`).toBeGreaterThan(16);
    }
    await expect(page.locator('.docs-code-panel[data-framework="react"] code').first()).toContainText(
      'export function',
    );
  }
});
