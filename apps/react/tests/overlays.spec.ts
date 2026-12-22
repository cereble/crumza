import { expect, test } from '@playwright/test';
import { motionEnds, openPage } from './page.ts';

test('popover: the trigger opens it and shows data-open; Escape and a button inside close it, telling the parent', async ({
  page,
}) => {
  await openPage(page);
  const section = page.locator('#popover');
  const trigger = section.getByRole('button', { name: 'Share', exact: true });
  const panel = section.locator('.cz-popover');
  const value = page.locator('#popover-value');
  await trigger.click();
  await expect(panel).toBeVisible();
  await expect(trigger).toHaveAttribute('data-open', '');
  await expect(value).toHaveText('open');
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(trigger).not.toHaveAttribute('data-open');
  await expect(value).toHaveText('closed');

  await trigger.click();
  await expect(value).toHaveText('open');
  // Its rows settle in one after another, so the button is pressed once it has come to rest.
  await motionEnds(panel);
  await panel.getByRole('button', { name: 'Copy link' }).click();
  await expect(panel).toBeHidden();
  await expect(value).toHaveText('closed');
});

test('menu: a click opens it on the menu itself; arrow keys, Home and End move; Enter chooses and closes', async ({
  page,
}) => {
  await openPage(page);
  const section = page.locator('#menu');
  const trigger = section.getByRole('button', { name: 'Actions' });
  const menu = section.getByRole('menu');
  const row = (name: string) => menu.getByRole('menuitem', { name });
  await trigger.click();
  await expect(menu).toBeFocused();
  await expect(trigger).toHaveAttribute('data-open', '');
  await expect(menu.locator('.cz-glide')).toHaveCount(1);
  await page.keyboard.press('ArrowDown');
  await expect(row('Rename')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(row('Delete')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(row('Rename')).toBeFocused();
  await page.keyboard.press('End');
  await expect(row('Delete')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(row('Share')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(menu).toBeHidden();
  await expect(trigger).not.toHaveAttribute('data-open');
  await expect(page.locator('#menu-value')).toHaveText('share');
});

test('menu: from the keyboard it opens on the first row, and Tab closes it', async ({ page }) => {
  await openPage(page);
  const section = page.locator('#menu');
  const trigger = section.getByRole('button', { name: 'Actions' });
  const menu = section.getByRole('menu');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(menu.getByRole('menuitem', { name: 'Rename' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(menu).toBeHidden();
  await expect(trigger).not.toHaveAttribute('data-open');
});

test('context menu: a right click opens it at the pointer; Escape closes it and focus goes back to the area', async ({
  page,
}) => {
  await openPage(page);
  const area = page.locator('#context-board');
  const menu = page.locator('#context-menu').getByRole('menu');
  // In the middle of the window, so the menu has room to open below and after the pointer.
  await area.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  await area.click({ button: 'right', position: { x: 60, y: 30 } });
  await expect(menu).toBeVisible();
  await expect(area).toHaveAttribute('data-open', '');
  const box = await area.boundingBox();
  const atPointer = async (): Promise<boolean> => {
    const rect = await menu.boundingBox();
    return !!box && !!rect && Math.abs(rect.x - (box.x + 60)) < 2 && Math.abs(rect.y - (box.y + 30)) < 2;
  };
  await expect.poll(atPointer).toBe(true);
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(area).not.toHaveAttribute('data-open');
  await expect(area).toBeFocused();
});

test('context menu: Shift+F10 opens it on the first row; a choice calls onSelect and focus goes back', async ({
  page,
}) => {
  await openPage(page);
  const area = page.locator('#context-board');
  const menu = page.locator('#context-menu').getByRole('menu');
  await area.focus();
  await page.keyboard.press('Shift+F10');
  await expect(menu.getByRole('menuitem', { name: 'Copy' })).toBeFocused();
  await expect(area).toHaveAttribute('data-open', '');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(menu).toBeHidden();
  await expect(page.locator('#context-menu-value')).toHaveText('paste');
  await expect(area).toBeFocused();
});

test('hover card: it waits, then grows out of its link and stays while the pointer is on it; leaving or Escape hides it', async ({
  page,
}) => {
  // Its wait and its grace period run on the page's clock, which the test moves.
  await page.clock.install();
  await openPage(page);
  const link = page.locator('#hover-card').getByRole('link', { name: 'Asha Rao' });
  const card = page.locator('#hover-card .cz-hovercard');
  const open = (): Promise<boolean> => card.evaluate((element) => element.matches(':popover-open'));
  // Stopped, the clock moves only as far as the test moves it.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await link.hover();
  // A passing pointer does not open it: it waits half a second.
  await page.clock.runFor(499);
  expect(await open()).toBe(false);
  await page.clock.runFor(1);
  await expect(card).toBeVisible();
  // The link goes to its page when pressed, so it says nothing of being expanded.
  await expect(link).not.toHaveAttribute('aria-expanded');
  // Crossing over to the card keeps it past the quarter second of grace. The mouse goes there as a hand would: hover()
  // may scroll the page first, and the card then moves off with its link.
  const box = await card.boundingBox();
  if (!box) throw new Error('no card');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.clock.runFor(400);
  expect(await open()).toBe(true);
  await page.mouse.move(0, 0);
  await page.clock.runFor(250);
  await expect(card).toBeHidden();

  await link.hover();
  await page.clock.runFor(500);
  await expect(card).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(card).toBeHidden();
});

test('hover card and context menu: Escape closes them from the moment they show', async ({ page }) => {
  await openPage(page);
  // An Escape right behind the showing, before the browser does anything else: a slow machine leaves that gap open.
  await page.evaluate(() => {
    const escapes = { sent: 0 };
    Object.assign(window, { escapes });
    const show = HTMLElement.prototype.showPopover;
    HTMLElement.prototype.showPopover = function (...options) {
      show.apply(this, options);
      queueMicrotask(() => {
        escapes.sent += 1;
        document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      });
    };
  });
  const sent = () => page.evaluate(() => (window as unknown as { escapes: { sent: number } }).escapes.sent);
  await page.locator('#hover-card').getByRole('link', { name: 'Asha Rao' }).hover();
  await expect.poll(sent).toBe(1);
  await expect(page.locator('#hover-card .cz-hovercard')).toBeHidden();
  await page.locator('#context-menu .cz-context').click({ button: 'right' });
  await expect.poll(sent).toBe(2);
  await expect(page.locator('#context-menu').getByRole('menu')).toBeHidden();
});
