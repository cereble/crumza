import { expect, type Locator, type Page } from '@playwright/test';

// What the browser suites of the docs, React and site apps share: a page that fails its test when it logs an error,
// waits that count the page's own frames rather than time, and what a screen reader was last told.

/**
 * How long a wait may last, in milliseconds, before the page counts as stuck. A wait ends as soon as what it waits for
 * has come, so only a stuck page takes this long. A busy machine draws few frames a second, and a spring in script
 * takes as many of them as on any other.
 */
export const PATIENCE = 20_000;

// What each watched page may log on purpose, added to by every later call for the same page.
const allowed = new WeakMap<Page, RegExp[]>();

/**
 * Fails the running test when the page logs an error, throws, or the kit warns: its warnings start "Crumza:", as when
 * a part lacks the words it needs. The failure is soft, so the test goes on and shows what else is wrong. A test that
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
 * Waits for the page's next frame: what a press or a change set off for that frame has run by then. It counts the
 * page's own frames, not time, so a slow machine only takes longer.
 */
export const nextFrame = (page: Page): Promise<void> =>
  page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));

/**
 * Waits until every animation on an element and inside it has ended, and a frame more, by which what a part does once
 * its motion ends, such as closing a dialog, has run. An animation that starts as another ends is waited for too.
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

/**
 * Waits until nothing on the page moves: its fonts are in, every animation that ends has ended, and every gliding
 * plate, which a spring in script moves with no animation to wait on, holds still from one frame to the next.
 */
export async function settle(page: Page): Promise<void> {
  const still = await page.evaluate(async (patience) => {
    await document.fonts.ready;
    const plates = (): string =>
      [...document.querySelectorAll('.cz-glide')]
        .map((plate) => {
          const box = plate.getBoundingClientRect();
          return `${box.x},${box.y},${box.width},${box.height}`;
        })
        .join(' ');
    // A spinner loops for ever and a paused animation waits to be played: neither is motion that ends.
    const ending = (): Animation[] =>
      document
        .getAnimations()
        .filter(
          (animation) =>
            animation.playState === 'running' && animation.effect?.getComputedTiming().endTime !== Infinity,
        );
    let last = '';
    const until = performance.now() + patience;
    while (performance.now() < until) {
      await Promise.allSettled(ending().map((animation) => animation.finished));
      // A frame apart, so work the page put off to the next frame has started, and a plate in flight shows it moved.
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const now = plates();
      if (now === last && ending().length === 0) return true;
      last = now;
    }
    return false;
  }, PATIENCE);
  expect(still, 'the page stops moving').toBe(true);
}

/** The page's one polite live region, whose text is what the kit last said to a screen reader. */
export const said = (page: Page): Locator => page.locator('.cz-sr[aria-live="polite"][aria-atomic="true"]');
