import { expect, type Page, test } from '@playwright/test';
import { holdsStill, motionEnds, openPlayground } from './page.ts';

// The find bar on the document playground: a count assistive technology hears in the page's words, a field that says
// when nothing matches, and a searched page that never moves and is left as it was.

async function open(page: Page): Promise<void> {
  await page.addInitScript(() => localStorage.clear());
  await openPlayground(page, 'docs-app');
}

/** Types a query; the bar searches a moment later, so each call is followed by a check that waits for its answer. */
const find = (page: Page, query: string): Promise<void> =>
  page.locator('#docs .cz-findbar-input[data-find]').fill(query);

test('the count is a status region in the page’s words, and a query that finds nothing marks the field', async ({
  page,
}) => {
  await open(page);
  await page.click('[data-open-find] >> nth=0');
  const count = page.locator('#docs [data-find-count]');
  const field = page.locator('#docs .cz-findbar-input[data-find]');
  await expect(count).toHaveAttribute('role', 'status');
  await find(page, 'invoice');
  await expect(count).toHaveText('1 of 7');
  await expect(field).not.toHaveAttribute('aria-invalid');
  await find(page, 'zebra crossing');
  await expect(count).toHaveText('No results');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await find(page, '');
  await expect(field).not.toHaveAttribute('aria-invalid');
  // A rolling count is busy until its words land, so they are read once.
  await find(page, 'invoice');
  await expect(count).toHaveText('1 of 7');
  await expect(count).not.toHaveAttribute('aria-busy');
});

test('searching moves nothing on the page, and undoing the bar leaves the page as it was', async ({ page }) => {
  await open(page);
  // Prose styles often take the space under the last paragraph; a plate added as a child at the first search would
  // take that place and move the page.
  await page.addStyleTag({ content: '.dx-page > :last-child { margin-block-end: 64px; }' });
  const boxes = (): Promise<string> =>
    page.evaluate(() => {
      const host = document.getElementById('docs-page') as HTMLElement;
      const parts = [host, ...host.children].filter((part) => !part.classList.contains('cz-find-plate'));
      return JSON.stringify(parts.map((part) => part.getBoundingClientRect()).map(({ y, height }) => [y, height]));
    });
  const before = await boxes();
  await page.click('[data-open-find] >> nth=0');
  const count = page.locator('#docs [data-find-count]');
  await find(page, 'invoice');
  await expect(count).toHaveText('1 of 7');
  await page.keyboard.press('Enter');
  await expect(count).toHaveText('2 of 7');
  // Read once the plate has glided to the next match and nothing on the page moves.
  await motionEnds(page.locator('#docs-page'));
  await holdsStill(page.locator('#docs-page .cz-find-plate'));
  expect(await boxes()).toBe(before);
  // Out of the page, the bar's behaviour is undone: the searched element has no style of its own again, and no plate.
  const host = await page.evaluate(async () => {
    const bar = document.querySelector('#docs .cz-findbar') as HTMLElement;
    bar.remove();
    // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const element = document.getElementById('docs-page') as HTMLElement;
    return { style: element.getAttribute('style'), plates: element.querySelectorAll('.cz-find-plate').length };
  });
  expect(host).toEqual({ style: null, plates: 0 });
});
