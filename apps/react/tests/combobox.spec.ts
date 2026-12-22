import { expect, test } from '@playwright/test';
import { openPage, said } from './page.ts';

// The React combobox and chip input: ids for values in any script, a value that goes with the form and stays in step
// with the words, the keys, disabled options, the option the keys are on, and what a chip input sends and says.

test('combobox: options with values in any script each get their own id', async ({ page }) => {
  await openPage(page);
  const input = page.locator('#combobox-station');
  await input.focus();
  await page.keyboard.press('ArrowDown');
  const ids = await page
    .getByRole('listbox', { name: 'Station' })
    .getByRole('option')
    .evaluateAll((all) => all.map((option) => option.id));
  expect(ids).toHaveLength(4);
  expect(new Set(ids).size).toBe(4);
});

test('combobox: inside a Field, the label names the field and its list', async ({ page }) => {
  await openPage(page);
  const input = page.getByRole('combobox', { name: 'Office' });
  await input.focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('listbox', { name: 'Office' })).toBeVisible();
  await expect(page.getByRole('listbox', { name: 'Office' }).getByRole('option')).toHaveCount(3);
});

test('combobox: the value goes with the form in a hidden input, in step with the words, and required asks for one', async ({
  page,
}) => {
  await openPage(page);
  const form = page.locator('#combobox-station-form');
  const input = page.locator('#combobox-station');
  const send = form.getByRole('button', { name: 'Send' });
  // Words that name no option do not count: the form is held back.
  await input.fill('Osa');
  await send.click();
  await expect(input).toHaveValue('');
  await expect(page.locator('#combobox-station-sent')).toHaveText('');
  expect(await form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(false);
  // A whole name is that option, and the form sends its value, not its words.
  await input.fill('osaka');
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('Osaka');
  await send.click();
  await expect(page.locator('#combobox-station-sent')).toHaveText('大阪');
  // Half a name, then away: the chosen option's words come back.
  await input.fill('Nag');
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('Osaka');
});

test('combobox: a value whose options come later shows once they come, and a blur before then keeps it', async ({
  page,
}) => {
  await openPage(page);
  const input = page.locator('#home-city');
  const value = input.locator('xpath=..').locator('input[type="hidden"]');
  await expect(input).toHaveValue('');
  await input.focus();
  await page.keyboard.press('Tab');
  await expect(value).toHaveValue('lisbon');
  await page.locator('#combobox-late-load').click();
  await expect(input).toHaveValue('Lisbon');
  await input.focus();
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('Lisbon');
  await expect(value).toHaveValue('lisbon');
  await expect(page.locator('#combobox-late-asked')).toHaveText('');
});

test('combobox: Arrow Up opens on the last option, the keys skip a disabled one, a click refuses it, and the keys show focus', async ({
  page,
}) => {
  await openPage(page);
  const input = page.locator('#combobox-station');
  const list = page.getByRole('listbox', { name: 'Station' });
  const inHand = (): Promise<string | null | undefined> =>
    input.evaluate(
      (element) => document.getElementById(element.getAttribute('aria-activedescendant') ?? '')?.textContent,
    );
  await input.focus();
  await page.keyboard.press('ArrowUp');
  await expect.poll(inHand).toBe('Nagoya');
  await expect(list.locator('[data-active]')).toHaveText(['Nagoya']);
  await page.keyboard.press('ArrowUp');
  await expect.poll(inHand).toBe('Osaka');
  // A pointer that clicks it anyway, as the keys would never reach it.
  await list.getByRole('option', { name: 'Kyoto' }).click({ force: true });
  await expect(input).toHaveValue('');
  await expect(list.getByRole('option', { name: 'Kyoto' })).toHaveAttribute('aria-selected', 'false');
  // The pointer puts an option in hand with the plate alone.
  await list.getByRole('option', { name: 'Tokyo' }).hover();
  await expect.poll(inHand).toBe('Tokyo');
  await expect(list.locator('[data-active]')).toHaveCount(0);
});

test('chip input: its values go with the form it names, not while it is disabled, and each chip that comes or goes is said', async ({
  page,
}) => {
  await openPage(page);
  const form = page.locator('#chip-input-form');
  const sent = (): Promise<string[]> =>
    form.evaluate((element) =>
      [...new FormData(element as HTMLFormElement)].map(([name, value]) => `${name}=${String(value)}`),
    );
  expect(await sent()).toEqual(['tags=New York', 'tags=Pune', 'more=Zurich']);
  await page.locator('#chip-input-emails').fill('kai@example.com,');
  await expect(said(page)).toContainText('kai@example.com added');
  await page.getByRole('button', { name: 'Remove ada@example.com' }).click();
  await expect(said(page)).toContainText('ada@example.com removed');
});

test('chip input: a read-only one keeps its chips, whatever Backspace, a remove button or a paste asks', async ({
  page,
}) => {
  await openPage(page);
  const input = page.locator('#chip-input-read');
  const items = input.locator('xpath=..').locator('.cz-chip-input-item:not([data-leaving])');
  const remove = page.getByRole('button', { name: 'Remove team Design' });
  await expect(remove).toBeDisabled();
  // Backspace as the field hears it: a read-only field is not editable, so some engines take a real press as Back.
  await input.dispatchEvent('keydown', { key: 'Backspace' });
  // Pasted as the clipboard would, in either engine.
  await input.evaluate((element) => {
    const data = new DataTransfer();
    data.setData('text/plain', 'Sales, Support');
    const event = new Event('paste', { bubbles: true, cancelable: true });
    Object.defineProperty(event, 'clipboardData', { value: data });
    element.dispatchEvent(event);
  });
  await remove.dispatchEvent('click');
  await expect(items).toHaveText(['Design', 'Research']);
});

test('combobox: it opens on every option with the chosen one in hand, and with its filter off shows what the page brings', async ({
  page,
}) => {
  await openPage(page);
  // The chosen option's own words are no search.
  const fruit = page.locator('#combobox-fruit');
  await expect(fruit).toHaveValue('Mango');
  await fruit.focus();
  await page.keyboard.press('ArrowDown');
  const fruits = page.getByRole('listbox', { name: 'Fruit' });
  await expect(fruits.getByRole('option')).toHaveCount(5);
  await expect(fruits.locator('[data-active]')).toHaveText(['Mango']);
  await page.keyboard.press('Escape');

  const airport = page.locator('#airport');
  const airports = page.getByRole('listbox', { name: 'Airport' }).getByRole('option');
  await airport.fill('any words');
  await expect(airports).toHaveCount(3);
  await airport.fill('capital');
  await expect(airports).toHaveText(['Lima']);
  await page.keyboard.press('Enter');
  await expect(airport).toHaveValue('Lima');
});
