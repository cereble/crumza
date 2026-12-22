import { expect, type Page, test } from '@playwright/test';
import { addMarkup as add, holdsStill, motionEnds, nextFrame, openDocs, said } from './page.ts';

// Dialogs, toasts, hover cards, tabs, the command palette, the accordion and the activity bar on the docs page, at
// their edges: nested dialogs, a cancel with a required field, toasts that follow the top dialog, Escape owned by what
// is on top, parts added later, presses during motion, and declarative toasts.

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
  // Once nothing in it moves, the outer dialog has not started to close.
  await motionEnds(page.locator('#outer'));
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
  // The stack's 4 s run on the page's clock, which the test moves on, so nothing waits them out.
  await page.clock.install();
  await openDocs(page);
  await page.locator('#toast').scrollIntoViewIfNeeded();
  // Stopped, the clock moves only as far as the test moves it, however long the clicks take.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.click('[data-toast="Changes saved"]');
  await page.click('[data-toast-action="Undo"]');
  const plain = page.locator('.cz-toast', { hasText: 'Changes saved' });
  const toast = page.locator('.cz-toast', { hasText: 'Message archived' });
  await expect(plain).toHaveCount(1);
  await expect(toast).toHaveCount(1);
  await expect(page.locator('.cz-toaster')).toHaveAttribute('aria-live', 'polite');
  // Past the stack's 4 s, with the pointer and focus elsewhere, the plain toast has left and this one is still there.
  await page.mouse.move(5, 5);
  await page.clock.runFor(4600);
  await expect(plain).toHaveCount(0);
  await expect(toast).toHaveCount(1);
  // A keyboard user resting on it changes nothing.
  await toast.locator('.cz-toast-action').focus();
  await page.clock.runFor(4600);
  await expect(toast).toHaveCount(1);
  await toast.locator('.cz-toast-action').click();
  await expect(page.locator('.cz-toast', { hasText: 'Restored' })).toHaveCount(1);
});

test('hover card: a pointer resting on its link opens it after half a second, not before', async ({ page }) => {
  await page.clock.install();
  await openDocs(page);
  await page.locator('#hover-card').scrollIntoViewIfNeeded();
  const open = () => page.evaluate(() => document.getElementById('card-asha')?.matches(':popover-open'));
  // Stopped, the page's clock moves only as far as the test moves it.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.evaluate(() =>
    document.querySelector('[data-cz-hovercard]')?.dispatchEvent(new PointerEvent('pointerenter')),
  );
  await page.clock.runFor(499);
  expect(await open()).toBe(false);
  await page.clock.runFor(1);
  expect(await open()).toBe(true);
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
  // Once nothing in it moves, the dialog has not started to close.
  await motionEnds(page.locator('#card-host'));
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
  await motionEnds(item);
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

/**
 * Where a toast is drawn against the page's own box: how far it sits from the bottom and the inline-end edges. A
 * modal keeps the scrollbar's room, which on Linux and Windows has a width, so the page's box is the measure.
 */
const fromCorner = (page: Page, text: string): Promise<{ end: number; bottom: number }> =>
  page.evaluate((words) => {
    const toast = [...document.querySelectorAll('.cz-toast')].find((one) => one.textContent?.includes(words));
    const box = toast?.getBoundingClientRect();
    if (!box) return { end: Number.NaN, bottom: Number.NaN };
    const root = document.documentElement;
    // The page's box ends where the scrollbar's room begins.
    return { end: root.getBoundingClientRect().right - box.right, bottom: root.clientHeight - box.bottom };
  }, text);

const atCorner = (spot: { end: number; bottom: number }): boolean =>
  spot.end >= 0 && spot.end <= 20 && spot.bottom >= 0 && spot.bottom <= 20;

test('toast: over a modal dialog it is drawn at the window’s corner, clear of the dialog’s buttons, and can be pressed', async ({
  page,
}) => {
  await openDocs(page);
  await add(
    page,
    `<button type="button" class="cz-button" id="home-toast" data-toast="Draft kept">Keep</button>${NESTED.replace(
      'Pick a colour</button>',
      'Pick a colour</button><button type="button" class="cz-button" id="dialog-toast" data-toast="Name taken" data-toast-action="Undo">Check</button>',
    )}`,
  );
  const list = page.locator('.cz-toaster');
  // With no dialog, at the corner as always.
  await page.click('#home-toast');
  await motionEnds(list);
  expect(atCorner(await fromCorner(page, 'Draft kept'))).toBe(true);
  await page.click('#outer-open');
  await expect(page.locator('#outer')).toBeVisible();
  await motionEnds(page.locator('#outer'));
  await page.click('#dialog-toast');
  const toast = page.locator('.cz-toast', { hasText: 'Name taken' });
  await expect(toast).toHaveCount(1);
  await motionEnds(list);
  expect(atCorner(await fromCorner(page, 'Name taken'))).toBe(true);
  const overlap = await page.evaluate(() => {
    const toastBox = [...document.querySelectorAll('.cz-toast')]
      .find((one) => one.textContent?.includes('Name taken'))
      ?.getBoundingClientRect();
    const actions = document.querySelector('#outer .cz-dialog-actions')?.getBoundingClientRect();
    if (!toastBox || !actions) return true;
    return !(
      toastBox.right <= actions.left ||
      toastBox.left >= actions.right ||
      toastBox.bottom <= actions.top ||
      toastBox.top >= actions.bottom
    );
  });
  expect(overlap).toBe(false);
  const pressed = await page.evaluateHandle(() => {
    const seen: string[] = [];
    document.addEventListener('cz:toast-action', (event) =>
      seen.push((event as CustomEvent<{ action: string }>).detail.action),
    );
    return seen;
  });
  // A real click, which lands only where the toast is drawn on top and not inert.
  await toast.getByRole('button', { name: 'Undo' }).click();
  expect(await pressed.evaluate((seen) => seen)).toEqual(['Undo']);
  await page.click('#outer-cancel');
  await expect.poll(() => isOpen(page, 'outer')).toBe(false);
  await page.click('#home-toast');
  await expect(page.locator('.cz-toast:not([data-leaving])', { hasText: 'Draft kept' })).toHaveCount(1);
  await motionEnds(list);
  expect(atCorner(await fromCorner(page, 'Draft kept'))).toBe(true);
});

test('toast: closing a modal dialog leaves the motion of a toast living in it alone', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    NESTED.replace(
      'Pick a colour</button>',
      'Pick a colour</button><button type="button" class="cz-button" id="dialog-toast" data-toast="Name taken" data-toast-action="Undo">Check</button>',
    ),
  );
  await page.click('#outer-open');
  await expect(page.locator('#outer')).toBeVisible();
  await page.click('#dialog-toast');
  await expect(page.locator('#outer .cz-toast')).toHaveCount(1);
  // A long motion of the toast's own, started from script, which only cancelling would stop.
  const motion = await page.evaluateHandle(() =>
    (document.querySelector('#outer .cz-toast') as HTMLElement).animate([{ opacity: 1 }, { opacity: 1 }], 60000),
  );
  await page.click('#outer-cancel');
  await expect.poll(() => isOpen(page, 'outer')).toBe(false);
  expect(await motion.evaluate((animation) => animation.playState)).toBe('running');
});

const NO_DISMISS = `
<button type="button" class="cz-button" id="terms-open" commandfor="terms" command="show-modal">Terms</button>
<dialog class="cz-dialog" id="terms" aria-label="New terms" data-no-dismiss>
  <form method="dialog" class="cz-dialog-body">
    <div class="cz-dialog-actions"><button type="submit" class="cz-button" id="terms-accept" value="accept">Accept</button></div>
  </form>
</dialog>
<button type="button" class="cz-button" id="pick-open" commandfor="pick" command="show-modal">Pick</button>
<dialog class="cz-sheet" id="pick" aria-label="Pick a plan" data-no-dismiss>
  <div class="cz-sheet-body">
    <button type="button" class="cz-button" id="pick-done" commandfor="pick" command="close">Done</button>
  </div>
</dialog>`;

test('dialog and sheet: with data-no-dismiss, Escape never closes them, however often it is pressed', async ({
  page,
}) => {
  await openDocs(page);
  await add(page, NO_DISMISS);
  for (const [opener, id, done] of [
    ['#terms-open', 'terms', '#terms-accept'],
    ['#pick-open', 'pick', '#pick-done'],
  ] as const) {
    await page.click(opener);
    await expect(page.locator(`#${id}`)).toBeVisible();
    await motionEnds(page.locator(`#${id}`));
    for (let press = 0; press < 3; press++) await page.keyboard.press('Escape');
    await motionEnds(page.locator(`#${id}`));
    expect(await isOpen(page, id)).toBe(true);
    await page.click(done);
    await expect.poll(() => isOpen(page, id)).toBe(false);
  }
});

test('command palette: asked open again while it shrinks away, by its shortcut or its button, it stays open', async ({
  page,
}) => {
  await openDocs(page);
  await page.click('[commandfor="command"]');
  await expect(page.locator('#command')).toBeVisible();
  await motionEnds(page.locator('#command'));
  // Escape starts the close; a frame on, while it still shrinks, the shortcut asks for it again.
  await page.evaluate(async () => {
    const palette = document.getElementById('command') as HTMLDialogElement;
    palette.dispatchEvent(new Event('cancel', { cancelable: true }));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', code: 'KeyK', metaKey: true, ctrlKey: true, bubbles: true }),
    );
  });
  await motionEnds(page.locator('#command'));
  expect(await isOpen(page, 'command')).toBe(true);
  // The same with its button, pressed while it shrinks.
  await page.evaluate(async () => {
    const palette = document.getElementById('command') as HTMLDialogElement;
    palette.dispatchEvent(new Event('cancel', { cancelable: true }));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    document.querySelector<HTMLElement>('[commandfor="command"]')?.click();
  });
  await motionEnds(page.locator('#command'));
  expect(await isOpen(page, 'command')).toBe(true);
});

test('popover and menu: data-side and data-align choose the side of the trigger and the edge they line up with', async ({
  page,
}) => {
  await openDocs(page);
  await add(
    page,
    `<div style="display: flex; justify-content: center; gap: 80px; padding: 320px 0">
  <button type="button" class="cz-button" id="side-trigger" popovertarget="side-panel" style="anchor-name: --side-trigger">Share</button>
  <div class="cz-popover" id="side-panel" popover data-side="above" data-align="end" style="position-anchor: --side-trigger; inline-size: 260px"><p>Anyone with the link can view.</p></div>
  <button type="button" class="cz-button" id="centre-trigger" popovertarget="centre-menu" aria-haspopup="menu" style="anchor-name: --centre-trigger">Sort</button>
  <div class="cz-popover cz-menu" id="centre-menu" popover role="menu" aria-label="Sort" data-align="center" style="position-anchor: --centre-trigger">
    <button type="button" class="cz-menu-item" role="menuitem">Name</button>
    <button type="button" class="cz-menu-item" role="menuitem">Date modified</button>
  </div>
</div>`,
  );
  const boxes = (trigger: string, panel: string) =>
    page.evaluate(
      ([a, b]) => {
        const t = document.querySelector(a as string)?.getBoundingClientRect();
        const p = document.querySelector(b as string)?.getBoundingClientRect();
        return t && p ? { t: t.toJSON(), p: p.toJSON() } : null;
      },
      [trigger, panel],
    );
  await page.locator('#side-trigger').scrollIntoViewIfNeeded();
  await page.click('#side-trigger');
  await motionEnds(page.locator('#side-panel'));
  const side = await boxes('#side-trigger', '#side-panel');
  expect(side).not.toBeNull();
  if (!side) return;
  expect(side.p.bottom).toBeLessThanOrEqual(side.t.top);
  expect(Math.abs(side.p.right - side.t.right)).toBeLessThan(2);
  await page.keyboard.press('Escape');
  await page.click('#centre-trigger');
  await motionEnds(page.locator('#centre-menu'));
  const centre = await boxes('#centre-trigger', '#centre-menu');
  expect(centre).not.toBeNull();
  if (!centre) return;
  expect(centre.p.top).toBeGreaterThanOrEqual(centre.t.bottom);
  expect(Math.abs(centre.p.left + centre.p.right - (centre.t.left + centre.t.right)) / 2).toBeLessThan(2);
});

test('command palette: it says when nothing matches, and Ctrl+Shift+K is left to the page', async ({ page }) => {
  await openDocs(page);
  await page.keyboard.press('Control+Shift+K');
  await nextFrame(page);
  expect(await isOpen(page, 'command')).toBe(false);
  await page.keyboard.press('Control+k');
  await expect(page.locator('#command')).toBeVisible();
  await page.keyboard.type('zzz');
  await expect(said(page)).toContainText('Nothing matches. Try another word.');
});

test('sheet and toast: a press of the right button takes hold of neither', async ({ page }) => {
  await openDocs(page);
  /** Presses the right button on the middle of a part, moves on and lets go; gives where the part was before and after. */
  const pull = async (selector: string, dx: number, dy: number): Promise<[number, number][]> => {
    const part = page.locator(selector);
    const at = (): Promise<[number, number]> =>
      part.evaluate((element): [number, number] => {
        const box = element.getBoundingClientRect();
        return [Math.round(box.x), Math.round(box.y)];
      });
    // Its entrance has ended, and a spring that moves it in script has come to rest.
    await motionEnds(part);
    await holdsStill(part);
    const box = await part.boundingBox();
    if (!box) throw new Error(`no ${selector}`);
    const [x, y] = [box.x + box.width / 2, box.y + 8];
    const before = await at();
    await page.mouse.move(x, y);
    await page.mouse.down({ button: 'right' });
    await page.mouse.move(x + dx, y + dy, { steps: 4 });
    await nextFrame(page);
    const after = await at();
    await page.mouse.up({ button: 'right' });
    return [before, after];
  };
  await page.locator('#sheet').scrollIntoViewIfNeeded();
  await page.click('[commandfor="sheet-bottom"]');
  const [sheet, pulled] = await pull('#sheet-bottom', 0, 160);
  expect(pulled).toEqual(sheet);
  await page.keyboard.press('Escape');
  await expect.poll(() => isOpen(page, 'sheet-bottom')).toBe(false);
  await page.click('[data-toast-action="Undo"]');
  const [toast, dragged] = await pull('.cz-toast', 60, 0);
  expect(dragged).toEqual(toast);
});
