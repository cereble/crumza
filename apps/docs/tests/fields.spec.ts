import { expect, type Page, test } from '@playwright/test';
import { openDocs } from './page.ts';

// The plain HTML form parts outside the select family: what they say to a screen reader, what they leave behind when
// undone, and the states they once got wrong.

const PLAYGROUND = (name: string): string => new URL(`../dist/${name}.html`, import.meta.url).href;

let errors: string[] = [];

test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
});

test.afterEach(() => expect(errors).toEqual([]));

/** What the page's one polite announcer says now. */
const heard = (page: Page): Promise<string> =>
  page.evaluate(() =>
    [...document.querySelectorAll('[aria-live="polite"][aria-atomic="true"].cz-sr')]
      .map((region) => region.textContent ?? '')
      .join(' '),
  );

async function openDesign(page: Page): Promise<void> {
  await page.addInitScript(() => localStorage.clear());
  await page.goto(PLAYGROUND('design'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
}

/** Opens the design playground's colour picker from its fill field. */
async function openPicker(page: Page): Promise<void> {
  await openDesign(page);
  await page.click('.cz-color-field');
  await expect
    .poll(() => page.locator('#design-fill').evaluate((popover) => popover.matches(':popover-open')))
    .toBe(true);
}

test('a field error that opens later is said to a screen reader', async ({ page }) => {
  await openDocs(page);
  const email = page.locator('#email-input');
  await email.fill('asha@example.com');
  await expect(email).toHaveAttribute('aria-invalid', 'false');
  await email.fill('asha@');
  await email.blur();
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await expect.poll(() => heard(page)).toContain('Enter a full email address.');
});

test('a wrong code marks its input invalid and says so in the words the page gives, until it clears', async ({
  page,
}) => {
  await openDocs(page);
  const code = page.locator('#code-demo');
  const input = code.locator('input');
  const words = await code.getAttribute('data-label-error');
  expect(words).toBeTruthy();
  await input.click();
  await page.keyboard.type('123456');
  await expect(code).toHaveAttribute('data-state', 'error');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect.poll(() => heard(page)).toContain(words ?? '');
  // Cleared for another try, it is no longer invalid.
  await expect(input).toHaveValue('');
  await expect(input).not.toHaveAttribute('aria-invalid', 'true');
});

test('an emptied number field stays empty on leaving, so a required one can stop the form', async ({ page }) => {
  await openDocs(page);
  const seats = page.locator('#seats');
  await seats.fill('');
  await seats.blur();
  await expect(seats).toHaveValue('');
  // A number out of range is still pulled back in.
  await seats.fill('50');
  await seats.blur();
  await expect(seats).toHaveValue('20');
});

test('a read-only scrub field ignores the keys', async ({ page }) => {
  await openDesign(page);
  const x = page.locator('#design-x');
  const before = await x.inputValue();
  await x.evaluate((input) => input.setAttribute('readonly', ''));
  await x.focus();
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('PageUp');
  await expect(x).toHaveValue(before);
});

test('a scrub field undone mid-drag lets go: no more changes, no scrubbing mark', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Element.prototype, 'requestPointerLock', { value: undefined, configurable: true });
  });
  await openDesign(page);
  const root = page.locator('label:has(#design-x)');
  const box = await root.locator('.cz-scrub-handle').boundingBox();
  if (!box) throw new Error('no handle');
  await page.mouse.move(box.x + 6, box.y + 6);
  await page.mouse.down();
  for (let i = 1; i <= 4; i++) await page.mouse.move(box.x + 6 + i * 4, box.y + 6);
  await expect(root).toHaveAttribute('data-scrubbing', '');
  const after = await root.evaluate(async (label) => {
    const input = label.querySelector('input') as HTMLInputElement;
    const handle = label.querySelector('.cz-scrub-handle') as HTMLElement;
    let changes = 0;
    input.addEventListener('input', () => changes++);
    const home = label.parentElement as HTMLElement;
    // Out of the page, enhance() undoes it.
    label.remove();
    await new Promise((resolve) => setTimeout(resolve, 50));
    const { left, top } = handle.getBoundingClientRect();
    for (let i = 1; i <= 5; i++) {
      handle.dispatchEvent(
        new PointerEvent('pointermove', { clientX: left + 40 + i * 10, clientY: top, bubbles: true }),
      );
    }
    home.prepend(label);
    return { changes, scrubbing: label.hasAttribute('data-scrubbing') };
  });
  await page.mouse.up();
  expect(after).toEqual({ changes: 0, scrubbing: false });
});

test('the colour area reads its value out in the words the page gives', async ({ page }) => {
  await openPicker(page);
  const area = page.locator('#design-fill .cz-color-area');
  await page.locator('#design-fill .cz-color').evaluate((picker) => {
    picker.setAttribute('data-label-area', 'S {saturation} B {brightness}');
  });
  await area.focus();
  await page.keyboard.press('ArrowRight');
  await expect(area).toHaveAttribute('aria-valuetext', 'S 1 B 9');
});

test('Home and End take the colour bars to their ends', async ({ page }) => {
  await openPicker(page);
  const hue = page.locator('#design-fill .cz-color-bar[data-channel="hue"]');
  const alpha = page.locator('#design-fill .cz-color-bar[data-channel="alpha"]');
  await hue.focus();
  await page.keyboard.press('End');
  await expect(hue).toHaveAttribute('aria-valuenow', '360');
  await page.keyboard.press('Home');
  await expect(hue).toHaveAttribute('aria-valuenow', '0');
  await alpha.focus();
  await page.keyboard.press('Home');
  await expect(alpha).toHaveAttribute('aria-valuenow', '0');
  await page.keyboard.press('End');
  await expect(alpha).toHaveAttribute('aria-valuenow', '100');
});

test('the swatch of the colour in force is marked pressed, for forced colours and screen readers', async ({ page }) => {
  await openPicker(page);
  const chips = page.locator('#design-fill .cz-color-chip');
  await expect(chips.first()).toHaveAttribute('aria-pressed', 'true');
  await page.click('#design-fill .cz-color-chip[data-value="#2563eb"]');
  await expect(page.locator('#design-fill .cz-color-chip[data-value="#2563eb"]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(chips.first()).toHaveAttribute('aria-pressed', 'false');
});

test('without anchor positioning, an open picker follows its field', async ({ page }) => {
  await page.addInitScript(() => {
    const supports = CSS.supports.bind(CSS);
    CSS.supports = ((...args: [string, string?]) =>
      /anchor|position-area/.test(args.join(' ')) ? false : supports(...(args as [string]))) as typeof CSS.supports;
  });
  await openDesign(page);
  // The stub fools the script only; this takes the browser's own anchor positioning away as well.
  await page.addStyleTag({ content: '* { position-area: none !important; position-try-fallbacks: none !important; }' });
  await page.click('.cz-color-field');
  // Where the picker belongs: level with its field, kept inside the window.
  const gap = (): Promise<number> =>
    page.evaluate(() => {
      const field = document.querySelector('.cz-color-field')?.getBoundingClientRect();
      const popover = document.getElementById('design-fill')?.getBoundingClientRect();
      if (!field || !popover) return -1;
      const top = Math.max(8, Math.min(field.top, innerHeight - popover.height - 8));
      return Math.round(Math.abs(popover.top - top));
    });
  await expect.poll(gap).toBe(0);
  await page.evaluate(() => {
    const field = document.querySelector<HTMLElement>('.cz-color-field');
    if (field) field.style.marginTop = '40px';
    window.dispatchEvent(new Event('resize'));
  });
  await expect.poll(gap).toBe(0);
});

test('a colour picker undone mid-drag lets go: no more changes, no dragging mark', async ({ page }) => {
  await openPicker(page);
  const area = page.locator('#design-fill .cz-color-area');
  const box = await area.boundingBox();
  if (!box) throw new Error('no area');
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 40, box.y + 30);
  await expect(area).toHaveAttribute('data-dragging', '');
  const after = await page.evaluate(async () => {
    const picker = document.querySelector('#design-fill .cz-color') as HTMLElement;
    const surface = picker.querySelector('.cz-color-area') as HTMLElement;
    const home = picker.parentElement as HTMLElement;
    let changes = 0;
    picker.addEventListener('cz:input', () => changes++);
    picker.remove();
    await new Promise((resolve) => setTimeout(resolve, 50));
    for (let i = 1; i <= 5; i++) {
      surface.dispatchEvent(new PointerEvent('pointermove', { clientX: 10 + i * 10, clientY: 10, bubbles: true }));
    }
    home.append(picker);
    return { changes, dragging: surface.hasAttribute('data-dragging') };
  });
  await page.mouse.up();
  expect(after).toEqual({ changes: 0, dragging: false });
});
