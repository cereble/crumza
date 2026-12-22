import { expect, type Locator, test } from '@playwright/test';
import { holdsStill, keysKeepTheirOption, motionEnds, openDocs, said } from './page.ts';

test.beforeEach(async ({ page }) => {
  await openDocs(page);
  await page.locator('#select').scrollIntoViewIfNeeded();
});

/** The words of the option a trigger or a search field has in hand. */
const inHand = (holder: Locator): Promise<string | null | undefined> =>
  holder.evaluate(
    (element) => document.getElementById(element.getAttribute('aria-activedescendant') ?? '')?.textContent,
  );

/** What a form would send, as name=value pairs in order. */
const sent = (form: Locator): Promise<string[]> =>
  form.evaluate((element) => [...new FormData(element as HTMLFormElement)].map(([name, value]) => `${name}=${value}`));

test('a select opens on the chosen option; the pointer and the keys choose, and it says so', async ({ page }) => {
  const trigger = page.locator('#country-trigger');
  const list = page.locator('#country-list');
  await page.evaluate(() => {
    const changes: string[] = [];
    Object.assign(window, { changes });
    document.querySelector('#select .cz-select')?.addEventListener('cz:change', (event) => {
      changes.push((event as CustomEvent<{ value: string }>).detail.value);
    });
  });
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(list).toBeVisible();
  await expect.poll(() => inHand(trigger)).toBe('India');
  await list.getByRole('option', { name: 'Japan' }).click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(list).toBeHidden();
  await expect(page.locator('#country-value')).toHaveText('Japan');
  await expect(list.locator('[data-value="jp"]')).toHaveAttribute('aria-selected', 'true');
  await expect(list.locator('[data-value="in"]')).toHaveAttribute('aria-selected', 'false');
  await expect(trigger).toBeFocused();

  // Arrow Down opens on the chosen option, the next one moves on, and Enter chooses it.
  await page.keyboard.press('ArrowDown');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(() => inHand(trigger)).toBe('Japan');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#country-value')).toHaveText('Kenya');
  await expect(page.locator('#select-form input[name="country"]')).toHaveValue('ke');
  expect(await page.evaluate(() => (window as unknown as { changes: string[] }).changes)).toEqual(['jp', 'ke']);
});

test('a mouse at rest takes no option from the keys, in a select, a combobox or the command palette', async ({
  page,
}) => {
  const trigger = page.locator('#country-trigger');
  await trigger.click();
  await keysKeepTheirOption(trigger, page.locator('#country-list [role="option"]'));
  await page.keyboard.press('Escape');
  const city = page.locator('#city-input');
  await city.focus();
  await page.keyboard.press('ArrowDown');
  await keysKeepTheirOption(city, page.locator('#city-list [role="option"]'));
  await page.keyboard.press('Escape');
  await page.locator('[commandfor="command"][command="show-modal"]').click();
  await keysKeepTheirOption(page.locator('#command [role="combobox"]'), page.locator('#command [role="option"]'));
});

test('as a list opens, its plate lands on the option in hand, not where that option is still sliding in', async ({
  page,
}) => {
  // The options slide in from a few pixels lower; the plate must aim where they come to rest.
  const misses = async (trigger: string, list: string): Promise<number> => {
    await page.locator(trigger).click();
    await expect(page.locator(list)).toBeVisible();
    // Read once the options have come to rest and the plate, which a spring in script moves, holds still on one.
    await motionEnds(page.locator(list));
    await holdsStill(page.locator(`${list} > .cz-glide`));
    const miss = await page.locator(list).evaluate((element) => {
      const plate = element.querySelector(':scope > .cz-glide')?.getBoundingClientRect();
      const row = document
        .getElementById(
          element
            .closest('[popover]')
            ?.parentElement?.querySelector('[aria-activedescendant]')
            ?.getAttribute('aria-activedescendant') ?? '',
        )
        ?.getBoundingClientRect();
      return plate && row ? Math.max(Math.abs(plate.top - row.top), Math.abs(plate.bottom - row.bottom)) : 99;
    });
    await page.keyboard.press('Escape');
    return miss;
  };
  expect(await misses('#country-trigger', '#country-list')).toBeLessThan(0.75);
  await page.locator('#multi-select').scrollIntoViewIfNeeded();
  expect(await misses('#labels-trigger', '#labels-list')).toBeLessThan(0.75);
});

test('typing goes to the option it starts, and one letter over and over goes round', async ({ page }) => {
  // The pause that starts a word again is measured on the page's clock, which the test moves, so the page opens again
  // with that clock in place.
  await page.clock.install();
  await openDocs(page);
  await page.locator('#select').scrollIntoViewIfNeeded();
  const trigger = page.locator('#country-trigger');
  await trigger.focus();
  // Stopped, the clock gives every key the same moment, however long the machine takes between them.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.keyboard.type('ke');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(() => inHand(trigger)).toBe('Kenya');
  // A pause of more than half a second starts the word again.
  await page.clock.runFor(700);
  await page.keyboard.press('u');
  await expect.poll(() => inHand(trigger)).toBe('United Arab Emirates');
  await page.keyboard.press('u');
  await expect.poll(() => inHand(trigger)).toBe('United Kingdom');
  await page.keyboard.press('Enter');
  await expect(page.locator('#country-value')).toHaveText('United Kingdom');
});

test('Escape closes the list and puts focus back on the select', async ({ page }) => {
  const trigger = page.locator('#zone-trigger');
  await trigger.click();
  await expect(page.getByRole('combobox', { name: 'Search time zones' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#zone-list')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('a search filters the options and inks the match, says when nothing matches, and Enter chooses', async ({
  page,
}) => {
  const trigger = page.locator('#zone-trigger');
  const list = page.locator('#zone-list');
  const shown = list.locator('[role="option"]:not([hidden])');
  await trigger.click();
  const search = page.getByRole('combobox', { name: 'Search time zones' });
  await expect(search).toBeFocused();
  await page.keyboard.type('lon');
  await expect(shown).toHaveText(['London']);
  await expect(shown.locator('mark')).toHaveText(['Lon']);
  await expect(list.locator('.cz-select-group:not([hidden])')).toHaveCount(1);
  await expect.poll(() => inHand(search)).toBe('London');
  await page.keyboard.type('x');
  await expect(shown).toHaveCount(0);
  await expect(page.getByRole('status').filter({ hasText: 'No time zone by that name' })).toBeVisible();
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#zone-value')).toHaveText('London');
  await expect(trigger).toBeFocused();
  // It opens again with every option and the search empty.
  await trigger.click();
  await expect(search).toHaveValue('');
  await expect(shown).toHaveCount(12);
});

test('a multi select toggles values while its list stays open; chips come and go, and Backspace takes the last off', async ({
  page,
}) => {
  await page.locator('#multi-select').scrollIntoViewIfNeeded();
  const trigger = page.locator('#labels-trigger');
  const list = page.locator('#labels-list');
  const chips = page.locator('#multi-select .cz-chip-input-item:not([data-leaving])');
  await expect(chips).toHaveText(['Design', 'Research']);
  await trigger.click();
  await list.getByRole('option', { name: 'Bug' }).click();
  await list.getByRole('option', { name: 'Security' }).click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(chips).toHaveText(['Design', 'Research', 'Bug', 'Security']);
  await expect(list.getByRole('option', { name: 'Bug' })).toHaveAttribute('aria-selected', 'true');
  // A chosen option clears; the search and Enter toggle too.
  await list.getByRole('option', { name: 'Design' }).click();
  await expect(chips).toHaveText(['Research', 'Bug', 'Security']);
  await page.keyboard.type('doc');
  await page.keyboard.press('Enter');
  await expect(chips).toHaveText(['Research', 'Bug', 'Security', 'Docs']);
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  // The count is said in the page's one status region, which says changes made close together at once: the last is
  // the count now.
  await expect(said(page)).toHaveText(/(^| )4 chosen$/);
  await page.keyboard.press('Backspace');
  await expect(chips).toHaveText(['Research', 'Bug', 'Security']);
  await page.getByRole('button', { name: 'Remove Bug' }).click();
  await expect(chips).toHaveText(['Research', 'Security']);
  await expect(list.locator('[data-value="bug"]')).toHaveAttribute('aria-selected', 'false');
});

test('the values go with a form, a required select holds it back, and a reset puts the first ones back', async ({
  page,
}) => {
  const form = page.locator('#select-form');
  expect(await sent(form)).toEqual(['country=in', 'zone=', 'plan=']);
  // The plan is required: sending waits, and focus goes to it.
  await form.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('#plan-trigger')).toBeFocused();
  await expect(page.locator('.cz-toast')).toHaveCount(0);
  await page.locator('#plan-trigger').click();
  await page.locator('#plan-list').getByRole('option', { name: 'Team' }).click();
  await page.locator('#country-trigger').click();
  await page.locator('#country-list').getByRole('option', { name: 'Brazil' }).click();
  expect(await sent(form)).toEqual(['country=br', 'zone=', 'plan=team']);
  expect(await form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(true);
  await form.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('#country-value')).toHaveText('India');
  await expect(page.locator('#plan-value')).toHaveText('Choose a plan');
  expect(await sent(form)).toEqual(['country=in', 'zone=', 'plan=']);

  // A multi select sends one value per chip, and a reset brings the first chips back.
  const multi = page.locator('#multi-select-form');
  await page.locator('#multi-select').scrollIntoViewIfNeeded();
  expect(await sent(multi)).toEqual(['labels=design', 'labels=research']);
  await page.locator('#labels-trigger').click();
  await page.locator('#labels-list').getByRole('option', { name: 'Testing' }).click();
  await page.locator('#labels-list').getByRole('option', { name: 'Design' }).click();
  await page.keyboard.press('Escape');
  expect(await sent(multi)).toEqual(['labels=research', 'labels=testing']);
  await multi.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('#multi-select .cz-chip-input-item:not([data-leaving])')).toHaveText([
    'Design',
    'Research',
  ]);
  expect(await sent(multi)).toEqual(['labels=design', 'labels=research']);
});

test("Tab reaches a multi select's Select all and Clear while its list stays open; Escape there closes it", async ({
  page,
  browserName,
}) => {
  // WebKit, as Safari, takes Tab past buttons unless Option is held.
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.locator('#multi-select').scrollIntoViewIfNeeded();
  const trigger = page.locator('#labels-trigger');
  const actions = page.locator('#multi-select .cz-select-actions');
  await trigger.click();
  await expect(page.getByRole('combobox', { name: 'Search labels' })).toBeFocused();
  await page.keyboard.press(tab);
  await expect(actions.getByRole('button', { name: 'Select all' })).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Enter');
  await expect(page.locator('#multi-select .cz-chip-input-item:not([data-leaving])')).toHaveCount(8);
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
  // Past its last part, focus leaves the select and the list closes.
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('combobox', { name: 'Search labels' })).toBeFocused();
  await page.keyboard.press(tab);
  await page.keyboard.press(tab);
  await expect(actions.getByRole('button', { name: 'Clear' })).toBeFocused();
  await page.keyboard.press(tab);
  await expect(page.getByRole('button', { name: 'Save labels' })).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('a reset keeps a required select that holds a value valid', async ({ page }) => {
  const form = page.locator('#select-form');
  const country = page.locator('#select .cz-select:has(#country-trigger) > .cz-select-proxy');
  const valid = (): Promise<boolean> => country.evaluate((input) => (input as HTMLInputElement).checkValidity());
  expect(await valid()).toBe(true);
  await form.getByRole('button', { name: 'Reset' }).click();
  await expect.poll(valid).toBe(true);
  await page.locator('#country-trigger').click();
  await page.locator('#country-list').getByRole('option', { name: 'Brazil' }).click();
  await form.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('#country-value')).toHaveText('India');
  await expect.poll(valid).toBe(true);
  // A required multi select that keeps its first chips stays valid through a reset too.
  const multi = page.locator('#multi-select-form');
  await page.locator('#multi-select').scrollIntoViewIfNeeded();
  await multi.getByRole('button', { name: 'Reset' }).click();
  await expect.poll(() => multi.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(true);
});

test.describe('on a narrow touch screen', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('the list is a sheet: rows of 44 px, the chosen one in view, a tap chooses, and a drag throws it away', async ({
    page,
  }) => {
    const trigger = page.locator('#zone-trigger');
    const popup = page.locator('.cz-select-popup:has(#zone-list)');
    const rows = page.locator('#zone-list [role="option"]');
    const bottom = (): Promise<number> =>
      popup.evaluate((element) => Math.round(element.getBoundingClientRect().bottom));
    await trigger.tap();
    await expect(popup).toHaveAttribute('data-sheet', '');
    await expect.poll(bottom).toBe(844);
    // The rows' own height, not the painted one, which a sheet a hair from rest shrinks by a fraction of a pixel.
    const heights = await rows.evaluateAll((all) => all.map((row) => (row as HTMLElement).offsetHeight));
    expect(Math.min(...heights)).toBe(44);
    // A sheet leaves the search to a tap, so the keyboard stays down.
    await expect(page.getByRole('combobox', { name: 'Search time zones' })).not.toBeFocused();
    await page.locator('#zone-list').getByRole('option', { name: 'Singapore' }).tap();
    await expect(popup).toBeHidden();
    await expect(page.locator('#zone-value')).toHaveText('Singapore');

    // It opens again on the chosen option, in view; a tap on the dimmed page closes it without choosing.
    await trigger.tap();
    await expect(popup).toBeVisible();
    // In view: inside the list's own box and the window, measured. Asking the browser would count the scrollbar's
    // room against it where an engine keeps that room for the page but lays the sheet over all of the window.
    await expect
      .poll(() =>
        page.locator('#zone-list [aria-selected="true"]').evaluate((option) => {
          const row = option.getBoundingClientRect();
          const list = option.closest('#zone-list')?.getBoundingClientRect();
          if (!list) return false;
          return (
            row.top >= list.top - 0.5 && row.bottom <= list.bottom + 0.5 && row.top >= 0 && row.bottom <= innerHeight
          );
        }),
      )
      .toBe(true);
    await page.touchscreen.tap(195, 24);
    await expect(popup).toBeHidden();
    await expect(page.locator('#zone-value')).toHaveText('Singapore');

    // Dragged down by its top, it follows and is thrown away.
    await trigger.tap();
    await expect.poll(bottom).toBe(844);
    const box = await popup.boundingBox();
    if (!box) throw new Error('no sheet');
    const x = box.x + box.width / 2;
    await page.mouse.move(x, box.y + 8);
    await page.mouse.down();
    for (let step = 1; step <= 10; step++) await page.mouse.move(x, box.y + 8 + step * 30);
    await expect.poll(bottom).toBeGreaterThan(844 + 200);
    await page.mouse.up();
    await expect(popup).toBeHidden();
  });

  test("a tap on the dimmed page only closes the sheet, even over a chip's remove button", async ({ page }) => {
    // Near the top of the window, so the chip is over the dimmed page and not under the sheet.
    await page.locator('#labels-trigger').evaluate((trigger) => {
      window.scrollBy(0, trigger.getBoundingClientRect().top - 120);
    });
    const chips = page.locator('#multi-select .cz-chip-input-item:not([data-leaving])');
    const box = await page.getByRole('button', { name: 'Remove Design' }).boundingBox();
    if (!box) throw new Error('no chip');
    const popup = page.locator('.cz-select-popup:has(#labels-list)');
    await page.locator('#labels-trigger').tap();
    await expect(popup).toHaveAttribute('data-sheet', '');
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await expect(popup).toBeHidden();
    await expect(chips).toHaveText(['Design', 'Research']);
  });
});
