import { expect, test } from '@playwright/test';
import { openPage } from './page.ts';

test('field: the label names the control and the hint describes it; an error marks it invalid until fixed', async ({
  page,
}) => {
  await openPage(page);
  await expect(page.locator('#field').getByLabel('Name', { exact: true })).toHaveAccessibleDescription(
    'As it appears on your card.',
  );
  const email = page.locator('#field').getByLabel('Email', { exact: true });
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await expect(email).toHaveAccessibleDescription('Enter a full email address.');
  await email.fill('asha@example.com');
  await expect(email).not.toHaveAttribute('aria-invalid');
  await expect(email).not.toHaveAttribute('aria-describedby');
  await email.fill('asha');
  await email.press('Enter');
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await expect(email).toHaveAccessibleDescription('Enter a full email address.');
});

test('input: the clear button shows with text, empties the field, tells the parent and puts focus back', async ({
  page,
}) => {
  await openPage(page);
  const search = page.locator('#input').getByLabel('Search', { exact: true });
  const group = search.locator('..');
  await expect(group).toHaveAttribute('data-empty', '');
  await search.fill('roadmap');
  await expect(page.locator('#input-value')).toHaveText('roadmap');
  await expect(group).not.toHaveAttribute('data-empty');
  await page.locator('#input').getByRole('button', { name: 'Clear search' }).click();
  await expect(search).toHaveValue('');
  await expect(search).toBeFocused();
  await expect(page.locator('#input-value')).toHaveText('');
  await expect(group).toHaveAttribute('data-empty', '');

  // An input that keeps its own text clears the same way.
  const tag = page.locator('#input').getByLabel('Tag', { exact: true });
  await expect(tag.locator('..')).not.toHaveAttribute('data-empty');
  await page.locator('#input').getByRole('button', { name: 'Clear tag' }).click();
  await expect(tag).toHaveValue('');
  await expect(tag).toBeFocused();
  await expect(tag.locator('..')).toHaveAttribute('data-empty', '');
});

test('select: choosing an option tells the parent', async ({ page }) => {
  await openPage(page);
  const country = page.getByLabel('Country', { exact: true });
  await expect(country).toHaveValue('us');
  await country.selectOption({ label: 'Japan' });
  await expect(country).toHaveValue('jp');
  await expect(page.locator('#select-value')).toHaveText('jp');
});

test('checkbox: a click checks it and tells the parent; select all is mixed while only some are checked', async ({
  page,
}) => {
  await openPage(page);
  const all = page.locator('#select-all');
  const mixed = (): Promise<boolean> => all.evaluate((input: HTMLInputElement) => input.indeterminate);
  expect(await mixed()).toBe(true);
  const shipping = page.getByRole('checkbox', { name: 'Text me when an order ships' });
  await shipping.click();
  await expect(shipping).toBeChecked();
  await expect(page.locator('#checkbox-value')).toHaveText('receipts, shipping');
  await expect(all).toBeChecked();
  expect(await mixed()).toBe(false);
  await all.click();
  await expect(all).not.toBeChecked();
  await expect(shipping).not.toBeChecked();
  await expect(page.locator('#checkbox-value')).toHaveText('');
});

test('radio group: a click or an arrow key chooses one radio and tells the parent', async ({ page }) => {
  await openPage(page);
  const group = page.getByRole('group', { name: 'Delivery' });
  const express = group.getByRole('radio', { name: 'Express' });
  await express.click();
  await expect(express).toBeChecked();
  await expect(group.getByRole('radio', { name: 'Standard' })).not.toBeChecked();
  await expect(page.locator('#radio-group-value')).toHaveText('express');
  await express.focus();
  await page.keyboard.press('ArrowDown');
  const pickup = group.getByRole('radio', { name: 'Pick up in store' });
  await expect(pickup).toBeChecked();
  await expect(pickup).toBeFocused();
  await expect(page.locator('#radio-group-value')).toHaveText('pickup');
});

test('switch: a click or Space turns it on or off and tells the parent', async ({ page }) => {
  await openPage(page);
  const tiles = page.getByRole('switch', { name: 'Dark map tiles' });
  await expect(tiles).toBeChecked();
  await tiles.click();
  await expect(tiles).not.toBeChecked();
  await expect(page.locator('#switch-value')).toHaveText('off');
  await tiles.focus();
  await page.keyboard.press('Space');
  await expect(tiles).toBeChecked();
  await expect(page.locator('#switch-value')).toHaveText('on');
  await expect(page.getByRole('switch', { name: 'Beta features' })).toBeDisabled();
});

test('slider: keys move it, the bubble and the fill follow, and the parent hears', async ({ page }) => {
  await openPage(page);
  const volume = page.getByRole('slider', { name: 'Volume' });
  const wrap = volume.locator('..');
  await volume.focus();
  await page.keyboard.press('ArrowRight');
  await expect(wrap).toHaveAttribute('data-active', '');
  await expect(volume).toHaveValue('61');
  await expect(page.locator('#slider-value')).toHaveText('61');
  await expect(wrap.locator('.cz-slider-bubble')).toHaveText('61');
  expect(await wrap.evaluate((element) => element.style.getPropertyValue('--cz-value'))).toBe('0.61');
  // The bubble sinks again a moment after the last key.
  await expect(wrap).not.toHaveAttribute('data-active');
});

test('form reset: values the components keep go back to their defaults', async ({ page }) => {
  await openPage(page);

  // The text comes back, and the clear button with it.
  const tag = page.getByLabel('Tag', { exact: true });
  await page.getByRole('button', { name: 'Clear tag' }).click();
  await expect(tag.locator('..')).toHaveAttribute('data-empty', '');
  await page.getByRole('button', { name: 'Reset tag' }).click();
  await expect(tag).toHaveValue('design');
  await expect(tag.locator('..')).not.toHaveAttribute('data-empty');

  // A native reset picks the first option; the select puts its own default back, changed or not.
  const currency = page.getByLabel('Currency', { exact: true });
  await currency.selectOption('inr');
  await page.getByRole('button', { name: 'Reset currency' }).click();
  await expect(currency).toHaveValue('eur');
  await page.getByRole('button', { name: 'Reset currency' }).click();
  await expect(currency).toHaveValue('eur');

  // The value comes back with its bubble and fill.
  const guests = page.getByRole('slider', { name: 'Guests' });
  await guests.focus();
  await page.keyboard.press('End');
  await expect(guests).toHaveValue('12');
  await page.getByRole('button', { name: 'Reset guests' }).click();
  await expect(guests).toHaveValue('4');
  await expect(guests.locator('..').locator('.cz-slider-bubble')).toHaveText('4');
});
