import { expect, type Locator, type Page, test } from '@playwright/test';
import { keysKeepTheirOption, openPage, said } from './page.ts';

/** The list a trigger opens. */
const listOf = async (page: Page, trigger: Locator): Promise<Locator> =>
  page.locator(`[id="${await trigger.getAttribute('aria-controls')}"]`);

test('select: the pointer and the keys choose and tell the parent, and the field names it with its words', async ({
  page,
}) => {
  await openPage(page);
  // Found by its name, its label and its words, then held by its id while the words change.
  const named = page.getByRole('combobox', { name: 'Country India' });
  const country = page.locator(`[id="${await named.getAttribute('id')}"]`);
  await expect(country).toHaveAttribute('aria-expanded', 'false');
  await country.click();
  await expect(country).toHaveAttribute('aria-expanded', 'true');
  await (await listOf(page, country)).getByRole('option', { name: 'Japan' }).click();
  await expect(page.locator('#select-value')).toHaveText('jp');
  await expect(country).toHaveAccessibleName('Country Japan');
  await expect(country).toHaveAttribute('aria-expanded', 'false');
  await expect(country).toBeFocused();
  // Arrow Down opens on the chosen option, the next one moves on, and Enter chooses it.
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('#select-value')).toHaveText('ke');
  await expect(country).toBeFocused();
});

test('a mouse at rest takes no option from the keys, in a select, a combobox or the command palette', async ({
  page,
}) => {
  await openPage(page);
  const country = page.locator(
    `[id="${await page.getByRole('combobox', { name: 'Country India' }).getAttribute('id')}"]`,
  );
  await country.click();
  await keysKeepTheirOption(country, (await listOf(page, country)).getByRole('option'));
  await page.keyboard.press('Escape');
  const station = page.locator('#combobox-station');
  await station.focus();
  await page.keyboard.press('ArrowDown');
  await keysKeepTheirOption(station, page.getByRole('listbox', { name: 'Station' }).getByRole('option'));
  await page.keyboard.press('Escape');
  await page.keyboard.press('ControlOrMeta+k');
  const palette = page.locator('#command-palette');
  await keysKeepTheirOption(palette.getByRole('combobox', { name: 'Search' }), palette.getByRole('option'));
});

test('select: a search filters and Enter chooses; the form takes the values and a reset puts the first ones back', async ({
  page,
}) => {
  await openPage(page);
  const form = page.locator('#select-form');
  const named = page.getByRole('combobox', { name: 'Time zone Choose a time zone' });
  const zone = page.locator(`[id="${await named.getAttribute('id')}"]`);
  await zone.click();
  const search = page.getByRole('combobox', { name: 'Search time zones' });
  await expect(search).toBeFocused();
  await search.pressSequentially('zur');
  await expect((await listOf(page, zone)).locator('[role="option"]:not([hidden])')).toHaveText(['Zurich']);
  await page.keyboard.press('Enter');
  await expect(zone).toHaveAccessibleName('Time zone Zurich');
  await expect(zone).toBeFocused();
  await form.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#select-sent')).toHaveText('zone=europe-zurich plan=team');
  await form.getByRole('button', { name: 'Reset' }).click();
  await expect(zone).toHaveAccessibleName('Time zone Choose a time zone');
  await form.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#select-sent')).toHaveText('zone= plan=team');
  // The plan is required; a reset that brings back its first choice keeps the form valid.
  await form.getByRole('button', { name: 'Reset' }).click();
  await expect.poll(() => form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(true);
});

test('select: one that keeps its own choice takes the first option once options come, without telling the parent', async ({
  page,
}) => {
  await openPage(page);
  const form = page.locator('#select-late-form');
  const trigger = form.locator('.cz-select-trigger');
  await form.getByRole('button', { name: 'Send plan' }).click();
  await expect(page.locator('#select-late-sent')).toHaveText('late=');
  await page.locator('#select-late-load').click();
  await expect(trigger).toHaveAccessibleName('Late plan Free');
  await form.getByRole('button', { name: 'Send plan' }).click();
  await expect(page.locator('#select-late-sent')).toHaveText('late=free');
  await expect(page.locator('#select-late-asked')).toHaveText('');
});

test('multi select: options toggle while the list stays open, chips come and go, Backspace takes the last off, and the form takes them', async ({
  page,
}) => {
  await openPage(page);
  const labels = page.getByRole('combobox', { name: /^Labels/ });
  await labels.click();
  await (await listOf(page, labels)).getByRole('option', { name: 'Bug' }).click();
  await expect(labels).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#multi-select-value')).toHaveText('design research bug');
  await expect(labels.locator('xpath=..').locator('.cz-chip-input-item:not([data-leaving])')).toHaveText([
    'Design',
    'Research',
    'Bug',
  ]);
  await page.keyboard.press('Escape');
  await expect(labels).toBeFocused();
  await expect(labels).toHaveAccessibleName('Labels 3 chosen');
  // The count is said in the page's one status region, which says changes made close together at once: the last is
  // the count now.
  await expect(said(page)).toHaveText(/(^| )3 chosen$/);
  await page.keyboard.press('Backspace');
  await expect(page.locator('#multi-select-value')).toHaveText('design research');
  await page.getByRole('button', { name: 'Remove Design' }).click();
  await expect(page.locator('#multi-select-value')).toHaveText('research');

  // A select that keeps its own values sends one per chip, and a reset brings the first ones back.
  const form = page.locator('#multi-select-form');
  const reviewers = page.getByRole('combobox', { name: /^Reviewers/ });
  await reviewers.click();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Space');
  await page.keyboard.press('Escape');
  await form.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#multi-select-sent')).toHaveText('reviewers=asha reviewers=dev');
  await form.getByRole('button', { name: 'Reset' }).click();
  await form.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#multi-select-sent')).toHaveText('reviewers=asha');
});

test('native select: choosing an option tells the parent, and a form reset puts its own default back', async ({
  page,
}) => {
  await openPage(page);
  const language = page.getByLabel('Language', { exact: true });
  await expect(language).toHaveValue('en');
  await language.selectOption({ label: 'Japanese' });
  await expect(page.locator('#native-select-value')).toHaveText('ja');
  // A native reset picks the first option; the select puts its own default back, changed or not.
  const currency = page.getByLabel('Currency', { exact: true });
  await currency.selectOption('inr');
  await page.getByRole('button', { name: 'Reset currency' }).click();
  await expect(currency).toHaveValue('eur');
  await page.getByRole('button', { name: 'Reset currency' }).click();
  await expect(currency).toHaveValue('eur');
});

test('multi select: Tab reaches Select all and Clear while the list stays open, and Escape there closes it', async ({
  page,
  browserName,
}) => {
  // WebKit, as Safari, takes Tab past buttons unless Option is held.
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await openPage(page);
  const labels = page.getByRole('combobox', { name: /^Labels/ });
  // The select's own actions, apart from any other button of the same name on the page.
  const actions = page.locator('.cz-select-actions');
  await labels.click();
  await expect(page.getByRole('combobox', { name: 'Search', exact: true })).toBeFocused();
  await page.keyboard.press(tab);
  await expect(actions.getByRole('button', { name: 'Select all', exact: true })).toBeFocused();
  await expect(labels).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Enter');
  await expect(page.locator('#multi-select-value')).toHaveText('design research bug docs feature security');
  await page.keyboard.press(tab);
  await expect(actions.getByRole('button', { name: 'Clear', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(labels).toHaveAttribute('aria-expanded', 'false');
  await expect(labels).toBeFocused();
});
