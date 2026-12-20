import { expect, type Locator, type Page } from '@playwright/test';

export const DOCS = new URL('../index.html', import.meta.url).href;

/** A desktop playground that the docs build writes into dist: a whole app window made of the desktop parts. */
export const playground = (name: string): string => new URL(`../dist/${name}.html`, import.meta.url).href;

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
    if (message.type() === 'error') expect.soft([text], 'the page logged an error').toEqual([]);
    if (message.type() === 'warning') expect.soft(text, 'the kit warned').not.toMatch(/^Crumza:/);
  });
  page.on('pageerror', (error) => {
    if (!meant(error.message)) expect.soft([error.message], 'the page threw').toEqual([]);
  });
}

/**
 * Waits until nothing on the page moves: its fonts are in, every animation that ends has ended, and every gliding
 * plate, which a spring in script moves with no animation to wait on, holds still from one frame to the next.
 */
export async function settle(page: Page): Promise<void> {
  const still = await page.evaluate(async () => {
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
    const until = performance.now() + 5000;
    while (performance.now() < until) {
      await Promise.allSettled(ending().map((animation) => animation.finished));
      // A frame apart, so work the page put off to the next frame has started, and a plate in flight shows it moved.
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const now = plates();
      if (now === last && ending().length === 0) return true;
      last = now;
    }
    return false;
  });
  expect(still, 'the page stops moving').toBe(true);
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
 * Waits until an element holds still: two reads of where it is, a frame apart, agree. This is for motion a spring in
 * script drives, which has no animation to wait on.
 */
export async function holdsStill(target: Locator): Promise<void> {
  const still = await target.evaluate(async (element) => {
    const where = (): string => {
      const box = element.getBoundingClientRect();
      return `${box.x},${box.y},${box.width},${box.height}`;
    };
    let last = where();
    const until = performance.now() + 5000;
    while (performance.now() < until) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const now = where();
      if (now === last) return true;
      last = now;
    }
    return false;
  });
  expect(still, 'the element stops moving').toBe(true);
}

/** Puts markup at the end of the page, wired: enhance() hears it arrive and wires it at once. */
export async function addMarkup(page: Page, html: string): Promise<void> {
  await page.evaluate(async (markup) => {
    document.body.insertAdjacentHTML('beforeend', markup);
    // A frame on, what a part put off to the next frame as it was wired, such as measuring its plate, has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }, html);
}

/** Opens the docs in a given mode and corner style, with the page settled. */
export async function openDocs(page: Page, mode: 'light' | 'dark' = 'light', corners = 'squircle'): Promise<void> {
  watchConsole(page);
  // The page's own defaults, light in a light browser and squircle corners, need nothing stored. Storage written as a
  // page starts can make Linux Chromium lose what the page writes later, such as a side nav's remembered state.
  if (mode !== 'light' || corners !== 'squircle') {
    await page.addInitScript(
      (theme) => {
        localStorage.setItem('cz-mode', theme.mode);
        localStorage.setItem('cz-corners', theme.corners);
      },
      { mode, corners },
    );
  }
  await page.goto(DOCS, { waitUntil: 'networkidle' });
  // The side nav is wired once the page's app carries its state, and has landed once it no longer lands at once.
  await page.locator('.doc-app[data-cz-sidenav]:not([data-cz-instant])').waitFor({ state: 'attached' });
  await page.evaluate(() => document.fonts.ready);
  // The pointer starts at the top left, on the docs' own side nav, where Linux Chromium peeks it open after a scroll.
  // Resting it in the top bar beside the page title, clear of even a peeking side nav (200 px) and of anything that
  // reacts to a pointer, gives every platform the same start. Phones show no side nav, so the pointer stays put.
  const title = await page.locator('#doc-title').boundingBox();
  if (title) await page.mouse.move(Math.max(240, title.x + title.width / 2), title.y + title.height / 2);
  await settle(page);
}

/** Opens a desktop playground with the page settled. */
export async function openPlayground(page: Page, name: string): Promise<void> {
  watchConsole(page);
  await page.goto(playground(name), { waitUntil: 'networkidle' });
  await settle(page);
}
