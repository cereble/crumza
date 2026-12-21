import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { COMPONENTS } from '../src/docs/components/index.ts';
import { ICONS } from '../src/docs/icons/index.ts';
import { allPaths, iconPaths, browserPaths as paths, watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

const dist = new URL('../dist/', import.meta.url);

// The page tests are written from the sitemap, so a sitemap the lists cannot read would leave nothing to test and
// pass. The lists must hold every icon page, every component page, and the sampled pages the browser loads.
test('the page lists hold every page the sitemap should list', () => {
  expect(iconPaths).toHaveLength(ICONS.length);
  expect(allPaths.filter((path) => /^\/docs\/components\/[^/]+\/$/.test(path))).toHaveLength(COMPONENTS.length);
  expect(paths.length).toBeGreaterThan(COMPONENTS.length + ICONS.length / 8);
});

/** The file an address on the site leads to, as Cloudflare finds it: a folder's index.html, or the page's .html. */
const fileAt = (href: string): string =>
  href.endsWith('/') ? `.${href}index.html` : existsSync(new URL(`.${href}`, dist)) ? `.${href}` : `.${href}.html`;

// Every icon page, read from the build without a browser: the browser below loads only a sample of them.
test('every icon page has its title, description, canonical address, one h1 and links that lead somewhere', () => {
  const faults: string[] = [];
  for (const path of iconPaths) {
    const html = readFileSync(new URL(`.${path}index.html`, dist), 'utf8');
    if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) faults.push(`${path}: not one h1`);
    if ((/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '').length <= 5) faults.push(`${path}: no title`);
    if (!/<meta name="description" content="[^"]{40,}"/.test(html)) faults.push(`${path}: no description`);
    if (!html.includes(`<link rel="canonical" href="https://crumza.com${path}"`)) faults.push(`${path}: no canonical`);
    for (const [, href = ''] of html.matchAll(/href="(\/[^"#?]*)/g)) {
      if (!existsSync(new URL(fileAt(href), dist))) faults.push(`${path}: ${href} leads nowhere`);
    }
  }
  expect(faults).toEqual([]);
});

// Each link is asked for once in a run, however many pages carry it, so the suite grows with the pages, not with
// pages times links.
const answered = new Set<string>();

for (const path of paths) {
  test(`${path} loads clean, with its title, description, one h1 and working links`, async ({ page, request }) => {
    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(5);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://crumza.com${path}`);
    const heavy = await page.evaluate(() =>
      [...document.querySelectorAll('body *')]
        .filter((node) => getComputedStyle(node).fontWeight !== '400')
        .map((node) => `${node.tagName}.${node.getAttribute('class') ?? ''}`),
    );
    expect(heavy, `${path} uses a weight other than 400`).toEqual([]);
    const links = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')].map((link) => link.getAttribute('href') ?? ''),
    );
    // Every page carries the site's bar and footer, so a page with no links read is a page the check missed.
    expect(links.length, `${path} links`).toBeGreaterThan(5);
    for (const href of new Set(links.map((link) => link.split('#')[0] ?? ''))) {
      if (!href || href.endsWith('.txt') || answered.has(href)) continue;
      expect((await request.get(href)).status(), href).toBe(200);
      answered.add(href);
    }
    // Two sizes on a docs page, as the house rules ask of a page with no hero: the title at the display size and
    // everything a person reads at the text size. Live previews show components as they are, and keycaps are the one
    // small label.
    if (path.startsWith('/docs/')) {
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
      expect(off, `${path} reads at one size`).toEqual([]);
    }
    // Every component example draws its preview and carries its React code.
    if (path.startsWith('/docs/components/') && path !== '/docs/components/') {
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
}

// Three sizes at most on the other pages, each a token: one display size for the headline and every section title, the
// text size for everything a person reads, and the small size for labels (the tab bar, segments, the app picker, the
// search's group names). Hidden menus and dialogs count too. The home page's live examples, its chapters' live
// component stages and the showcase's app windows show the kit as it is, as previews do on docs pages, and are left
// out; so are drawings and keycaps.
test('marketing pages use one display size, the text size and the small size for labels', async ({ page }) => {
  test.setTimeout(120_000);
  for (const width of [1360, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/about/', '/compare/shadcn-ui/', '/showcase/', '/showcase/desktop/', '/icons/']) {
      await page.goto(path, { waitUntil: 'networkidle' });
      const { display, off } = await page.evaluate(() => {
        const token = (name: string): string => {
          const probe = document.body.appendChild(document.createElement('span'));
          probe.style.fontSize = `var(${name})`;
          const size = getComputedStyle(probe).fontSize;
          probe.remove();
          return size;
        };
        const text = token('--cz-text');
        const small = token('--cz-small');
        const heading = document.querySelector('h1');
        const display = heading ? getComputedStyle(heading).fontSize : '';
        const tokens = [token('--site-headline'), token('--site-display')];
        const fields =
          'input:not([type=range], [type=checkbox], [type=radio], [type=color], [type=hidden]), select, textarea';
        const found: string[] = tokens.includes(display) ? [] : [`h1: ${display}, not a display token`];
        for (const element of document.querySelectorAll<HTMLElement>('body *')) {
          if (element.closest('svg, canvas, .demo-surface, .show-window, .chapter-stage, .cz-kbd')) continue;
          const reads = [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent?.trim());
          if (!reads && !element.matches(fields)) continue;
          const size = getComputedStyle(element).fontSize;
          const label = element.closest('.cz-tabbar, .cz-segmented, .workspace-picker, .cz-command-heading');
          if (size === display || size === text || (size === small && label)) continue;
          // A field may read at 16 px, the size under which Safari on iPhone zooms the page in on focus.
          if (size === '16px' && element.closest(fields)) continue;
          found.push(`${element.tagName.toLowerCase()}.${element.className}: ${size}`);
        }
        return { display, off: [...new Set(found)] };
      });
      expect(display, `${path} at ${width}px has a headline`).not.toBe('');
      expect(off, `${path} at ${width}px`).toEqual([]);
    }
  }
});

// Without script nothing can switch an example's code or open the menu sheet, so neither may hide what it holds.
test.describe('without script', () => {
  test.use({ javaScriptEnabled: false });

  test('an example shows its HTML and its React code, and a phone reaches the side navigation', async ({ page }) => {
    await page.goto('/docs/components/button/');
    const lead = page.locator('.docs-lead');
    await expect(lead.locator('.docs-code-panel[data-framework="html"] pre')).toBeVisible();
    await expect(lead.locator('.docs-code-panel[data-framework="react"] pre')).toBeVisible();
    const name = (framework: string) =>
      lead
        .locator(`.docs-code-panel[data-framework="${framework}"]`)
        .evaluate((panel) => getComputedStyle(panel, '::before').content);
    expect([await name('html'), await name('react')]).toEqual(['"HTML"', '"React"']);
    await page.setViewportSize({ width: 390, height: 900 });
    await expect(page.locator('.docs-side .docs-nav-link[aria-current="page"]')).toBeVisible();
  });
});
