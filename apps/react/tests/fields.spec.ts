import { expect, type Locator, test } from '@playwright/test';
import { openPage } from './page.ts';

/** True once the plate in a segmented control rests on the label with this text. */
const plateOn = (group: Locator, text: string): Promise<boolean> =>
  group.evaluate((root, label) => {
    const plate = root.querySelector(':scope > .cz-glide')?.getBoundingClientRect();
    const item = [...root.querySelectorAll('label')].find((each) => each.textContent === label);
    const box = item?.getBoundingClientRect();
    return !!plate && !!box && Math.abs(plate.left - box.left) < 1 && Math.abs(plate.width - box.width) < 1;
  }, text);

test('segmented: a click or an arrow key chooses, the plate follows and the parent hears it', async ({ page }) => {
  await openPage(page);
  const group = page.locator('#segmented-controlled');
  await expect(group.getByRole('radio', { name: 'Week' })).toBeChecked();
  await group.getByText('Month').click();
  await expect(group.getByRole('radio', { name: 'Month' })).toBeChecked();
  await expect(group.getByRole('radio', { name: 'Week' })).not.toBeChecked();
  await expect(page.locator('#segmented-value')).toHaveText('month');
  await group.getByRole('radio', { name: 'Month' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(group.getByRole('radio', { name: 'Year' })).toBeChecked();
  await expect(page.locator('#segmented-value')).toHaveText('year');
  await expect.poll(() => plateOn(group, 'Year')).toBe(true);
});

test('segmented: a form reset puts back the choice it keeps, and its plate', async ({ page }) => {
  await openPage(page);
  const form = page.locator('#segmented-form');
  const group = form.locator('.cz-segmented');
  await group.getByText('Board').click();
  await expect(page.locator('#segmented-layout')).toHaveText('board');
  await form.getByRole('button', { name: 'Reset' }).click();
  await expect(group.getByRole('radio', { name: 'List' })).toBeChecked();
  await expect(page.locator('#segmented-layout')).toHaveText('list');
  await expect.poll(() => plateOn(group, 'List')).toBe(true);
});

test('combobox: typing opens and filters the list, inks the match, and Enter chooses', async ({ page }) => {
  await openPage(page);
  const input = page.locator('#combobox-city');
  await input.fill('pu');
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  const list = page.getByRole('listbox', { name: 'City' });
  await expect(list.getByRole('option')).toHaveText(['Pune']);
  await expect(list.locator('mark')).toHaveText(['Pu']);
  const pune = list.getByRole('option', { name: 'Pune' });
  await expect(input).toHaveAttribute('aria-activedescendant', (await pune.getAttribute('id')) ?? '');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('Pune');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(input).not.toHaveAttribute('aria-activedescendant');
  await expect(page.locator('#combobox-value')).toHaveText('pune');
  await expect(page.locator('#combobox [role="option"][data-value="pune"]')).toHaveAttribute('aria-selected', 'true');
});

test('combobox: arrow keys move through the options, Escape closes then clears, an input method Enter does not choose', async ({
  page,
}) => {
  await openPage(page);
  const input = page.locator('#combobox-city');
  const options = page.getByRole('listbox', { name: 'City' }).getByRole('option');
  const inHand = async (index: number): Promise<void> => {
    await expect(input).toHaveAttribute('aria-activedescendant', (await options.nth(index).getAttribute('id')) ?? '');
  };
  await input.focus();
  await page.keyboard.press('ArrowDown');
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(options).toHaveCount(10);
  await inHand(0);
  await page.keyboard.press('ArrowDown');
  await inHand(1);
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowUp');
  await inHand(9);
  // The Enter that commits composed text (Japanese, Chinese, Korean) leaves the list as it is.
  await input.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#combobox-value')).toHaveText('');
  await page.keyboard.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(input).not.toHaveAttribute('aria-activedescendant');
  await input.fill('zu');
  await page.keyboard.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(input).toHaveValue('zu');
  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('');
});

test('combobox: the toggle opens the list, the pointer puts an option in hand, a click chooses, a form reset puts back the default', async ({
  page,
}) => {
  await openPage(page);
  const form = page.locator('#combobox-form');
  const input = page.locator('#combobox-fruit');
  await expect(input).toHaveValue('Mango');
  await input.focus();
  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('');
  await form.locator('.cz-combobox-toggle').click();
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(input).toBeFocused();
  const list = page.getByRole('listbox', { name: 'Fruit' });
  await expect(list.getByRole('option')).toHaveCount(5);
  const kiwi = list.getByRole('option', { name: 'Kiwi' });
  await kiwi.hover();
  await expect(input).toHaveAttribute('aria-activedescendant', (await kiwi.getAttribute('id')) ?? '');
  await kiwi.click();
  await expect(input).toHaveValue('Kiwi');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await form.getByRole('button', { name: 'Reset' }).click();
  await expect(input).toHaveValue('Mango');
  await expect(form.locator('[role="option"][data-value="mango"]')).toHaveAttribute('aria-selected', 'true');
});

test('number field: steppers and arrow keys step, Shift steps by ten, and a limit rests the stepper and shakes', async ({
  page,
}) => {
  await openPage(page);
  const seats = page.locator('#number-field-seats');
  const field = seats.locator('..');
  await field.locator('[data-step="up"]').click();
  await expect(seats).toHaveValue('4');
  await expect(page.locator('#number-field-value')).toHaveText('4');
  await seats.focus();
  await page.keyboard.press('ArrowDown');
  await expect(seats).toHaveValue('3');
  await page.keyboard.press('Shift+ArrowUp');
  await expect(seats).toHaveValue('13');
  await page.keyboard.press('Shift+ArrowUp');
  await expect(seats).toHaveValue('20');
  await expect(page.locator('#number-field-value')).toHaveText('20');
  await expect(field.locator('[data-step="up"]')).toBeDisabled();
  // One more step up is refused: the field shakes, read in the same task as the key.
  const shakes = await seats.evaluate((input) => {
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }));
    const running = input.parentElement?.getAnimations() ?? [];
    return running.filter((animation) => !('transitionProperty' in animation)).length;
  });
  expect(shakes).toBeGreaterThan(0);
  await expect(seats).toHaveValue('20');
});

test('number field: a typed value out of range is pulled back in on leaving, and a form reset puts back its own value', async ({
  page,
}) => {
  await openPage(page);
  const seats = page.locator('#number-field-seats');
  await seats.fill('50');
  await seats.blur();
  await expect(seats).toHaveValue('20');
  await expect(page.locator('#number-field-value')).toHaveText('20');
  const hours = page.locator('#number-field-hours');
  await hours.focus();
  await page.keyboard.press('ArrowUp');
  await expect(hours).toHaveValue('8.0');
  await page.locator('#number-field-form').getByRole('button', { name: 'Reset' }).click();
  await expect(hours).toHaveValue('7.5');
});

test('code input: a wrong code shakes and clears, the right one turns green, and each is reported once', async ({
  page,
}) => {
  await openPage(page);
  const output = page.locator('#code-input-value');
  // The saved code is full from the start, and that is not reported.
  await expect(page.locator('#code-input-saved').locator('..').locator('.cz-code-cell > span')).toHaveCount(6);
  await expect(output).toHaveText('');
  const input = page.locator('#code-input-otp');
  const code = input.locator('..');
  await input.click();
  await page.keyboard.type('123456');
  await expect(code).toHaveAttribute('data-state', 'error');
  await expect(code.locator('.cz-code-cell > span')).toHaveCount(0);
  await expect(code).not.toHaveAttribute('data-state');
  await page.keyboard.insertText('246810');
  await expect(code).toHaveAttribute('data-state', 'done');
  await expect(code.locator('.cz-code-cell > span')).toHaveCount(6);
  await expect(output).toHaveText('123456 246810');
});

test('code input: a form reset puts back the code from the start without reporting it', async ({ page }) => {
  await openPage(page);
  const input = page.locator('#code-input-saved');
  const glyphs = input.locator('..').locator('.cz-code-cell > span');
  await input.click();
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Backspace');
  await expect(glyphs).toHaveCount(4);
  await page.locator('#code-input-form').getByRole('button', { name: 'Reset' }).click();
  await expect(glyphs).toHaveCount(6);
  await expect(page.locator('#code-input-value')).toHaveText('');
});
