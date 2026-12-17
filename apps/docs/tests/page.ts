import type { Page } from '@playwright/test';

export const DOCS = new URL('../index.html', import.meta.url).href;

/** Opens the docs in a given mode and corner style, with the page settled. */
export async function openDocs(page: Page, mode: 'light' | 'dark' = 'light', corners = 'squircle'): Promise<void> {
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
  // The pointer starts at the top left, on the docs' own side nav, where Linux Chromium peeks it open after a scroll.
  // Resting it in the top bar beside the page title, clear of even a peeking side nav (200 px) and of anything that
  // reacts to a pointer, gives every platform the same start. Phones show no side nav, so the pointer stays put.
  const title = await page.locator('#doc-title').boundingBox();
  if (title) await page.mouse.move(Math.max(240, title.x + title.width / 2), title.y + title.height / 2);
  await page.waitForTimeout(300);
}

export const pause = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
