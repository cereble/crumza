import { expect, test } from '@playwright/test';
import { openPage } from './page.ts';

test('button: busy says so and shows a spinner, then done draws a check, then it goes back', async ({ page }) => {
  await openPage(page);
  const save = page.locator('#save');
  await save.click();
  await expect(save).toHaveAttribute('data-state', 'busy');
  await expect(save).toHaveAttribute('aria-busy', 'true');
  await expect(save).toHaveAttribute('data-state', 'done');
  await expect(save).toHaveText('Saved');
  await expect(save).not.toHaveAttribute('data-state');
  await expect(save).not.toHaveAttribute('aria-busy');
});

test("link: an anchor with the link's look, or the router's link in its place", async ({ page }) => {
  await openPage(page);
  const links = page.locator('#link .cz-link');
  await expect(links).toHaveCount(2);
  await expect(links.first()).toHaveAttribute('href', '#pricing');
  await expect(links.last()).toHaveAttribute('data-router', '');
  await expect(links.last()).toHaveAttribute('href', '#contact');
});

test('chip: a click turns it on and tells the parent; All clears the rest', async ({ page }) => {
  await openPage(page);
  const chips = page.locator('#chip-filters');
  const all = chips.getByRole('button', { name: 'All', exact: true });
  const open = chips.getByRole('button', { name: 'Open', exact: true });
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await open.click();
  await expect(open).toHaveAttribute('aria-pressed', 'true');
  await expect(all).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#chip-value')).toHaveText('Open');
  await all.click();
  await expect(open).toHaveAttribute('aria-pressed', 'false');
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#chip-value')).toHaveText('all');
});

test('chip: its fill grows from where the pointer pressed, or from the centre after a key', async ({ page }) => {
  await openPage(page);
  const chip = page.locator('#chip-own');
  const origin = () => chip.evaluate((element) => element.style.getPropertyValue('--cz-cx'));
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await chip.click({ position: { x: 6, y: 6 } });
  await expect(chip).toHaveAttribute('aria-pressed', 'false');
  expect(await origin()).not.toBe('');
  await chip.focus();
  await page.keyboard.press('Space');
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  expect(await origin()).toBe('');
});

test('toolbar: one plate and one tooltip, shared by every button', async ({ page }) => {
  await openPage(page);
  const plate = page.locator('#toolbar-demo > .cz-glide');
  const tip = page.locator('#toolbar-demo > .cz-tip');
  await expect(plate).toHaveCount(1);
  await expect(tip).toHaveCount(1);
  await page.locator('#toolbar-demo').getByRole('button', { name: 'Search' }).hover();
  await expect(plate).toHaveAttribute('data-shown', '');
  await expect(tip).toHaveAttribute('data-shown', '');
  await expect(tip).toHaveText('Search');
  await page.locator('#toolbar-demo').getByRole('button', { name: 'More' }).hover();
  await expect(tip).toHaveText('More actions');
});

test('tooltip: a tip that says more than the name describes its item, keyboard focus brings it at once, Escape hides it', async ({
  page,
  browserName,
}) => {
  await openPage(page);
  const group = page.locator('#tooltip-group');
  const tip = page.locator('#tooltip-group > .cz-tip');
  const like = group.getByRole('button', { name: 'Like' });
  const share = group.getByRole('button', { name: 'Share' });
  await like.hover();
  await expect(tip).toHaveAttribute('data-shown', '');
  await expect(tip).toHaveText('Like');
  // This tip only repeats the button's name, so it is not tied to it: a screen reader would say Like twice.
  await expect(like).not.toHaveAttribute('aria-describedby');
  await page.keyboard.press('Escape');
  await expect(tip).not.toHaveAttribute('data-shown');

  await like.focus();
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(share).toBeFocused();
  await expect(tip).toHaveAttribute('data-shown', '');
  await expect(tip).toHaveText('Share with a link');
  // This one says more than the name, so it describes the button while it shows, and lets go once hidden.
  const id = (await tip.getAttribute('id')) ?? '';
  expect(id).not.toBe('');
  await expect(share).toHaveAttribute('aria-describedby', id);
  await page.keyboard.press('Escape');
  await expect(tip).not.toHaveAttribute('data-shown');
  await expect(share).not.toHaveAttribute('aria-describedby');
});

test('theme toggle: a press switches the page, and every toggle follows its mode', async ({ page }) => {
  await openPage(page);
  const own = page.locator('#theme-toggle-own');
  await expect(own).toHaveAttribute('aria-pressed', 'false');
  await own.click();
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
  await expect(own).toHaveAttribute('aria-pressed', 'true');
  await own.click();
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'light');
  await expect(own).toHaveAttribute('aria-pressed', 'false');
});

test('theme toggle: a parent that keeps the state is told, and the page follows it', async ({ page }) => {
  await openPage(page);
  const kept = page.locator('#theme-toggle-kept');
  await kept.click();
  await expect(page.locator('#theme-toggle-value')).toHaveText('dark');
  await expect(kept).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
  await expect(page.locator('#theme-toggle-own')).toHaveAttribute('aria-pressed', 'true');
  await kept.click();
  await expect(page.locator('#theme-toggle-value')).toHaveText('light');
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'light');
});

test('copy: a click puts the value on the clipboard, shows the tick and says so, then settles', async ({ page }) => {
  await page.addInitScript(() => {
    const copied: string[] = [];
    Object.defineProperty(window, 'copied', { value: copied });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (text: string) => void copied.push(text) },
    });
  });
  await openPage(page);
  const copy = page.locator('#copy-url');
  await expect(copy).toHaveAccessibleName('Copy https://example.com/mcp');
  await copy.click();
  await expect(copy).toHaveAttribute('data-copied', '');
  await expect(copy.locator('[aria-live]')).toHaveText('Copied');
  await expect(page.locator('#copy-value')).toHaveText('https://example.com/mcp');
  await expect(copy).not.toHaveAttribute('data-copied', { timeout: 3000 });
  await expect(copy.locator('[aria-live]')).toHaveText('');

  // A value and a label of its own replace the text it shows and the word it says.
  const command = page.locator('#copy-command');
  await command.click();
  await expect(command.locator('[aria-live]')).toHaveText('Command copied');
  await expect(page.locator('#copy-value')).toHaveText('npx crumza add copy');
  expect(await page.evaluate(() => (window as unknown as { copied: string[] }).copied)).toEqual([
    'https://example.com/mcp',
    'npx crumza add copy',
  ]);
});
