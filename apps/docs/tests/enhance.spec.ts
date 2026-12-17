import { expect, type Page, test } from '@playwright/test';
import { openDocs } from './page.ts';

let errors: string[] = [];

test.beforeEach(async ({ page }) => {
  errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await openDocs(page);
});

test.afterEach(() => expect(errors).toEqual([]));

/** How many times the chip added later has said it was pressed. */
const presses = (page: Page): Promise<number> =>
  page.evaluate(() => (window as unknown as { late: { presses: number } }).late.presses);

test('enhance: a part added later works like one there at load, is undone when it leaves, and moves once', async ({
  page,
}) => {
  // A chip there at load toggles on a click.
  const first = page.locator('#chip .cz-chip').nth(1);
  await first.click();
  await expect(first).toHaveAttribute('aria-pressed', 'true');

  // The same markup arrives after load, as a fragment from a server would.
  await page.evaluate(() => {
    document
      .getElementById('chip')
      ?.insertAdjacentHTML(
        'beforeend',
        '<div class="doc-items" id="late-shelf"><button type="button" class="cz-chip" id="late-chip" aria-pressed="false">Later</button></div><div class="doc-items" id="late-dock"></div>',
      );
    const chip = document.getElementById('late-chip') as HTMLElement;
    const late = { chip, presses: 0 };
    chip.addEventListener('cz:press', () => {
      late.presses += 1;
    });
    Object.assign(window, { late });
  });
  const chip = page.locator('#late-chip');
  await chip.click();
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  expect(await presses(page)).toBe(1);

  // Taken out of the page, it is undone: a click on it does nothing.
  const left = await page.evaluate(async () => {
    const { chip } = (window as unknown as { late: { chip: HTMLElement } }).late;
    chip.remove();
    await new Promise((resolve) => setTimeout(resolve));
    chip.click();
    return chip.getAttribute('aria-pressed');
  });
  expect(left).toBe('true');
  expect(await presses(page)).toBe(1);

  // Put back later, it is wired again.
  await page.evaluate(() => {
    const { chip } = (window as unknown as { late: { chip: HTMLElement } }).late;
    document.getElementById('late-shelf')?.append(chip);
  });
  await chip.click();
  await expect(chip).toHaveAttribute('aria-pressed', 'false');
  expect(await presses(page)).toBe(2);

  // Moved within one task, it keeps its one wiring: one click toggles it once.
  await page.evaluate(() => {
    const { chip } = (window as unknown as { late: { chip: HTMLElement } }).late;
    chip.remove();
    document.getElementById('late-dock')?.append(chip);
  });
  await expect(page.locator('#late-dock > #late-chip')).toHaveCount(1);
  await chip.click();
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  expect(await presses(page)).toBe(3);
});

test('enhance: what a behaviour makes is its own, so the More menu of a toolbar added later answers once', async ({
  page,
}) => {
  await page.evaluate(() => {
    const buttons = ['Cut', 'Copy', 'Paste', 'Undo', 'Redo']
      .map((name) => `<button type="button" class="cz-button" data-variant="ghost">${name}</button>`)
      .join('');
    document
      .getElementById('tooltip')
      ?.insertAdjacentHTML(
        'beforeend',
        `<div class="cz-toolbar" id="late-toolbar" data-overflow style="width: 120px">${buttons}</div>`,
      );
  });
  const more = page.locator('#late-toolbar .cz-toolbar-more');
  await expect(more).toBeVisible();
  const id = (await more.getAttribute('popovertarget')) ?? '';
  const menu = page.locator(`[id="${id}"]`);
  // The toolbar wires its own menu and nothing wires it again, so one choice there is said once.
  await page.evaluate((id) => {
    const late = { choices: 0 };
    document.getElementById(id)?.addEventListener('cz:select', () => {
      late.choices += 1;
    });
    Object.assign(window, { late });
  }, id);
  await more.click();
  // Filling the menu with what did not fit keeps the plate that glides under the pointer.
  await expect(menu.locator(':scope > .cz-glide')).toHaveCount(1);
  await menu.getByRole('menuitem').first().click();
  await expect(menu).toBeHidden();
  expect(await page.evaluate(() => (window as unknown as { late: { choices: number } }).late.choices)).toBe(1);

  // Taken out of the page, the toolbar takes its menu with it.
  await page.evaluate(() => document.getElementById('late-toolbar')?.remove());
  await expect(menu).toHaveCount(0);
});
