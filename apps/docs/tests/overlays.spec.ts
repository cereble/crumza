import { expect, type Page, test } from '@playwright/test';
import { openDocs } from './page.ts';

// Dialogs, toasts, hover cards, tabs, the command palette, the accordion and the activity bar on the docs page, at
// their edges: nested dialogs, a cancel with a required field, toasts that follow the top dialog, Escape owned by what
// is on top, parts added later, presses during motion, and declarative toasts.

/** Puts markup at the end of the page and waits for enhance() to wire it. */
async function add(page: Page, html: string): Promise<void> {
  await page.evaluate((markup) => document.body.insertAdjacentHTML('beforeend', markup), html);
  await page.waitForTimeout(100);
}

const isOpen = (page: Page, id: string): Promise<boolean> =>
  page.evaluate((which) => (document.getElementById(which) as HTMLDialogElement | null)?.open ?? false, id);

// The inner dialog sits inside the outer one's element, after its form: a form cannot hold another in HTML.
const NESTED = `
<button type="button" class="cz-button" id="outer-open" commandfor="outer" command="show-modal">Rename</button>
<dialog class="cz-dialog" id="outer" aria-label="Rename">
  <form method="dialog" class="cz-dialog-body">
    <input class="cz-input" id="outer-name" aria-label="Name" required>
    <button type="button" class="cz-button" id="inner-open" commandfor="inner" command="show-modal">Pick a colour</button>
    <div class="cz-dialog-actions">
      <button type="submit" class="cz-button" id="outer-cancel" value="cancel">Cancel</button>
      <button type="submit" class="cz-button" value="save">Save</button>
    </div>
  </form>
  <dialog class="cz-dialog" id="inner" aria-label="Pick a colour">
    <form method="dialog" class="cz-dialog-body">
      <button type="submit" class="cz-button" id="inner-done" value="done">Done</button>
    </form>
  </dialog>
</dialog>`;

test('dialog: a submit in a dialog opened inside it closes only the inner one', async ({ page }) => {
  await openDocs(page);
  await add(page, NESTED);
  await page.click('#outer-open');
  await expect(page.locator('#outer')).toBeVisible();
  await page.click('#inner-open');
  await expect(page.locator('#inner')).toBeVisible();
  await page.click('#inner-done');
  await expect.poll(() => isOpen(page, 'inner')).toBe(false);
  await page.waitForTimeout(300);
  expect(await isOpen(page, 'outer')).toBe(true);
  expect(await page.evaluate(() => (document.getElementById('inner') as HTMLDialogElement).returnValue)).toBe('done');
});

test('dialog: Cancel closes it though a required field is empty', async ({ page }) => {
  await openDocs(page);
  await add(page, NESTED);
  await page.click('#outer-open');
  await expect(page.locator('#outer')).toBeVisible();
  await page.click('#outer-cancel');
  await expect.poll(() => isOpen(page, 'outer')).toBe(false);
  expect(await page.evaluate(() => (document.getElementById('outer') as HTMLDialogElement).returnValue)).toBe('cancel');
});

test('toast: it follows the top dialog through a stack and comes home when the last one closes', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    NESTED.replace(
      'Pick a colour</button>',
      'Pick a colour</button><button type="button" class="cz-button" id="inner-toast" data-toast="Saved">Toast</button>',
    ),
  );
  await page.click('#outer-open');
  await page.click('#inner-open');
  await expect(page.locator('#inner')).toBeVisible();
  const where = (): Promise<string> =>
    page.evaluate(() => document.querySelector('.cz-toaster')?.closest('dialog')?.id ?? 'home');
  await page.evaluate(() => document.querySelector<HTMLElement>('#outer .cz-dialog-body > [data-toast]')?.click());
  await expect.poll(where).toBe('inner');
  await page.click('#inner-done');
  await expect.poll(where).toBe('outer');
  await page.click('#outer-cancel');
  await expect.poll(where).toBe('home');
});

test('toast: a data-toast button raises exactly one toast, and one with an action never leaves on its own', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#toast').scrollIntoViewIfNeeded();
  await page.click('[data-toast-action="Undo"]');
  const toast = page.locator('.cz-toast', { hasText: 'Message archived' });
  await expect(toast).toHaveCount(1);
  // Past the stack's 4 s, with the pointer and focus elsewhere, it is still there.
  await page.mouse.move(5, 5);
  await page.waitForTimeout(4600);
  await expect(toast).toHaveCount(1);
  await toast.locator('.cz-toast-action').click();
  await expect(page.locator('.cz-toast', { hasText: 'Restored' })).toHaveCount(1);
});

test('hover card: Escape closes the card and leaves the dialog around it open', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<dialog class="cz-dialog" id="card-host" aria-label="People"><form method="dialog" class="cz-dialog-body">
      <a class="cz-link" href="#people" id="card-link" data-cz-hovercard="late-card">Asha Rao</a>
      <div class="cz-popover cz-hovercard" id="late-card" popover="manual"><p>Design lead</p></div>
    </form></dialog>`,
  );
  await page.evaluate(() => (document.getElementById('card-host') as HTMLDialogElement).showModal());
  await page.locator('#card-link').hover();
  await expect(page.locator('#late-card')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#late-card')).toBeHidden();
  await page.waitForTimeout(300);
  expect(await isOpen(page, 'card-host')).toBe(true);
});

test('tabs: a tab added later is chosen like the first ones, and a disabled tab never is', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<div class="cz-tabs-list" role="tablist" aria-label="Late">
      <button type="button" class="cz-tab" role="tab" id="late-a" aria-selected="true" aria-controls="late-pa">A</button>
      <button type="button" class="cz-tab" role="tab" id="late-b" aria-selected="false" aria-controls="late-pb" aria-disabled="true">B</button>
    </div>
    <div id="late-pa" role="tabpanel">Panel A</div><div id="late-pb" role="tabpanel" hidden>Panel B</div>
    <div id="late-pc" role="tabpanel" hidden>Panel C</div>`,
  );
  await page.click('#late-b', { force: true });
  await expect(page.locator('#late-b')).toHaveAttribute('aria-selected', 'false');
  await page.evaluate(() =>
    document
      .querySelector('[aria-label="Late"]')
      ?.insertAdjacentHTML(
        'beforeend',
        '<button type="button" class="cz-tab" role="tab" id="late-c" aria-selected="false" aria-controls="late-pc">C</button>',
      ),
  );
  await page.click('#late-c');
  await page.locator('#late-c').focus();
  await expect(page.locator('#late-c')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#late-a')).toHaveAttribute('aria-selected', 'false');
  await expect(page.locator('#late-pc')).toBeVisible();
  await expect(page.locator('#late-pa')).toBeHidden();
  // The arrows pass over the disabled tab: back from C lands on A.
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#late-a')).toBeFocused();
});

test('command palette: an item added to the list later is searched and reached', async ({ page }) => {
  await openDocs(page);
  await page.evaluate(() =>
    document
      .querySelector('#command .cz-command-group')
      ?.insertAdjacentHTML('beforeend', '<div class="cz-command-item" data-value="late">Late arrival</div>'),
  );
  await page.click('[commandfor="command"]');
  await expect(page.locator('#command')).toBeVisible();
  await page.keyboard.type('late arr');
  const late = page.locator('#command .cz-command-item[data-value="late"]');
  await expect(late).toBeVisible();
  await expect(late).toHaveAttribute('role', 'option');
  await expect(late).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#command .cz-command-item:not([hidden])')).toHaveCount(1);
});

test('accordion: a press while an item opens takes it back instead of being lost', async ({ page }) => {
  await openDocs(page);
  const item = page.locator('#accordion .cz-accordion details').first();
  await item.locator('summary').scrollIntoViewIfNeeded();
  const wasOpen = await item.evaluate((details) => (details as HTMLDetailsElement).open);
  await item.locator('summary').click();
  await item.locator('summary').click({ delay: 0 });
  await page.waitForTimeout(700);
  expect(await item.evaluate((details) => (details as HTMLDetailsElement).open)).toBe(wasOpen);
});

test('activity bar: an action button is never marked as a view that can be pressed', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<nav class="cz-activitybar" aria-label="Views" id="late-bar">
      <button type="button" class="cz-activity" aria-label="Files" aria-pressed="true">F</button>
      <button type="button" class="cz-activity" aria-label="Search">S</button>
      <button type="button" class="cz-activity" aria-label="Settings" data-action="settings">G</button>
    </nav>`,
  );
  await expect(page.locator('#late-bar [aria-label="Search"]')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#late-bar [data-action]')).not.toHaveAttribute('aria-pressed');
  await page.click('#late-bar [data-action]');
  await expect(page.locator('#late-bar [data-action]')).not.toHaveAttribute('aria-pressed');
  await expect(page.locator('#late-bar [aria-label="Files"]')).toHaveAttribute('aria-pressed', 'true');
});
