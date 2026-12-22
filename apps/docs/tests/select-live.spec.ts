import { expect, type Locator, test } from '@playwright/test';
import { nextFrame, openDocs, said } from './page.ts';

// The select family, the combobox and the chip input in plain HTML: options read live, values that stay in step with
// what the field shows, keys, announcements, placement without anchor positioning, and parts that leave the page and
// come back.

/** What a form would send, as name=value pairs in order. */
const sent = (form: Locator): Promise<string[]> =>
  form.evaluate((element) => [...new FormData(element as HTMLFormElement)].map(([name, value]) => `${name}=${value}`));

test('combobox: options added after it is wired are filtered, reached by the keys and chosen with their words', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#combobox').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const list = document.getElementById('city-list') as HTMLElement;
    const option = list.querySelector('.cz-option')?.cloneNode(true) as HTMLElement;
    option.removeAttribute('id');
    option.dataset.value = 'oslo';
    (option.querySelector('.cz-option-label') as HTMLElement).textContent = 'Oslo';
    list.querySelector('.cz-option-empty')?.before(option);
    const picks: string[] = [];
    Object.assign(window, { picks });
    document.querySelector('#combobox .cz-combobox')?.addEventListener('cz:select', (event) => {
      picks.push((event as CustomEvent<{ label: string }>).detail.label);
    });
  });
  const input = page.locator('#city-input');
  const list = page.locator('#city-list');
  await input.fill('os');
  await expect(list.locator('[role="option"]:not([hidden])')).toHaveText(['Oslo']);
  const id = await list.getByRole('option', { name: 'Oslo' }).getAttribute('id');
  expect(id).toBeTruthy();
  await expect(input).toHaveAttribute('aria-activedescendant', id ?? '');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('Oslo');
  await expect(page.locator('#combobox input[name="city"]')).toHaveValue('oslo');
  expect(await page.evaluate(() => (window as unknown as { picks: string[] }).picks)).toEqual(['Oslo']);
});

test('combobox: a hidden input holds the value, words that name no option give way on leaving, and emptying clears it', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#combobox').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const changes: string[] = [];
    Object.assign(window, { changes });
    document.querySelector('#combobox .cz-combobox')?.addEventListener('cz:change', (event) => {
      changes.push((event as CustomEvent<{ value: string }>).detail.value);
    });
  });
  const input = page.locator('#city-input');
  const value = page.locator('#combobox input[name="city"]');
  await input.fill('pu');
  await page.keyboard.press('Enter');
  await expect(value).toHaveValue('pune');
  // Half a name, then away: the chosen option's words come back, and so does its value.
  await input.fill('Pun');
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('Pune');
  await expect(value).toHaveValue('pune');
  // A whole name, typed in any case, is that option.
  await input.fill('tokyo');
  await page.keyboard.press('Tab');
  await expect(input).toHaveValue('Tokyo');
  await expect(value).toHaveValue('tokyo');
  await input.fill('');
  await expect(value).toHaveValue('');
  expect(await page.evaluate(() => (window as unknown as { changes: string[] }).changes)).toEqual([
    'pune',
    'tokyo',
    '',
  ]);
});

test('combobox: Arrow Up opens on the last match, the keys skip and a click refuses a disabled option, and Escape stays inside a dialog', async ({
  page,
}) => {
  await openDocs(page);
  await page.evaluate(() => {
    const dialog = document.createElement('dialog');
    dialog.id = 'combo-dialog';
    const option = (value: string, label: string, disabled = false): string =>
      `<div class="cz-option" role="option" tabindex="-1" aria-selected="false"${disabled ? ' aria-disabled="true"' : ''} data-value="${value}"><span class="cz-option-label">${label}</span></div>`;
    dialog.innerHTML = `<div class="cz-combobox"><input class="cz-input" id="dialog-city" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="dialog-list" aria-label="City" autocomplete="off"></div><div class="cz-popover cz-listbox" id="dialog-list" role="listbox" popover="manual" aria-label="Cities">${option('am', 'Amsterdam')}${option('be', 'Berlin', true)}${option('ca', 'Cairo')}</div>`;
    document.body.append(dialog);
    dialog.showModal();
    const inputs: string[] = [];
    Object.assign(window, { inputs });
    dialog.querySelector('input')?.addEventListener('input', (event) => {
      inputs.push((event.target as HTMLInputElement).value);
    });
  });
  // enhance() wires or undoes what the page changed as it hears it; a frame on, that has run.
  await nextFrame(page);
  const dialog = page.locator('#combo-dialog');
  const input = page.locator('#dialog-city');
  const inHand = (): Promise<string | null | undefined> =>
    input.evaluate(
      (element) => document.getElementById(element.getAttribute('aria-activedescendant') ?? '')?.textContent,
    );
  await input.focus();
  await page.keyboard.press('ArrowUp');
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(inHand).toBe('Cairo');
  await page.keyboard.press('ArrowUp');
  await expect.poll(inHand).toBe('Amsterdam');
  // A pointer that clicks it anyway, as the keys would never reach it.
  await page.locator('#dialog-list').getByRole('option', { name: 'Berlin' }).click({ force: true });
  await expect(input).toHaveValue('');
  await expect(page.locator('#dialog-list [data-value="be"]')).toHaveAttribute('aria-selected', 'false');
  // Escape closes the list, then clears the words with an input event; the dialog stays open both times.
  await page.keyboard.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(dialog).toHaveAttribute('open', '');
  await input.pressSequentially('ca');
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('');
  await expect(dialog).toHaveAttribute('open', '');
  expect(await page.evaluate(() => (window as unknown as { inputs: string[] }).inputs).then((all) => all.at(-1))).toBe(
    '',
  );
  // With nothing left to close or clear, Escape is the dialog's.
  await page.keyboard.press('Escape');
  await expect(dialog).not.toHaveAttribute('open', '');
});

test('combobox: words for no match show in the list, out of its options, and are said in the status region', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#combobox').scrollIntoViewIfNeeded();
  const empty = page.locator('#city-list .cz-option-empty');
  await page.locator('#city-input').fill('qq');
  await expect(empty).toBeVisible();
  await expect(empty).toHaveAttribute('aria-hidden', 'true');
  await expect(said(page)).toContainText('No matching city');
});

test('the option the keys are on carries data-active and the focus plate; one under the pointer does not', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#select').scrollIntoViewIfNeeded();
  const list = page.locator('#country-list');
  const active = list.locator('[data-active]');
  await page.locator('#country-trigger').focus();
  await page.keyboard.press('ArrowDown');
  await expect(active).toHaveText(['India']);
  await page.keyboard.press('ArrowDown');
  await expect(active).toHaveText(['Japan']);
  const painted = await active.evaluate((option) => {
    const rest = option.parentElement?.querySelector('[role="option"]:not([data-active])') as HTMLElement;
    return getComputedStyle(option).backgroundColor !== getComputedStyle(rest).backgroundColor;
  });
  expect(painted).toBe(true);
  await list.getByRole('option', { name: 'Kenya' }).hover();
  await expect(active).toHaveCount(0);
  await page.keyboard.press('Escape');

  await page.locator('#combobox').scrollIntoViewIfNeeded();
  const options = page.locator('#city-list');
  await page.locator('#city-input').focus();
  await page.keyboard.press('ArrowDown');
  await expect(options.locator('[data-active]')).toHaveText(['Bengaluru']);
  await options.getByRole('option', { name: 'Lisbon' }).hover();
  await expect(options.locator('[data-active]')).toHaveCount(0);
});

test('a select, a multi select and a chip input that leave the page and come back keep their values and reset to their first ones', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#select').scrollIntoViewIfNeeded();
  await page.locator('#country-trigger').click();
  await page.locator('#country-list').getByRole('option', { name: 'Brazil' }).click();
  await page.locator('#multi-select').scrollIntoViewIfNeeded();
  await page.locator('#labels-trigger').click();
  await page.locator('#labels-list').getByRole('option', { name: 'Testing' }).click();
  await page.keyboard.press('Escape');
  await page.locator('#chip-input').scrollIntoViewIfNeeded();
  await page.locator('#invite-input').fill('sam@example.com,');
  const chips = page.locator('#invite-chips .cz-chip-input-item:not([data-leaving])');
  await expect(chips).toHaveCount(3);

  // Out of the page long enough to be undone, then back, where they are wired again.
  await page.evaluate(async () => {
    const parts = [
      document.querySelector('#select-form .cz-select:has(#country-trigger)'),
      document.querySelector('#multi-select-form .cz-multi-select'),
      document.getElementById('invite-chips'),
    ] as HTMLElement[];
    const homes = parts.map((part) => [part, part.parentElement as HTMLElement, part.nextSibling] as const);
    for (const part of parts) part.remove();
    // A frame apart, so enhance() hears them leave and come back as two changes, not as one move.
    await new Promise((done) => requestAnimationFrame(done));
    for (const [part, parent, next] of homes) parent.insertBefore(part, next);
  });
  // enhance() wires or undoes what the page changed as it hears it; a frame on, that has run.
  await nextFrame(page);
  await expect(page.locator('#country-value')).toHaveText('Brazil');
  await expect(page.locator('#country-trigger')).toHaveAttribute('aria-haspopup', 'listbox');
  await page.locator('#select-form').getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('#country-value')).toHaveText('India');
  const multiChips = page.locator('#multi-select .cz-chip-input-item:not([data-leaving])');
  await expect(multiChips).toHaveText(['Design', 'Research', 'Testing']);
  await page.locator('#multi-select-form').getByRole('button', { name: 'Reset' }).click();
  await expect(multiChips).toHaveText(['Design', 'Research']);
  await page.locator('#invite-form').evaluate((form) => (form as HTMLFormElement).reset());
  await expect(chips).toHaveText(['asha@example.com', 'dev@example.com']);
});

test('a select whose options come after it is wired keeps the value its hidden input names, and shows it once they come', async ({
  page,
}) => {
  await openDocs(page);
  await page.evaluate(() => {
    const form = document.createElement('form');
    form.id = 'late-form';
    form.innerHTML =
      '<div class="cz-select"><button class="cz-select-trigger" type="button" role="combobox" aria-label="Country"><span class="cz-select-value"></span></button><input type="hidden" name="late" value="in"><div class="cz-select-popup" popover="manual"><div class="cz-select-list" role="listbox"></div></div></div>';
    document.body.append(form);
  });
  const form = page.locator('#late-form');
  await expect(form.locator('.cz-select-trigger')).toHaveAttribute('aria-haspopup', 'listbox');
  expect(await sent(form)).toEqual(['late=in']);
  await page.evaluate(() => {
    const list = document.querySelector('#late-form .cz-select-list') as HTMLElement;
    list.innerHTML =
      '<div class="cz-select-option" role="option" data-value="br">Brazil</div><div class="cz-select-option" role="option" data-value="in">India</div>';
  });
  await expect(form.locator('.cz-select-value')).toHaveText('India');
  await expect(form.locator('[data-value="in"]')).toHaveAttribute('aria-selected', 'true');
  expect(await sent(form)).toEqual(['late=in']);
});

test('a combobox whose options come after it is wired keeps its value through a blur, and shows it once they come', async ({
  page,
}) => {
  await openDocs(page);
  await page.evaluate(() => {
    const form = document.createElement('form');
    form.id = 'late-city-form';
    form.innerHTML =
      '<div class="cz-combobox"><input class="cz-input" id="late-city" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="late-city-list" aria-label="City" autocomplete="off"><input type="hidden" name="city" value="lisbon"></div><div class="cz-popover cz-listbox" id="late-city-list" role="listbox" popover="manual" aria-label="Cities"></div>';
    document.body.append(form);
  });
  const form = page.locator('#late-city-form');
  const field = page.locator('#late-city');
  await expect(field).toHaveAttribute('aria-expanded', 'false');
  // In and out before the options come: the value stays.
  await field.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(field).not.toBeFocused();
  expect(await sent(form)).toEqual(['city=lisbon']);
  await page.evaluate(() => {
    const list = document.getElementById('late-city-list') as HTMLElement;
    list.innerHTML =
      '<div class="cz-option" role="option" data-value="dubai">Dubai</div><div class="cz-option" role="option" data-value="lisbon">Lisbon</div>';
  });
  await expect(field).toHaveValue('Lisbon');
  expect(await sent(form)).toEqual(['city=lisbon']);
});

test.describe('without CSS anchor positioning', () => {
  test.beforeEach(async ({ page }) => {
    // As in a browser that knows neither anchor-name nor position-area, so script places the popups.
    await page.addInitScript(() => {
      const supports = CSS.supports.bind(CSS);
      CSS.supports = ((condition: string, value?: string) =>
        /anchor|position-area/.test(condition)
          ? false
          : value === undefined
            ? supports(condition)
            : supports(condition, value)) as typeof CSS.supports;
    });
  });

  test("a select's list and a combobox's list follow their field as the page scrolls", async ({ page }) => {
    await openDocs(page);
    const top = (popup: Locator): Promise<number> =>
      popup.evaluate((element) => Number.parseFloat((element as HTMLElement).style.top));
    const scrolled = async (popup: Locator): Promise<number> => {
      const before = await top(popup);
      await page.evaluate(() => window.scrollBy(0, 80));
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      return before - (await top(popup));
    };

    await page.locator('#country-trigger').evaluate((element) => element.scrollIntoView({ block: 'center' }));
    await page.locator('#country-trigger').click();
    const popup = page.locator('#select .cz-select-popup').first();
    await expect(popup).toBeVisible();
    expect(await scrolled(popup)).toBeCloseTo(80, 0);
    await page.keyboard.press('Escape');

    await page.locator('#city-input').evaluate((element) => element.scrollIntoView({ block: 'center' }));
    await page.locator('#city-input').focus();
    await page.keyboard.press('ArrowDown');
    const list = page.locator('#city-list');
    await expect(list).toBeVisible();
    expect(await scrolled(list)).toBeCloseTo(80, 0);
  });
});

test('a chip input says what comes and goes, and its values follow the input when it is disabled or names a form', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#chip-input').scrollIntoViewIfNeeded();
  const input = page.locator('#invite-input');
  const form = page.locator('#invite-form');
  await input.fill('kai@example.com,');
  await expect(said(page)).toContainText('kai@example.com added');
  await page.getByRole('button', { name: 'Remove dev@example.com' }).click();
  await expect(said(page)).toContainText('dev@example.com removed');
  expect(await sent(form)).toEqual(['emails=asha@example.com', 'emails=kai@example.com']);

  // A chip made while the input names its form goes with that form too.
  await input.evaluate((element) => element.setAttribute('form', 'invite-form'));
  await input.fill('lee@example.com,');
  await expect(page.locator('#invite-chips [data-value="lee@example.com"] input[type="hidden"]')).toHaveAttribute(
    'form',
    'invite-form',
  );
  // A disabled input sends none of its chips.
  await input.evaluate((element) => {
    (element as HTMLInputElement).disabled = true;
  });
  await expect.poll(() => sent(form)).toEqual([]);
});

/** Sets a field from the page, as its own script would. */
const set = (field: Locator, value: unknown): Promise<void> =>
  field.evaluate((element, detail) => {
    element.dispatchEvent(new CustomEvent('cz:value-set', { detail }));
  }, value);

test('cz:value-set puts values in a select, a multi select, a combobox and a chip input at once, and none reports a change', async ({
  page,
}) => {
  await openDocs(page);
  await page.evaluate(() => {
    const changes: string[] = [];
    Object.assign(window, { changes });
    document.addEventListener('cz:change', (event) => changes.push((event.target as HTMLElement).className));
  });
  const plan = page.locator('#select-form .cz-select:has(#plan-trigger)');
  const city = page.locator('#combobox .cz-combobox');
  const cityValue = city.locator('input[type="hidden"]');
  await set(page.locator('#select-form .cz-select:has(#country-trigger)'), 'jp');
  await set(plan, 'team');
  await set(page.locator('#multi-select .cz-multi-select'), ['testing', 'design', 'testing']);
  await set(city, 'lisbon');
  await set(page.locator('#invite-chips'), ['sam@example.com', 'SAM@example.com', 'asha@example.com']);
  await expect(page.locator('#country-value')).toHaveText('Japan');
  await expect(page.locator('#multi-select .cz-chip-input-item:not([data-leaving])')).toHaveText(['Testing', 'Design']);
  await expect(page.locator('#city-input')).toHaveValue('Lisbon');
  await expect(page.locator('#invite-chips .cz-chip-input-item:not([data-leaving])')).toHaveText([
    'sam@example.com',
    'asha@example.com',
  ]);
  expect(await sent(page.locator('#select-form'))).toEqual(['country=jp', 'zone=', 'plan=team']);
  expect(await sent(page.locator('#multi-select-form'))).toEqual(['labels=testing', 'labels=design']);
  expect(await sent(page.locator('#invite-form'))).toEqual(['emails=sam@example.com', 'emails=asha@example.com']);

  // Nothing at all goes back to the placeholder, and a value whose option has not come yet shows once it does.
  await set(plan, '');
  await expect(page.locator('#plan-value')).toHaveText('Choose a plan');
  await set(city, 'oslo');
  await expect(page.locator('#city-input')).toHaveValue('');
  await expect(cityValue).toHaveValue('oslo');
  await page
    .locator('#city-list')
    .evaluate((list) =>
      list.insertAdjacentHTML('beforeend', '<div class="cz-option" role="option" data-value="oslo">Oslo</div>'),
    );
  await expect(page.locator('#city-input')).toHaveValue('Oslo');
  await expect(cityValue).toHaveValue('oslo');
  expect(await page.evaluate(() => (window as unknown as { changes: string[] }).changes)).toEqual([]);
});

test('combobox: it opens on every option with the chosen one in hand, and with data-filter="none" shows what the page brings', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#combobox').scrollIntoViewIfNeeded();
  const input = page.locator('#city-input');
  const list = page.locator('#city-list');
  const shown = list.locator('[role="option"]:not([hidden])');
  const value = page.locator('#combobox input[name="city"]');
  await input.fill('pu');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('Pune');
  // The chosen option's own words are no search.
  await page.keyboard.press('ArrowDown');
  await expect(shown).toHaveCount(10);
  await expect(list.locator('[data-active]')).toHaveText(['Pune']);
  await page.keyboard.press('Escape');

  // The matching left to the page, as when a server searches: whatever is typed, the options it brings all show.
  await page.locator('#combobox .cz-combobox').evaluate((root) => root.setAttribute('data-filter', 'none'));
  await input.fill('capital of peru');
  await expect(shown).toHaveCount(10);
  await list.evaluate((element) => {
    for (const option of element.querySelectorAll('.cz-option')) option.remove();
    element.insertAdjacentHTML('afterbegin', '<div class="cz-option" role="option" data-value="lima">Lima</div>');
  });
  await expect(shown).toHaveText(['Lima']);
  // Pune left the list, and is still what the field holds until another is chosen.
  await expect(value).toHaveValue('pune');
  await expect(input).toHaveAttribute('aria-activedescendant', (await shown.getAttribute('id')) ?? '');
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('Lima');
  await expect(value).toHaveValue('lima');
});

test('a multi select names the chips it made once their options come', async ({ page }) => {
  await openDocs(page);
  await page.evaluate(() => {
    document.body.insertAdjacentHTML(
      'beforeend',
      '<div class="cz-multi-select" id="late-tags" data-label-count="{count} chosen" data-label-remove="Remove {label}"><div class="cz-multi-select-field"><button class="cz-multi-select-trigger" type="button" role="combobox" aria-label="Tags"><span class="cz-select-value"></span></button></div><div class="cz-select-popup" popover="manual"><div class="cz-select-list" role="listbox" aria-multiselectable="true"></div></div></div>',
    );
  });
  const tags = page.locator('#late-tags');
  await expect(tags.locator('.cz-multi-select-trigger')).toHaveAttribute('aria-haspopup', 'listbox');
  await set(tags, ['ux']);
  await expect(tags.locator('.cz-chip-input-value')).toHaveText(['ux']);
  await tags
    .locator('.cz-select-list')
    .evaluate((list) =>
      list.insertAdjacentHTML(
        'beforeend',
        '<div class="cz-select-option" role="option" data-value="ux">User research</div>',
      ),
    );
  await expect(tags.locator('.cz-chip-input-value')).toHaveText(['User research']);
  await expect(tags.getByRole('button', { name: 'Remove User research' })).toHaveCount(1);
  await expect(tags.locator('[data-value="ux"][role="option"]')).toHaveAttribute('aria-selected', 'true');
});
