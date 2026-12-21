import { expect, type Page, test } from '@playwright/test';
import { openPage } from './page.ts';

// The React form parts outside the select family: the words they take from the page, the states they once got
// wrong, and what they say to a screen reader.

/** What the page's one polite announcer says now. */
const heard = (page: Page): Promise<string> =>
  page.evaluate(() =>
    [...document.querySelectorAll('[aria-live="polite"][aria-atomic="true"].cz-sr')]
      .map((region) => region.textContent ?? '')
      .join(' '),
  );

test('number field: the steppers are named in the words the page gives', async ({ page }) => {
  await openPage(page);
  const field = page.locator('#number-field-seats').locator('..');
  await expect(field.locator('[data-step="down"]')).toHaveAccessibleName('Fewer seats');
  await expect(field.locator('[data-step="up"]')).toHaveAccessibleName('More seats');
});

test('number field: a read-only one keeps its value under the keys, and its steppers rest', async ({ page }) => {
  await openPage(page);
  const locked = page.locator('#number-field-locked');
  await locked.focus();
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Shift+ArrowDown');
  await expect(locked).toHaveValue('4');
  await expect(locked.locator('..').locator('[data-step="up"]')).toBeDisabled();
  await expect(locked.locator('..').locator('[data-step="down"]')).toBeDisabled();
});

test('number field: emptied, it stays empty on leaving and reports nothing; a number from the parent shows again', async ({
  page,
}) => {
  await openPage(page);
  const seats = page.locator('#number-field-seats');
  await seats.fill('');
  await seats.blur();
  await expect(seats).toHaveValue('');
  await expect(page.locator('#number-field-value')).toHaveText('3');
  await seats.locator('..').locator('[data-step="up"]').click();
  await expect(seats).toHaveValue('1');
  await expect(page.locator('#number-field-value')).toHaveText('1');
});

test('field: an error that opens later is said to a screen reader', async ({ page }) => {
  await openPage(page);
  const email = page.getByRole('textbox', { name: 'Email' });
  await email.fill('asha@example.com');
  await expect(email).not.toHaveAttribute('aria-invalid', 'true');
  await email.fill('asha@');
  await email.blur();
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await expect.poll(() => heard(page)).toContain('Enter a full email address.');
});

test('code input: a wrong code marks its input invalid and says so in the words given, until it clears', async ({
  page,
}) => {
  await openPage(page);
  const input = page.locator('#code-input-otp');
  await input.click();
  await page.keyboard.type('123456');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect.poll(() => heard(page)).toContain('That code is not right. Try again.');
  await expect(input).toHaveValue('');
  await expect(input).not.toHaveAttribute('aria-invalid', 'true');
});
