import { expect, type Locator, type Page, test } from '@playwright/test';
import { openDocs } from './page.ts';

test.beforeEach(async ({ page }) => {
  await openDocs(page);
  await page.locator('#chip-input').scrollIntoViewIfNeeded();
});

const settles = { timeout: 3000 } as const;
const chips = (page: Page): Locator => page.locator('#invite-chips > .cz-chip-input-item:not([data-leaving])');

/** Pastes text into an element as the clipboard would, in either engine. */
const paste = (target: Locator, text: string): Promise<void> =>
  target.evaluate((element, pasted) => {
    const data = new DataTransfer();
    data.setData('text/plain', pasted);
    const event = new Event('paste', { bubbles: true, cancelable: true });
    Object.defineProperty(event, 'clipboardData', { value: data });
    element.dispatchEvent(event);
  }, text);

test('a separator makes a chip of the text before it, Enter too without sending the form, and the form sends them', async ({
  page,
}) => {
  const input = page.locator('#invite-input');
  await page.evaluate(() => {
    const form = document.getElementById('invite-form');
    form?.setAttribute('data-sent', '0');
    form?.addEventListener('submit', () => form.setAttribute('data-sent', String(Number(form.dataset.sent) + 1)));
  });
  await input.click();
  await page.keyboard.type('lee@example.net, mo@exa');
  await expect(chips(page)).toHaveText(['asha@example.com', 'dev@example.com', 'lee@example.net']);
  await expect(input).toHaveValue('mo@exa');
  await page.keyboard.type('mple.com');
  await page.keyboard.press('Enter');
  await expect(chips(page)).toHaveText(['asha@example.com', 'dev@example.com', 'lee@example.net', 'mo@example.com']);
  await expect(input).toHaveValue('');
  await expect(page.locator('#invite-form')).toHaveAttribute('data-sent', '0');
  // Each value once, whatever its case.
  await page.keyboard.type('ASHA@example.com;');
  await expect(chips(page)).toHaveCount(4);
  await expect(input).toHaveValue('');
  await page.getByRole('button', { name: 'Send invites' }).click();
  await expect(page.locator('.cz-toast-text', { hasText: 'Invited 4 people' })).toHaveCount(1);
});

test('a pasted list becomes chips at once; a named address gives its address; a wrong one stays, marked', async ({
  page,
}) => {
  const input = page.locator('#invite-input');
  await input.focus();
  await page.keyboard.type('lee@');
  await paste(input, 'example.net\nMo Park <mo@example.com>, DEV@example.com; sam@');
  await expect(chips(page)).toHaveText([
    'asha@example.com',
    'dev@example.com',
    'lee@example.net',
    'mo@example.com',
    'sam@',
  ]);
  await expect(input).toHaveValue('');
  await expect(chips(page).last()).toHaveAttribute('data-invalid', '');
  await expect(chips(page).first()).not.toHaveAttribute('data-invalid');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#invite-error')).toBeVisible();
  // Taking the wrong one off makes the field valid again.
  await page.getByRole('button', { name: 'Remove sam@' }).click();
  await expect(input).not.toHaveAttribute('aria-invalid');
});

test('Backspace in an empty input takes the last chip off, but held down it stops at the chips', async ({ page }) => {
  const input = page.locator('#invite-input');
  await input.focus();
  await page.keyboard.press('Backspace');
  await expect(chips(page)).toHaveText(['asha@example.com']);
  await page.keyboard.type('x');
  await page.keyboard.down('Backspace');
  await page.keyboard.down('Backspace');
  await page.keyboard.up('Backspace');
  await expect(input).toHaveValue('');
  await expect(chips(page)).toHaveText(['asha@example.com']);
  await page.keyboard.press('Backspace');
  await expect(chips(page)).toHaveCount(0);
});

test('a read-only chip input keeps its chips: Backspace, the remove buttons and paste change nothing', async ({
  page,
}) => {
  const input = page.locator('#invite-input');
  await input.evaluate((element) => element.setAttribute('readonly', ''));
  const remove = page.locator('#invite-chips .cz-chip-input-remove').first();
  await expect(remove).toBeDisabled();
  // Backspace as the field hears it: a read-only field is not editable, so some engines take a real press as Back.
  await input.dispatchEvent('keydown', { key: 'Backspace' });
  await paste(input, 'kai@example.com, lee@example.com');
  await remove.dispatchEvent('click');
  await expect(chips(page)).toHaveText(['asha@example.com', 'dev@example.com']);
  // Writable again, the remove buttons come back.
  await input.evaluate((element) => element.removeAttribute('readonly'));
  await expect(remove).toBeEnabled();
});

test('a clear button leaves a read-only or disabled field as it is', async ({ page }) => {
  const field = page.locator('#search-input');
  const clear = page.locator('#search-input ~ .cz-input-clear');
  await field.fill('lisbon');
  for (const lock of ['readonly', 'disabled']) {
    await field.evaluate((element, name) => element.setAttribute(name, ''), lock);
    await clear.dispatchEvent('click');
    await expect(field).toHaveValue('lisbon');
    await field.evaluate((element, name) => element.removeAttribute(name), lock);
  }
  await clear.click();
  await expect(field).toHaveValue('');
});

test("a chip's remove button takes it off and puts focus back in the input, where the text stays", async ({ page }) => {
  const input = page.locator('#invite-input');
  await input.click();
  await page.keyboard.type('lee@exa');
  await page.getByRole('button', { name: 'Remove asha@example.com' }).click();
  await expect(chips(page)).toHaveText(['dev@example.com']);
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('lee@exa');
  await input.fill('');
  await page.getByRole('button', { name: 'Remove dev@example.com' }).focus();
  await page.keyboard.press('Enter');
  await expect(chips(page)).toHaveCount(0);
  await expect(input).toBeFocused();
});

test('leaving the field makes a chip of what was typed; a press on its padding comes back to the input', async ({
  page,
}) => {
  const input = page.locator('#invite-input');
  await input.click();
  await page.keyboard.type('lee@example.net');
  await page.keyboard.press('Tab');
  await expect(chips(page)).toHaveText(['asha@example.com', 'dev@example.com', 'lee@example.net']);
  await expect(input).toHaveValue('');
  await expect(input).not.toBeFocused();
  // WebKit's Tab skips buttons for the next text field down the page, so the field is brought back into view.
  const field = page.locator('#invite-chips');
  await field.scrollIntoViewIfNeeded();
  const box = await field.boundingBox();
  if (!box) throw new Error('no field');
  // The middle of the end padding, clear of the corner's curve at any radius.
  await page.mouse.click(box.x + box.width - 2, box.y + box.height / 2);
  await expect(input).toBeFocused();
});

/** Adds a chip by typing, then removes the first one, and records in the page what moved, frame by frame. */
const addThenRemove = (page: Page) =>
  page.evaluate(async () => {
    const root = document.getElementById('invite-chips') as HTMLElement;
    const input = document.getElementById('invite-input') as HTMLInputElement;
    const frame = (): Promise<unknown> => new Promise((resolve) => requestAnimationFrame(resolve));
    const travel = (element: Element): number =>
      Math.max(
        ...getComputedStyle(element)
          .translate.split(' ')
          .map((length) => Math.abs(Number.parseFloat(length) || 0)),
      );
    input.focus();
    input.value = 'lee@example.net,';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    const chip = root.querySelector('[data-value="lee@example.net"]') as HTMLElement;
    let smallest = 1;
    let faintest = 1;
    let moved = 0;
    for (const until = performance.now() + 300; performance.now() < until; await frame()) {
      smallest = Math.min(smallest, Number(getComputedStyle(chip).scale) || 1);
      faintest = Math.min(faintest, Number(getComputedStyle(chip).opacity));
      moved = Math.max(moved, travel(input));
    }
    const first = root.querySelector('[data-value="asha@example.com"]') as HTMLElement;
    (first.querySelector('.cz-chip-input-remove') as HTMLElement).click();
    const leaving = first.isConnected && first.hasAttribute('data-leaving');
    const dev = root.querySelector('[data-value="dev@example.com"]') as HTMLElement;
    let slid = 0;
    for (const until = performance.now() + 300; performance.now() < until; await frame())
      slid = Math.max(slid, travel(dev));
    return { smallest, faintest, moved, leaving, slid };
  });

test('a new chip pops in and the input slides on; a removed chip shrinks away while the rest close up', async ({
  page,
}) => {
  const motion = await addThenRemove(page);
  expect(motion.smallest).toBeLessThan(0.9);
  expect(motion.moved).toBeGreaterThan(4);
  expect(motion.leaving).toBe(true);
  expect(motion.slid).toBeGreaterThan(4);
  await expect(page.locator('#invite-chips > [data-leaving]')).toHaveCount(0, settles);
  await expect(chips(page)).toHaveText(['dev@example.com', 'lee@example.net']);
});

test('with less motion, a new chip only fades in, nothing travels, and a removed chip goes at once', async ({
  page,
}) => {
  // The same page as the other tests, so their console checks apply, opened again with less motion.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openDocs(page);
  await page.locator('#chip-input').scrollIntoViewIfNeeded();
  const motion = await addThenRemove(page);
  expect(motion.smallest).toBe(1);
  expect(motion.faintest).toBeLessThan(1);
  expect(motion.moved).toBe(0);
  expect(motion.leaving).toBe(false);
  expect(motion.slid).toBe(0);
});
