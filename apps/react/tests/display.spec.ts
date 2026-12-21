import { expect, test } from '@playwright/test';
import { openPage } from './page.ts';

test('count: a new value rolls in, and it follows the parent back to zero', async ({ page }) => {
  await openPage(page);
  const count = page.locator('#count-inbox');
  await expect(count).toHaveText('3');
  await page.locator('#count-add').click();
  await expect(count).toHaveClass(/cz-roll/);
  await expect(count).toHaveText('4');
  await page.locator('#count-read').click();
  await expect(count).toHaveText('0');
  await expect(page.locator('#count-value')).toHaveText('0');
});

test('avatar: initials and a name, and one tooltip names each face in a group', async ({ page }) => {
  await openPage(page);
  const online = page.locator('#avatar-online');
  await expect(online).toHaveText('AR');
  await expect(online).toHaveAttribute('aria-label', 'Asha Rao');
  await expect(online).toHaveAttribute('data-presence', '');
  await expect(page.locator('#avatar').getByRole('img').first()).toHaveText('A');

  const group = page.locator('#avatar-group');
  const mira = group.getByRole('img', { name: 'Mira Kale' });
  // Its place in the spread comes from the stylesheet, so the server-rendered avatar needs no inline style.
  await expect
    .poll(() => mira.evaluate((face) => getComputedStyle(face).getPropertyValue('--cz-index').trim()))
    .toBe('1');
  await mira.hover();
  const tip = group.locator('.cz-tip');
  await expect(tip).toHaveAttribute('data-shown', '');
  await expect(tip).toHaveText('Mira Kale');
});

test('card: a link card follows the pointer with its light; a button card acts', async ({ page }) => {
  await openPage(page);
  const link = page.locator('#card-link');
  await expect(link).toHaveAttribute('href', '#card');
  await link.hover({ position: { x: 30, y: 20 } });
  await link.hover({ position: { x: 60, y: 24 } });
  const light = () => link.evaluate((card) => (card as HTMLElement).style.getPropertyValue('--cz-mx'));
  await expect.poll(light).toMatch(/px$/);

  await page.locator('#card-button').click();
  await expect(page.locator('#card-value')).toHaveText('1');
});

test('kbd: a key presses down while that key is held, and letting go of Meta lets go of all', async ({ page }) => {
  await openPage(page);
  const esc = page.locator('#kbd kbd[data-key="Escape"]');
  const k = page.locator('#kbd kbd[data-key="k"]');
  // The keycaps listen once the page has mounted, and a slow engine can take the first key before then: press until
  // the first keycap shows it, then hold.
  await expect(async () => {
    await page.keyboard.up('Escape');
    await page.keyboard.down('Escape');
    await expect(esc).toHaveAttribute('data-pressed', '', { timeout: 1000 });
  }).toPass({ timeout: 10_000 });
  await expect(k).not.toHaveAttribute('data-pressed');
  await page.keyboard.up('Escape');
  await expect(esc).not.toHaveAttribute('data-pressed');

  await page.keyboard.down('k');
  await expect(k).toHaveAttribute('data-pressed', '');
  await page.keyboard.down('Meta');
  await expect(page.locator('#kbd kbd[data-key="Meta"]').first()).toHaveAttribute('data-pressed', '');
  await page.keyboard.up('Meta');
  await expect(page.locator('#kbd kbd[data-pressed]')).toHaveCount(0);
  await page.keyboard.up('k');
});

test('table: a sort button sorts the rows and says which way; pressing it again turns them round', async ({ page }) => {
  await openPage(page);
  const table = page.locator('#table-invoices');
  const amount = table.getByRole('columnheader', { name: 'Amount' });
  const customer = table.getByRole('columnheader', { name: 'Customer' });
  const first = table.locator('tbody tr').first();
  const plate = table.locator(':scope > .cz-glide');
  await expect(plate).toHaveCount(1);
  // Rows of data alone do nothing, so they neither light up under the pointer nor press like buttons.
  await first.hover();
  await page.mouse.down();
  await expect(plate).not.toHaveAttribute('data-shown', '');
  await expect(plate).not.toHaveAttribute('data-pressed', '');
  await page.mouse.up();

  await amount.getByRole('button').click();
  await expect(amount).toHaveAttribute('aria-sort', 'ascending');
  await expect(first.locator('td').last()).toHaveText('$95.00');
  await amount.getByRole('button').click();
  await expect(amount).toHaveAttribute('aria-sort', 'descending');
  await expect(first.locator('td').last()).toHaveText('$3,100.00');

  await customer.getByRole('button').click();
  await expect(customer).toHaveAttribute('aria-sort', 'ascending');
  await expect(amount).not.toHaveAttribute('aria-sort');
  await expect(first.locator('td').nth(1)).toHaveText('Asha Rao');
  await expect(table.locator('tbody tr').last().locator('td').nth(1)).toHaveText('Mira Kale');
});

test('table: a column whose cells hold components sorts by the words they show, minus signs and all', async ({
  page,
}) => {
  await openPage(page);
  const table = page.locator('#lines-table');
  const amounts = (): Promise<string[]> => table.locator('tbody td:last-child').allTextContents();
  await table.getByRole('button', { name: 'Amount' }).click();
  expect(await amounts()).toEqual(['-$45.00', '$95.00', '$1,240.00', '$3,100.00']);
  await table.getByRole('button', { name: 'Amount' }).click();
  expect(await amounts()).toEqual(['$3,100.00', '$1,240.00', '$95.00', '-$45.00']);
});

test('alert: the gap after it closes with the fold, not at the end', async ({ page }) => {
  await openPage(page);
  const first = page.locator('#alert-list .cz-alert').first();
  const folding = await first.evaluate((alert) => {
    alert.querySelector<HTMLElement>('.cz-alert-close')?.click();
    return alert
      .getAnimations()
      .filter((animation) => animation.playState === 'running')
      .some((animation) =>
        (animation.effect as KeyframeEffect).getKeyframes().some((frame) => 'marginBottom' in frame),
      );
  });
  expect(folding, 'the margin closes as the alert folds').toBe(true);
  await expect(page.locator('#alert-list .cz-alert')).toHaveCount(3);
  await page.locator('#alert-back').click();
  await expect(page.locator('#alert-list .cz-alert')).toHaveCount(4);
});

test('alert: dismissing folds it away, moves focus on and tells the parent', async ({ page }) => {
  await openPage(page);
  const list = page.locator('#alert-list');
  await expect(list.locator('.cz-alert')).toHaveCount(4);
  await expect(list.getByRole('alert')).toContainText('Card declined');

  await list.getByRole('button', { name: 'Dismiss' }).first().focus();
  await page.keyboard.press('Enter');
  await expect(list.locator('.cz-alert')).toHaveCount(3);
  await expect(page.locator('#alert-value')).toHaveText('New sign-in');
  await expect(list.getByRole('button', { name: 'Dismiss' }).first()).toBeFocused();

  await page.locator('#alert-back').click();
  await expect(list.locator('.cz-alert')).toHaveCount(4);
});

test('progress: the value drives the bar and its ARIA, done at 100; with no value it waits', async ({ page }) => {
  await openPage(page);
  const section = page.locator('#progress');
  const upload = section.getByRole('progressbar', { name: 'Upload' });
  await expect(upload).toHaveAttribute('aria-valuenow', '24');
  await expect(upload).not.toHaveAttribute('data-done');
  await page.locator('#progress-start').click();
  await expect(upload).toHaveAttribute('aria-valuenow', '100');
  await expect(upload).toHaveAttribute('data-done', '');

  const waiting = section.getByRole('progressbar', { name: 'Loading' });
  await expect(waiting).toHaveAttribute('data-indeterminate', '');
  await expect(waiting).not.toHaveAttribute('aria-valuenow');
  await expect(page.locator('#spinner').getByRole('status', { name: 'Loading invoices' })).toHaveCount(1);
});

test('stat: counts up to its value the first time it comes into view', async ({ page }) => {
  await openPage(page);
  const revenue = page.locator('#stat-revenue');
  await revenue.scrollIntoViewIfNeeded();
  await expect(revenue).toHaveAttribute('data-shown', '');
  await expect(revenue.locator('.cz-stat-value')).toHaveText('$48,210');

  const failed = page.locator('#stat-failed');
  await expect(failed.locator('.cz-stat-value')).toHaveText('2.4%');
  await expect(failed.locator('.cz-stat-delta')).toHaveAttribute('data-trend', 'down');
});

test('chat: Enter sends and clears the box, and the send button wakes once there is text', async ({ page }) => {
  await openPage(page);
  const composer = page.locator('#chat-composer');
  const field = composer.getByRole('textbox', { name: 'Message' });
  const send = composer.getByRole('button', { name: 'Send' });
  const messages = page.locator('#chat-log .cz-message');
  await expect(messages).toHaveCount(3);
  await expect(send).toBeDisabled();

  await field.fill('Twelve people');
  await expect(send).toBeEnabled();
  await field.press('Enter');
  await expect(messages).toHaveCount(4);
  await expect(messages.last()).toHaveText('You: Twelve people');
  await expect(page.locator('#chat-value')).toHaveText('Twelve people');
  await expect(field).toHaveValue('');
  await expect(field).toBeFocused();
  await expect(send).toBeDisabled();
  await expect(page.locator('#chat-log .cz-typing')).toHaveCount(1);
  await expect(messages).toHaveCount(5);
});

test('chat: Shift+Enter starts a line, and Enter waits while an input method composes', async ({ page }) => {
  await openPage(page);
  const field = page.locator('#chat-composer textarea');
  await field.fill('One');
  await field.press('Shift+Enter');
  await field.pressSequentially('Two');
  await expect(field).toHaveValue('One\nTwo');

  // The same Enter, sent by script, is left alone while an input method composes and taken once it is done.
  const enter = (isComposing: boolean) =>
    field.evaluate((element, composing) => {
      const key = new KeyboardEvent('keydown', {
        key: 'Enter',
        isComposing: composing,
        bubbles: true,
        cancelable: true,
      });
      element.dispatchEvent(key);
      return key.defaultPrevented;
    }, isComposing);
  const messages = page.locator('#chat-log .cz-message');
  expect(await enter(true)).toBe(false);
  await expect(messages).toHaveCount(3);
  await expect(field).toHaveValue('One\nTwo');
  expect(await enter(false)).toBe(true);
  await expect(messages).toHaveCount(4);
  await expect(messages.last()).toHaveText(/One\s+Two/);
});
