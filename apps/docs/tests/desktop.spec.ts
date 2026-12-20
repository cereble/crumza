import { expect, type Page, test } from '@playwright/test';
import { holdsStill, motionEnds, openPlayground } from './page.ts';

// The desktop playgrounds that the docs build writes into dist: whole app windows made of the desktop parts.

/** Opens a playground with nothing remembered from before. */
async function open(page: Page, name: string): Promise<void> {
  await page.addInitScript(() => localStorage.clear());
  await openPlayground(page, name);
}

const openMenus = (page: Page): Promise<string[]> =>
  page.evaluate(() =>
    [...document.querySelectorAll('.cz-menu:popover-open')].map(
      (menu) => menu.id || menu.getAttribute('aria-label') || '',
    ),
  );

test('the menu bar moves its one menu along, submenus open on hover, and Escape closes one level', async ({ page }) => {
  await open(page, 'desktop');
  await page.click('[popovertarget="editor-mb-file"]');
  await expect.poll(() => openMenus(page)).toEqual(['editor-mb-file']);
  const view = page.locator('[popovertarget="editor-mb-view"]');
  await view.hover();
  await expect.poll(() => openMenus(page)).toEqual(['editor-mb-view']);
  await page.locator('#editor-mb-view .cz-menu-sub > .cz-menu-item').hover();
  await expect.poll(() => openMenus(page)).toEqual(['editor-mb-view', 'Zoom']);
  // Escape goes where focus is, which a menu takes as it finishes opening.
  await motionEnds(page.locator('#editor-mb-view'));
  await page.keyboard.press('Escape');
  await expect.poll(() => openMenus(page)).toEqual(['editor-mb-view']);
  await page.keyboard.press('Escape');
  await expect.poll(() => openMenus(page)).toEqual([]);
});

test('a check row ticks and a radio row picks one of its group', async ({ page }) => {
  await open(page, 'desktop');
  const menu = page.locator('#editor-mb-view');
  await page.click('[popovertarget="editor-mb-view"]');
  await expect(menu).toBeVisible();
  const wrap = page.locator('#editor-mb-view [data-value="wrap"]');
  await wrap.click();
  await expect(wrap).toHaveAttribute('aria-checked', 'true');
  await page.click('[popovertarget="editor-mb-view"]');
  await expect(menu).toBeVisible();
  await page.locator('#editor-mb-view [data-value="dark"]').click();
  await expect(page.locator('#editor-mb-view [role="menuitemradio"][aria-checked="true"]')).toHaveText(['Dark']);
});

test('the context menu opens where the pointer is, and Escape in its submenu closes only the submenu', async ({
  page,
}) => {
  await open(page, 'desktop');
  const row = page.locator('[data-file="layout"] > .cz-tree-row');
  const box = await row.boundingBox();
  if (!box) throw new Error('no row');
  await page.mouse.click(box.x + 40, box.y + 10, { button: 'right' });
  const menu = page.locator('#editor-ctx-tree');
  const off = async (): Promise<number> => Math.abs(((await menu.boundingBox())?.x ?? 0) - (box.x + 40));
  await expect.poll(off).toBeLessThan(2);
  await page.locator('#editor-ctx-tree .cz-menu-sub > .cz-menu-item').hover();
  await expect.poll(async () => (await openMenus(page)).length).toBe(2);
  // Escape goes where focus is, which a menu takes as it finishes opening.
  await motionEnds(menu);
  await page.keyboard.press('Escape');
  await expect.poll(() => openMenus(page)).toEqual(['editor-ctx-tree']);
});

test('a file dragged onto a folder moves into it', async ({ page }) => {
  await open(page, 'desktop');
  await page.locator('.cz-tree-item:has(> .cz-tree-row .cz-tree-label:text-is("components")) > .cz-tree-row').click();
  const invoices = page.locator('[data-file="invoices"] > .cz-tree-row');
  const lib = page.locator('.cz-tree-item:has(> .cz-tree-row .cz-tree-label:text-is("lib")) > .cz-tree-row');
  // The folder opens with its rows sliding in; the drag starts from where they come to rest.
  await motionEnds(page.locator('#editor-files'));
  await holdsStill(invoices);
  await holdsStill(lib);
  const from = await invoices.boundingBox();
  const to = await lib.boundingBox();
  if (!from || !to) throw new Error('no rows');
  await page.mouse.move(from.x + 40, from.y + 12);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(from.x + 40, from.y + 12 + ((to.y - from.y) * i) / 10);
  await page.mouse.up();
  const parent = () =>
    page.evaluate(
      () =>
        document
          .querySelector('[data-file="invoices"]')
          ?.parentElement?.closest('[role="treeitem"]')
          ?.textContent?.trim()
          .split(/\s/)[0],
    );
  await expect.poll(parent).toBe('lib');
});

test('a tab dragged past its neighbours lands among them, and closing folds one away', async ({ page }) => {
  await open(page, 'desktop');
  const api = await page.locator('.cz-doctab[data-file="api"]').boundingBox();
  const first = await page.locator('.cz-doctab[data-file="page"]').boundingBox();
  if (!api || !first) throw new Error('no tabs');
  await page.mouse.move(api.x + 20, api.y + 12);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(api.x + 20 - ((api.x - first.x + 10) * i) / 12, api.y + 12);
  await page.mouse.up();
  const order = () =>
    page.locator('.cz-doctab').evaluateAll((tabs) => tabs.map((tab) => (tab as HTMLElement).dataset.file));
  await expect.poll(order).toEqual(['api', 'page', 'invoices', 'globals']);
  await page.locator('.cz-doctab[data-file="globals"] .cz-doctab-close').click();
  await expect(page.locator('.cz-doctab')).toHaveCount(3);
});

test('a pane dragged past half its minimum snaps shut, and its toggle opens it again', async ({ page }) => {
  await open(page, 'desktop');
  const handle = await page.locator('#editor-pane-side + .cz-split-handle').boundingBox();
  if (!handle) throw new Error('no handle');
  await page.mouse.move(handle.x + 1, 400);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(handle.x + 1 - i * 22, 400);
  await page.mouse.up();
  const pane = page.locator('#editor-pane-side');
  await expect(pane).toHaveAttribute('data-collapsed', '');
  await page.click('[data-cz-pane-toggle="editor-pane-side"]');
  await expect(pane).not.toHaveAttribute('data-collapsed', '');
  await expect.poll(() => pane.evaluate((element) => element.getBoundingClientRect().width)).toBeGreaterThan(200);
});

test('a toolbar with room shows no More button', async ({ page }) => {
  await open(page, 'sheets');
  await expect(page.locator('.sx-tools .cz-toolbar-more')).toBeHidden();
});

test('a typed amount changes every total that sums it, and a range is summed in the status bar', async ({ page }) => {
  await open(page, 'sheets');
  const total = page.locator('.cz-spreadsheet tbody tr:nth-child(12) td:nth-child(6)');
  await expect(total).toHaveText('$29,005.00');
  await page.locator('.cz-spreadsheet tbody tr:nth-child(3) td:nth-child(6)').click();
  await page.keyboard.type('2000');
  await page.keyboard.press('Enter');
  await expect(total).toHaveText('$30,145.00');
  await page.locator('.cz-spreadsheet tbody tr:nth-child(2) td:nth-child(6)').click();
  await page.locator('.cz-spreadsheet tbody tr:nth-child(4) td:nth-child(6)').click({ modifiers: ['Shift'] });
  await expect(page.locator('#sheets-sum')).toHaveText('Sum $8,510.00');
});

test('a scrub field takes a typed sum, and dragging its label changes the number', async ({ page }) => {
  // Synthetic mouse input cannot move a locked pointer, so this checks the drag without the lock real use gets.
  await page.addInitScript(() => {
    Object.defineProperty(Element.prototype, 'requestPointerLock', { value: undefined, configurable: true });
  });
  await open(page, 'design');
  const width = page.locator('#design-w');
  await width.fill('240/2');
  await width.press('Enter');
  await expect(width).toHaveValue('120');
  const handle = await page.locator('label:has(#design-x) .cz-scrub-handle').boundingBox();
  if (!handle) throw new Error('no handle');
  const before = Number(await page.locator('#design-x').inputValue());
  await page.mouse.move(handle.x + 10, handle.y + 10);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(handle.x + 10 + i * 4, handle.y + 10);
  await page.mouse.up();
  expect(Number(await page.locator('#design-x').inputValue())).toBeGreaterThan(before);
});

test('a swatch in the colour picker becomes the field’s colour', async ({ page }) => {
  await open(page, 'design');
  await page.click('.cz-color-field');
  await page.click('.cz-color-chip[data-value="#2563eb"]');
  await expect(page.locator('.cz-color-field .cz-color-text')).toHaveText('2563EB');
});

test('the find bar counts the matches and steps through them', async ({ page }) => {
  await open(page, 'docs-app');
  await page.click('[data-open-find] >> nth=0');
  await page.keyboard.type('invoice');
  await expect(page.locator('[data-find-count]')).toHaveText('1 of 7');
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-find-count]')).toHaveText('2 of 7');
});

test('a slide dragged down the rail lands below the ones it passed', async ({ page }) => {
  await open(page, 'slides');
  const first = await page.locator('.sl-thumb').nth(0).boundingBox();
  const third = await page.locator('.sl-thumb').nth(2).boundingBox();
  if (!first || !third) throw new Error('no slides');
  await page.mouse.move(first.x + 60, first.y + 40);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(first.x + 60, first.y + 40 + ((third.y - first.y + 30) * i) / 12);
  await page.mouse.up();
  const titles = async (): Promise<string[]> =>
    (await page.locator('.sl-thumb .sl-title').allTextContents()).slice(0, 3);
  await expect.poll(titles).toEqual(['Revenue up 32%', 'What shipped', 'Q1 review']);
});

test('no part scrolls anything but its own container', async ({ page }) => {
  // A tab, a tree row or a cell revealed with scrollIntoView would scroll every ancestor; inside a pinned stage
  // that shifted a whole board out of place. Parts reveal inside their own scroller only.
  await page.setViewportSize({ width: 1200, height: 560 });
  await open(page, 'sheets');
  await page.locator('.cz-spreadsheet tbody tr:nth-child(2) td:nth-child(2)').click();
  for (let i = 0; i < 30; i++) await page.keyboard.press('ArrowDown');
  const outside = await page.evaluate(() => ({
    page: document.scrollingElement?.scrollTop ?? 0,
    app: document.querySelector('.app')?.scrollTop ?? 0,
    body: document.body.scrollTop,
  }));
  expect(outside).toEqual({ page: 0, app: 0, body: 0 });
  expect(await page.locator('.cz-spreadsheet').evaluate((grid) => grid.scrollTop)).toBeGreaterThan(0);
});
