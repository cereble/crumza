import { expect, test } from '@playwright/test';
import { motionEnds, openPage } from './page.ts';

test('tabs: a click chooses the tab, shows its panel and tells the parent', async ({ page }) => {
  await openPage(page);
  const tabs = page.locator('#tabs-controlled');
  await tabs.getByRole('tab', { name: 'Members' }).click();
  await expect(tabs.getByRole('tab', { name: 'Members' })).toHaveAttribute('aria-selected', 'true');
  await expect(tabs.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'false');
  await expect(tabs.getByRole('tabpanel')).toHaveText('Members panel');
  await expect(page.locator('#tabs-value')).toHaveText('members');
  await expect(tabs.locator('.cz-tabs-list > .cz-glide').first()).toBeAttached();
});

test('tabs: arrow keys, Home and End choose at once; manual tabs wait for Enter', async ({ page }) => {
  await openPage(page);
  const tabs = page.locator('#tabs-controlled');
  await tabs.getByRole('tab', { name: 'Overview' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.getByRole('tab', { name: 'Activity' })).toBeFocused();
  await expect(page.locator('#tabs-value')).toHaveText('activity');
  await page.keyboard.press('End');
  await expect(page.locator('#tabs-value')).toHaveText('settings');
  await page.keyboard.press('Home');
  await expect(page.locator('#tabs-value')).toHaveText('overview');

  const manual = page.locator('#tabs-manual');
  await manual.getByRole('tab', { name: 'One' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(manual.getByRole('tab', { name: 'Two' })).toBeFocused();
  await expect(manual.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'false');
  await page.keyboard.press('Enter');
  await expect(manual.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
  await expect(manual.getByRole('tabpanel')).toHaveText('Second');
});

test('app shell: the collapse button folds the side nav to a rail and back, tells the parent and is remembered', async ({
  page,
}) => {
  await openPage(page);
  const app = page.locator('#app-shell-demo');
  const toggle = app.locator('.cz-sidenav-toggle');
  await expect(app).toHaveAttribute('data-cz-sidenav', 'open');
  await expect(toggle).toHaveAccessibleName('Collapse sidebar');
  await toggle.click();
  await expect(app).toHaveAttribute('data-cz-sidenav', 'rail');
  await expect(page.locator('#app-shell-value')).toHaveText('rail');
  await expect(toggle).toHaveAccessibleName('Open sidebar');

  await page.reload({ waitUntil: 'networkidle' });
  await expect(app).toHaveAttribute('data-cz-sidenav', 'rail');
  await expect(page.locator('#app-shell-value')).toHaveText('rail');
  await toggle.click();
  await expect(app).toHaveAttribute('data-cz-sidenav', 'open');
  await expect(page.locator('#app-shell-value')).toHaveText('open');
});

test('app shell: the rail peeks on hover and on keys, Escape folds it, and its items name themselves', async ({
  page,
  browserName,
}) => {
  await page.addInitScript(() => localStorage.setItem('cz-react-sidenav', 'rail'));
  await openPage(page);
  const app = page.locator('#app-shell-demo');
  await expect(app).toHaveAttribute('data-cz-sidenav', 'rail');
  await app.getByRole('link', { name: 'Design' }).hover();
  await expect(app).toHaveAttribute('data-cz-peek', '');
  await page.mouse.move(1, 1);
  await expect(app).not.toHaveAttribute('data-cz-peek');

  // Safari moves through links and buttons with Option+Tab; plain Tab skips them.
  const back = browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab';
  await app.locator('.cz-sidenav-toggle').focus();
  await page.keyboard.press(back);
  await expect(app.getByRole('link', { name: 'Asha Rao' })).toBeFocused();
  await expect(app).toHaveAttribute('data-cz-peek', '');
  // Escape folds the rail around the focus, which stays; moving on in it shows each item's name instead.
  await page.keyboard.press('Escape');
  await expect(app).not.toHaveAttribute('data-cz-peek');
  await page.keyboard.press(back);
  await expect(app.getByRole('link', { name: 'Settings' })).toBeFocused();
  const tip = app.locator('.cz-sidenav > .cz-tip');
  await expect(tip).toHaveAttribute('data-shown', '');
  await expect(tip).toHaveText('Settings');
  await expect(app).not.toHaveAttribute('data-cz-peek');
});

test('app shell: a tablet starts with the rail, unless the side nav was kept open', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 768, height: 1024 } });
  const page = await context.newPage();
  await openPage(page);
  const app = page.locator('#app-shell-demo');
  await expect(app).toHaveAttribute('data-cz-sidenav', 'rail');
  await expect(page.locator('#app-shell-value')).toHaveText('rail');
  await page.evaluate(() => localStorage.setItem('cz-react-sidenav', 'open'));
  await page.reload({ waitUntil: 'networkidle' });
  await expect(app).toHaveAttribute('data-cz-sidenav', 'open');
  await context.close();
});

test('accordion: a click opens an item and closes the open one; the parent hears about the item it keeps', async ({
  page,
}) => {
  await openPage(page);
  const items = page.locator('#accordion-exclusive > details');
  await expect(items.nth(0)).toHaveAttribute('open', '');
  await items.nth(1).locator('summary').click();
  await expect(items.nth(1)).toHaveAttribute('open', '');
  await expect(items.nth(0)).not.toHaveAttribute('open');
  await items.nth(2).locator('summary').click();
  await expect(page.locator('#accordion-value')).toHaveText('open');
  await expect(items.nth(2)).toHaveAttribute('open', '');
  await expect(items.nth(1)).not.toHaveAttribute('open');
  // Opening another closes the kept item through its parent.
  await items.nth(0).locator('summary').click();
  await expect(page.locator('#accordion-value')).toHaveText('closed');
  await expect(items.nth(2)).not.toHaveAttribute('open');
  await expect(items.nth(0)).toHaveAttribute('open', '');
});

test('accordion: without exclusive, items open side by side; Enter closes one', async ({ page }) => {
  await openPage(page);
  const items = page.locator('#accordion-many > details');
  await items.nth(0).locator('summary').click();
  await items.nth(1).locator('summary').click();
  await expect(items.nth(0)).toHaveAttribute('open', '');
  await expect(items.nth(1)).toHaveAttribute('open', '');
  // The opening lands first, so the key closes an open item rather than taking an opening back.
  await expect(items.nth(0)).not.toHaveAttribute('data-opening');
  await items.nth(0).locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(items.nth(0)).not.toHaveAttribute('open');
  await expect(items.nth(1)).toHaveAttribute('open', '');
});

test('accordion: an item the browser opened itself, as it does to show words found on the page, closes on the next press', async ({
  page,
}) => {
  await openPage(page);
  const item = page.locator('#accordion-many > details').first();
  await item.evaluate((details) => {
    (details as HTMLDetailsElement).open = true;
  });
  await motionEnds(item);
  await expect(item).toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).not.toHaveAttribute('open');
});

test('accordion: an item hears only its own toggles, not those of an item nested in it', async ({ page }) => {
  await openPage(page);
  const outer = page.locator('#accordion-nested > details');
  const inner = outer.locator('details');
  await expect(outer).toHaveAttribute('open', '');
  await motionEnds(outer);
  const heard = await page.locator('#accordion-heard').textContent();
  await inner.locator('summary').click();
  await expect(inner).toHaveAttribute('open', '');
  await motionEnds(outer);
  await expect(page.locator('#accordion-heard')).toHaveText(heard ?? '');
});

test('breadcrumbs: every crumb before the last is a link; the last is the current page', async ({ page }) => {
  await openPage(page);
  const trail = page.locator('#breadcrumbs-demo');
  await expect(trail.getByRole('link')).toHaveText(['Workspace', 'Billing', 'Invoices']);
  await expect(trail.locator('[aria-current="page"]')).toHaveText('Invoice 2041');
});

test('pagination: a click makes a page current and tells the parent; gaps fill the middle', async ({ page }) => {
  await openPage(page);
  const pages = page.locator('#pagination-controlled');
  await expect(pages.getByRole('button', { name: '2', exact: true })).toHaveAttribute('aria-current', 'page');
  await pages.getByRole('button', { name: '5', exact: true }).click();
  await expect(page.locator('#pagination-value')).toHaveText('5');
  await expect(pages.getByRole('button', { name: '5', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(pages.locator('.cz-page[data-page]')).toHaveText(['1', '4', '5', '6', '12']);
  await expect(pages.locator('.cz-page-gap')).toHaveCount(2);
});

test('pagination: the arrows step; at an end the arrow rests and focus stays, on the page it reached', async ({
  page,
}) => {
  await openPage(page);
  const pages = page.locator('#pagination-controlled');
  const prev = pages.getByRole('button', { name: 'Previous page' });
  const next = pages.getByRole('button', { name: 'Next page' });
  await prev.click();
  await expect(page.locator('#pagination-value')).toHaveText('1');
  await expect(prev).toBeDisabled();
  await next.focus();
  for (let step = 0; step < 11; step++) await page.keyboard.press('Enter');
  await expect(page.locator('#pagination-value')).toHaveText('12');
  await expect(next).toBeDisabled();
  await expect(pages.getByRole('button', { name: '12', exact: true })).toBeFocused();
});
