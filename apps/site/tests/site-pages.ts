import { readFileSync } from 'node:fs';
import { expect, type Locator, type Page } from '@playwright/test';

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

// What each watched page may log on purpose, added to by every later call for the same page.
const allowed = new WeakMap<Page, RegExp[]>();

/**
 * Fails the running test when a page logs an error, throws, or the kit warns: its warnings start "Crumza:", as when a
 * part lacks the words it needs. The failure is soft, so the test goes on and shows what else is wrong. A test that
 * provokes one on purpose says which with `allow`, before the page loads; watching a page again only adds to that.
 */
export function watchConsole(page: Page, { allow }: { readonly allow?: RegExp } = {}): void {
  const known = allowed.get(page);
  if (known) {
    if (allow) known.push(allow);
    return;
  }
  const patterns = allow ? [allow] : [];
  allowed.set(page, patterns);
  const meant = (text: string): boolean => patterns.some((pattern) => pattern.test(text));
  page.on('console', (message) => {
    const text = message.text();
    if (meant(text)) return;
    if (message.type() === 'error') expect.soft([text], `${page.url()} logged an error`).toEqual([]);
    if (message.type() === 'warning') expect.soft(text, `the kit warned on ${page.url()}`).not.toMatch(/^Crumza:/);
  });
  page.on('pageerror', (error) => {
    if (!meant(error.message)) expect.soft([error.message], `${page.url()} threw`).toEqual([]);
  });
}

/**
 * Waits until every animation on an element and inside it has ended, and a frame more, by which what a part does once
 * its motion ends has run. An animation that starts as another ends is waited for too.
 */
export async function motionEnds(target: Locator): Promise<void> {
  await target.evaluate(async (element) => {
    const frame = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));
    await frame();
    // Bounded, so a part that never stops shows as a failed check after it rather than a test that hangs.
    for (let round = 0; round < 20; round++) {
      const moving = element
        .getAnimations({ subtree: true })
        .filter(
          (animation) =>
            animation.playState === 'running' && animation.effect?.getComputedTiming().endTime !== Infinity,
        );
      if (moving.length === 0) return;
      await Promise.allSettled(moving.map((animation) => animation.finished));
      await frame();
    }
  });
}
