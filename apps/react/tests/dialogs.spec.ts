import { expect, test } from '@playwright/test';
import { motionEnds, openPage } from './page.ts';

// Where things land is waited for, so a slow machine only takes longer.
const settles = { timeout: 3000 } as const;

test('dialog: a click opens it, named and described; Escape and a submit button close it, and the parent hears', async ({
  page,
}) => {
  await openPage(page);
  const dialog = page.locator('#dialog-delete');
  await page.locator('#dialog-open').click();
  await expect(page.getByRole('dialog', { name: 'Delete this project?' })).toBeVisible();
  await expect(dialog).toHaveAccessibleDescription("Its 24 files and all comments go too. You can't undo this.");
  await expect(page.locator('#dialog-value')).toHaveText('open');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('#dialog-value')).toHaveText('closed');
  await expect(page.locator('#dialog-answer')).toHaveText('cancel');

  await page.locator('#dialog-open').click();
  await dialog.getByRole('button', { name: 'Delete project' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator('#dialog-value')).toHaveText('closed');
  await expect(page.locator('#dialog-answer')).toHaveText('delete');
});

test('dialog: a click on the backdrop closes it, a drag from inside does not; one not dismissable stays', async ({
  page,
}) => {
  await openPage(page);
  const dialog = page.locator('#dialog-delete');
  await page.locator('#dialog-open').click();
  // Selecting text and letting go over the backdrop is not a click on it.
  await dialog.getByRole('heading').hover();
  await page.mouse.down();
  await page.mouse.move(8, 8, { steps: 4 });
  await page.mouse.up();
  await expect(page.locator('#dialog-value')).toHaveText('open');
  await page.mouse.click(8, 8);
  await expect(dialog).toBeHidden();
  await expect(page.locator('#dialog-answer')).toHaveText('cancel');

  const terms = page.locator('#dialog-terms');
  await page.locator('#dialog-terms-open').click();
  await expect(terms).toBeVisible();
  await page.keyboard.press('Escape');
  await page.mouse.click(8, 8);
  // A dialog that closed would shrink away first; once its motion has ended, this one is still open.
  await motionEnds(terms);
  await expect(terms).toBeVisible();
  await terms.getByRole('button', { name: 'Accept' }).click();
  await expect(terms).toBeHidden();
});

test('sheet: slides in; a short drag springs back, a long one throws it away and tells the parent', async ({
  page,
}) => {
  // The speed a drag lets go at is read from the page's clock, which the test moves.
  await page.clock.install();
  await openPage(page);
  const sheet = page.locator('#sheet-bottom');
  const drag = () =>
    sheet.evaluate((element) => Number.parseFloat((element as HTMLElement).style.getPropertyValue('--cz-drag') || '0'));
  await page.locator('#sheet-open').click();
  await expect(sheet).toBeVisible();
  await expect(page.locator('#sheet-value')).toHaveText('open');
  await expect.poll(drag, settles).toBeLessThan(1);
  const grabber = await sheet.locator('.cz-sheet-grabber').boundingBox();
  if (!grabber) throw new Error('no grabber');
  const x = grabber.x + grabber.width / 2;
  const y = grabber.y + grabber.height / 2;

  // A short drag that slows down before letting go: it follows, then goes back to rest. The sheet reads the hand's
  // speed from the page's clock, which stops here and moves only as the test moves it: a quick 40 px, a tenth of a
  // second at rest, and a last pixel.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let step = 1; step <= 4; step++) {
    await page.clock.runFor(8);
    await page.mouse.move(x, y + step * 10);
  }
  expect(await drag()).toBeGreaterThan(20);
  await page.clock.runFor(100);
  await page.mouse.move(x, y + 41);
  await page.mouse.up();
  await page.clock.resume();
  await expect.poll(drag, settles).toBeLessThan(1);
  await expect(page.locator('#sheet-value')).toHaveText('open');

  // A long one throws it away.
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let step = 40; step <= 240; step += 40) await page.mouse.move(x, y + step, { steps: 2 });
  expect(await drag()).toBeGreaterThan(150);
  await page.mouse.up();
  await expect(sheet).toBeHidden();
  await expect(page.locator('#sheet-value')).toHaveText('closed');
});

test('sheet: invoker buttons open and close one from the side with no state; Escape and the backdrop close it', async ({
  page,
}) => {
  await openPage(page);
  const side = page.locator('#sheet-side');
  const opener = page.locator('#sheet-side-open');
  await opener.click();
  await expect(side).toBeVisible();
  await expect(side).toHaveAttribute('data-side', 'end');
  await side.getByRole('button', { name: 'Show 12 invoices' }).click();
  await expect(side).toBeHidden();
  await opener.click();
  await expect(side).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(side).toBeHidden();
  await opener.click();
  await expect(side).toBeVisible();
  await page.mouse.click(20, 450);
  await expect(side).toBeHidden();
});

test('command: the shortcut opens it, typing filters, the arrows move and Enter chooses', async ({ page }) => {
  await openPage(page);
  const palette = page.locator('#command-palette');
  const search = palette.getByRole('combobox', { name: 'Search' });
  const shown = () =>
    palette
      .locator('.cz-command-item:not([hidden])')
      .evaluateAll((items) => items.map((item) => (item as HTMLElement).dataset.value));
  const active = () =>
    search.evaluate(
      (input) => document.getElementById(input.getAttribute('aria-activedescendant') ?? '')?.dataset.value ?? null,
    );
  await page.keyboard.press('ControlOrMeta+k');
  await expect(palette).toBeVisible();
  await expect(search).toBeFocused();
  await page.keyboard.type('inv');
  await expect.poll(shown, settles).toEqual(['invoices', 'invite']);
  await expect.poll(active).toBe('invoices');
  await expect(palette.locator('.cz-command-list > .cz-glide')).toHaveAttribute('data-shown', '');
  await page.keyboard.press('ArrowDown');
  await expect.poll(active).toBe('invite');
  await page.keyboard.press('Enter');
  await expect(palette).toBeHidden();
  await expect(page.locator('#command-value')).toHaveText('invite');
});

test('command: its button opens it, an empty search says so, a click chooses, the shortcut also closes', async ({
  page,
}) => {
  await openPage(page);
  const palette = page.locator('#command-palette');
  const search = palette.getByRole('combobox', { name: 'Search' });
  await page.locator('#command-open').click();
  await expect(palette).toBeVisible();
  await search.fill('zzz');
  await expect(palette.locator('.cz-command-empty')).toBeVisible();
  await search.fill('');
  await palette.getByRole('option', { name: 'Mira Kale' }).click();
  await expect(palette).toBeHidden();
  await expect(page.locator('#command-value')).toHaveText('mira');

  // Each opening starts with an empty search.
  await page.keyboard.press('ControlOrMeta+k');
  await expect(palette).toBeVisible();
  await expect(search).toHaveValue('');
  await page.keyboard.press('ControlOrMeta+k');
  await expect(palette).toBeHidden();
});

test('toast: the hook raises a toast in a polite list, and it leaves on its own', async ({ page }) => {
  await openPage(page);
  const list = page.locator('ol.cz-toaster');
  await page.locator('#toast-show').click();
  const toast = list.locator('.cz-toast', { hasText: 'Changes saved' });
  await expect(toast).toHaveCount(1);
  await expect(list).toHaveAttribute('aria-live', 'polite');
  await expect(toast).toHaveCount(0, { timeout: 7000 });
});

test('toast: its action runs and takes it away', async ({ page }) => {
  await openPage(page);
  const list = page.locator('ol.cz-toaster');
  await page.locator('#toast-action').click();
  const archived = list.locator('.cz-toast', { hasText: 'Message archived' });
  await archived.getByRole('button', { name: 'Undo' }).click();
  await expect(list.locator('.cz-toast', { hasText: 'Restored' })).toHaveCount(1);
  await expect(archived).toHaveCount(0);
});

test('toast: an urgent one is read out at once, and the list still holds only list items', async ({ page }) => {
  await openPage(page);
  const list = page.locator('ol.cz-toaster');
  await page.locator('#toast-urgent').click();
  const toast = list.locator('.cz-toast', { hasText: 'Upload failed' });
  await expect(toast).toHaveCount(1);
  await expect(toast).not.toHaveAttribute('role');
  await expect(toast.locator('[role="alert"]')).toHaveText('Upload failed');
});

test('toast: one raised while a modal dialog is open moves into it, and goes home when it closes', async ({ page }) => {
  await openPage(page);
  const dialog = page.locator('#dialog-delete');
  await page.locator('#dialog-open').click();
  await expect(dialog).toBeVisible();
  // Everything behind the modal is inert, so the toast's button is pressed from script.
  await page.evaluate(() => document.querySelector<HTMLElement>('#toast-show')?.click());
  await expect(dialog.locator('ol.cz-toaster .cz-toast')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  const home = () => page.evaluate(() => document.querySelector('ol.cz-toaster')?.parentElement === document.body);
  await expect.poll(home, settles).toBe(true);
});
