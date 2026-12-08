import { expect, test } from '@playwright/test';
import { openPage } from './page.ts';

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
  await openPage(page);
  const link = page.locator('#hover-card').getByRole('link', { name: 'Asha Rao' });
  const card = page.locator('#hover-card .cz-hovercard');
  await link.hover();
  // A passing pointer does not open it.
  expect(await card.evaluate((element) => element.matches(':popover-open'))).toBe(false);
  await expect(card).toBeVisible();
  await expect(link).toHaveAttribute('aria-expanded', 'true');
  // Crossing over to the card keeps it past the grace period.
  await card.hover();
  await page.waitForTimeout(400);
  await expect(card).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(card).toBeHidden();
  await expect(link).toHaveAttribute('aria-expanded', 'false');

  await link.hover();
  await expect(card).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(card).toBeHidden();
  await expect(link).toHaveAttribute('aria-expanded', 'false');
});
