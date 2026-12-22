import { expect, type Locator, type Page } from '@playwright/test';
import { PATIENCE, settle, watchConsole } from '../../../packages/ui/tests/browser.ts';

export {
  keysKeepTheirOption,
  motionEnds,
  nextFrame,
  PATIENCE,
  restingMove,
  said,
  settle,
  watchConsole,
  watchPointer,
} from '../../../packages/ui/tests/browser.ts';

export const DOCS = new URL('../index.html', import.meta.url).href;

/** A desktop playground that the docs build writes into dist: a whole app window made of the desktop parts. */
export const playground = (name: string): string => new URL(`../dist/${name}.html`, import.meta.url).href;

/**
 * Waits until an element holds still: two reads of where it is, a frame apart, agree. This is for motion a spring in
 * script drives, which has no animation to wait on.
 */
export async function holdsStill(target: Locator): Promise<void> {
  const still = await target.evaluate(async (element, patience) => {
    const where = (): string => {
      const box = element.getBoundingClientRect();
      return `${box.x},${box.y},${box.width},${box.height}`;
    };
    let last = where();
    const until = performance.now() + patience;
    while (performance.now() < until) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const now = where();
      if (now === last) return true;
      last = now;
    }
    return false;
  }, PATIENCE);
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
