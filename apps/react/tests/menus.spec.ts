import { expect, test } from '@playwright/test';
import { motionEnds, openPage } from './page.ts';

// The React Menu and Toolbar do what the plain HTML ones do, and the menu bar's behaviour reaches React through
// useBehavior.

test('menu: its trigger says it opens a menu, and typing a row’s first letters moves to it', async ({ page }) => {
  await openPage(page);
  const section = page.locator('#menu');
  const trigger = section.getByRole('button', { name: 'Actions' });
  await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
  await trigger.focus();
  await page.keyboard.press('Enter');
  const menu = section.getByRole('menu');
  await expect(menu.getByRole('menuitem', { name: 'Rename' })).toBeFocused();
  await page.keyboard.type('de');
  await expect(menu.getByRole('menuitem', { name: 'Delete' })).toBeFocused();
});

test('menu: a check row flips and reports its state, and keepOpen leaves the menu open', async ({ page }) => {
  await openPage(page);
  const section = page.locator('#menu-parts');
  await section.getByRole('button', { name: 'View' }).click();
  const menu = section.getByRole('menu', { name: 'View' });
  const sidebar = menu.getByRole('menuitemcheckbox', { name: 'Sidebar' });
  await expect(sidebar).toHaveAttribute('aria-checked', 'true');
  await sidebar.click();
  await expect(sidebar).toHaveAttribute('aria-checked', 'false');
  await expect(page.locator('#menu-parts-value')).toHaveText('sidebar false');
  await expect(menu).toBeVisible();
  const minimap = menu.getByRole('menuitemcheckbox', { name: 'Minimap' });
  await minimap.click();
  await expect(page.locator('#menu-parts-value')).toHaveText('minimap true');
  await expect(menu).toBeHidden();
});

test('menu: a radio row of a group turns on and clears the others', async ({ page }) => {
  await openPage(page);
  const section = page.locator('#menu-parts');
  await section.getByRole('button', { name: 'View' }).click();
  const menu = section.getByRole('menu', { name: 'View' });
  await expect(menu.getByRole('group', { name: 'Sort by' })).toBeVisible();
  await menu.getByRole('menuitemradio', { name: 'Size' }).click();
  await expect(page.locator('#menu-parts-sort')).toHaveText('size');
  await expect(page.locator('#menu-parts-value')).toHaveText('size true');
  await section.getByRole('button', { name: 'View' }).click();
  await expect(menu.getByRole('menuitemradio', { name: 'Size' })).toHaveAttribute('aria-checked', 'true');
  await expect(menu.getByRole('menuitemradio', { name: 'Name' })).toHaveAttribute('aria-checked', 'false');
});

test('menu: a submenu opens beside its row from the keys, and a choice in it closes the whole menu', async ({
  page,
}) => {
  await openPage(page);
  const section = page.locator('#menu-parts');
  const trigger = section.getByRole('button', { name: 'View' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const menu = section.getByRole('menu', { name: 'View' });
  const row = menu.getByRole('menuitem', { name: 'Export as' });
  await expect(row).toHaveAttribute('aria-expanded', 'false');
  // Focus comes into the menu a moment after it opens, so the letters wait for it.
  await expect(menu.getByRole('menuitemcheckbox', { name: 'Sidebar' })).toBeFocused();
  await page.keyboard.type('ex');
  await expect(row).toBeFocused();
  await page.keyboard.press('ArrowRight');
  const sub = section.getByRole('menu', { name: 'Export as' });
  await expect(sub.getByRole('menuitem', { name: 'PDF' })).toBeFocused();
  await expect(row).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(sub).toBeHidden();
  await expect(row).toBeFocused();
  await expect(row).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(menu).toBeHidden();
  await expect(page.locator('#menu-parts-value')).toHaveText('png');
});

test('menu bar: wired through useBehavior, its names rove and open their menus', async ({ page }) => {
  await openPage(page);
  const bar = page.locator('#menubar').getByRole('menubar');
  const file = bar.getByRole('menuitem', { name: 'File' });
  const edit = bar.getByRole('menuitem', { name: 'Edit' });
  await expect(file).toHaveAttribute('tabindex', '0');
  await expect(edit).toHaveAttribute('tabindex', '-1');
  await file.focus();
  await page.keyboard.press('ArrowRight');
  await expect(edit).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('#react-mb-edit [data-value="undo"]')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('#react-mb-edit [data-value="redo"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(edit).toBeFocused();
  await expect(edit).toHaveAttribute('aria-expanded', 'false');
});

test('menu: a disclosure inside a submenu opening and closing leaves the submenu’s row as it was', async ({ page }) => {
  await openPage(page);
  const section = page.locator('#menu-sub-own');
  await section.getByRole('button', { name: 'Share' }).click();
  const row = section.getByRole('menuitem', { name: 'Send a copy' });
  await row.click();
  const sub = section.getByRole('menu', { name: 'Send a copy' });
  await expect(sub).toBeVisible();
  await expect(row).toHaveAttribute('aria-expanded', 'true');
  const details = page.locator('#menu-sub-details');
  await details.locator('summary').click();
  await expect(details).toHaveAttribute('open', '');
  await details.locator('summary').click();
  await expect(details).not.toHaveAttribute('open');
  // The details element's toggle comes a task after the click; once the submenu holds still, it has come.
  await motionEnds(sub);
  await expect(sub).toBeVisible();
  await expect(row).toHaveAttribute('aria-expanded', 'true');
});

test('menu bar: wired through useBehavior, an open menu stays under its name as the page scrolls', async ({ page }) => {
  await openPage(page);
  const file = page.locator('#menubar').getByRole('menuitem', { name: 'File' });
  await file.scrollIntoViewIfNeeded();
  await file.click();
  const menu = page.locator('#react-mb-file');
  await expect(menu).toBeVisible();
  await motionEnds(menu);
  const gap = () =>
    page.evaluate(() => {
      const item = document.querySelector('[popovertarget="react-mb-file"]')?.getBoundingClientRect();
      const box = document.getElementById('react-mb-file')?.getBoundingClientRect();
      return item && box ? { x: box.left - item.left, y: box.top - item.bottom } : null;
    });
  const before = await gap();
  const scrolled = await page.evaluate(async () => {
    const from = window.scrollY;
    window.scrollBy(0, 40);
    // Script placement follows at most once a frame; two frames on, it has.
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return window.scrollY - from;
  });
  expect(scrolled).toBe(40);
  const after = await gap();
  expect(before).not.toBeNull();
  expect(after).not.toBeNull();
  if (!before || !after) return;
  expect(Math.abs(after.x - before.x)).toBeLessThan(1);
  expect(Math.abs(after.y - before.y)).toBeLessThan(1);
});

test('toolbar: one Tab stop, the arrows move and skip what is disabled, and Home and End go to the ends', async ({
  page,
}) => {
  await openPage(page);
  const bar = page.locator('#toolbar-format');
  await expect(bar).toHaveAttribute('role', 'toolbar');
  await expect(bar.locator('[tabindex="0"]')).toHaveCount(1);
  const bold = bar.getByRole('button', { name: 'Bold' });
  await bold.focus();
  await page.keyboard.press('ArrowRight');
  await expect(bar.getByRole('button', { name: 'Italic' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(bar.getByRole('button', { name: 'Day' })).toBeFocused();
  await expect(bar.getByRole('button', { name: 'Day' })).toHaveAttribute('tabindex', '0');
  await page.keyboard.press('End');
  await expect(bar.getByRole('button', { name: 'Week' })).toBeFocused();
  await page.keyboard.press('Home');
  await expect(bold).toBeFocused();
});

test('toolbar: a toggle flips aria-pressed and tells the toolbar; one choice keeps exactly one pressed', async ({
  page,
}) => {
  await openPage(page);
  const bar = page.locator('#toolbar-format');
  const bold = bar.getByRole('button', { name: 'Bold' });
  await expect(bold).toHaveAttribute('aria-pressed', 'false');
  await bold.click();
  await expect(bold).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#toolbar-parts-value')).toHaveText('bold true');
  const group = bar.getByRole('group', { name: 'Range' });
  await expect(group).toHaveAttribute('data-single', '');
  await expect(group.locator('.cz-glide')).toHaveCount(1);
  await group.getByRole('button', { name: 'Week' }).click();
  await expect(group.getByRole('button', { name: 'Week' })).toHaveAttribute('aria-pressed', 'true');
  await expect(group.getByRole('button', { name: 'Day' })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#toolbar-parts-value')).toHaveText('week true');
  await group.getByRole('button', { name: 'Week' }).click();
  await expect(group.getByRole('button', { name: 'Week' })).toHaveAttribute('aria-pressed', 'true');
});

test('toolbar: what does not fit moves into a More menu named by labels, whose rows press the buttons', async ({
  page,
}) => {
  await openPage(page);
  const bar = page.locator('#toolbar-overflow');
  const more = bar.locator('.cz-toolbar-more');
  await expect(more).toBeVisible();
  await expect(more).toHaveAttribute('aria-label', 'More');
  await expect(bar.getByRole('button', { name: 'Pin' })).toBeHidden();
  await more.click();
  const pin = bar.getByRole('menu').getByRole('menuitemcheckbox', { name: 'Pin' });
  await expect(pin).toHaveAttribute('aria-checked', 'false');
  await pin.click();
  await expect(bar.getByRole('button', { name: 'Pin', includeHidden: true })).toHaveAttribute('aria-pressed', 'true');
});
