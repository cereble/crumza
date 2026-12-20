import { expect, type Page, test } from '@playwright/test';

// The find bar on the document playground: a count assistive technology hears in the page's words, a field that says
// when nothing matches, and a searched page that never moves and is left as it was.

const DOCS_APP = new URL('../dist/docs-app.html', import.meta.url).href;

let errors: string[] = [];

async function open(page: Page): Promise<void> {
  errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => localStorage.clear());
  await page.goto(DOCS_APP, { waitUntil: 'networkidle' });
}

test.afterEach(() => {
  expect(errors).toEqual([]);
});

const find = async (page: Page, query: string): Promise<void> => {
  await page.locator('#docs .cz-findbar-input[data-find]').fill(query);
  await page.waitForTimeout(300);
};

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
  await find(page, 'invoice');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(400);
  expect(await boxes()).toBe(before);
  // Out of the page, the bar's behaviour is undone: the searched element has no style of its own again, and no plate.
  const host = await page.evaluate(async () => {
    const bar = document.querySelector('#docs .cz-findbar') as HTMLElement;
    bar.remove();
    await new Promise((resolve) => setTimeout(resolve, 60));
    const element = document.getElementById('docs-page') as HTMLElement;
    return { style: element.getAttribute('style'), plates: element.querySelectorAll('.cz-find-plate').length };
  });
  expect(host).toEqual({ style: null, plates: 0 });
});
