import { expect, type Page, test } from '@playwright/test';
import { addMarkup, openDocs, openPlayground, said } from './page.ts';

// The plain HTML form parts outside the select family: what they say to a screen reader, what they leave behind when
// undone, and the states they once got wrong.

async function openDesign(page: Page): Promise<void> {
  await page.addInitScript(() => localStorage.clear());
  await openPlayground(page, 'design');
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
  await expect(said(page)).toContainText('Enter a full email address.');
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
  await expect(said(page)).toContainText(words ?? '');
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

test('one full code is reported once, however many keys come after it', async ({ page }) => {
  await openDocs(page);
  const code = page.locator('#code-demo');
  await code.evaluate((root) => {
    root.setAttribute('data-told', '0');
    root.addEventListener('cz:complete', () => root.setAttribute('data-told', String(Number(root.dataset.told) + 1)));
  });
  await code.locator('input').click();
  await page.keyboard.type('1234567');
  await expect(code).toHaveAttribute('data-told', '1');
});

test('a number field never writes -0', async ({ page }) => {
  await openDocs(page);
  await addMarkup(
    page,
    `<div class="cz-number" id="drift"><button class="cz-number-step" type="button" data-step="down" tabindex="-1" aria-label="Less">-</button><input type="number" step="0.1" aria-label="Drift" value="0.2"><button class="cz-number-step" type="button" data-step="up" tabindex="-1" aria-label="More">+</button></div>`,
  );
  const input = page.locator('#drift input');
  await input.fill('-0.04');
  await input.blur();
  await expect(input).toHaveValue('0.0');
});

test('a scrub field sends one change, with the number it worked out', async ({ page }) => {
  await openDesign(page);
  const x = page.locator('#design-x');
  await x.evaluate((input) => {
    const sent: string[] = [];
    Object.assign(window, { sent });
    input.addEventListener('change', () => sent.push((input as HTMLInputElement).value));
  });
  await x.click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.type('5+5');
  await page.keyboard.press('Tab');
  await expect(x).toHaveValue('10');
  expect(await page.evaluate(() => (window as unknown as { sent: string[] }).sent)).toEqual(['10']);
});

test('the colour picker tells one change once, and an emptied percent field keeps the opacity', async ({ page }) => {
  await openPicker(page);
  const picker = page.locator('#design-fill .cz-color');
  await picker.evaluate((root) => {
    root.setAttribute('data-told', '0');
    root.addEventListener('cz:change', () => root.setAttribute('data-told', String(Number(root.dataset.told) + 1)));
  });
  const percent = picker.locator('.cz-color-percent');
  const alpha = picker.locator('.cz-color-bar[data-channel="alpha"]');
  await percent.fill('50');
  await percent.press('Enter');
  await percent.press('Tab');
  await expect(alpha).toHaveAttribute('aria-valuenow', '50');
  await expect(picker).toHaveAttribute('data-told', '1');
  await percent.fill('');
  await percent.press('Enter');
  await expect(alpha).toHaveAttribute('aria-valuenow', '50');
  await expect(percent).toHaveValue('50');
  await expect(picker).toHaveAttribute('data-told', '1');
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
    // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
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
    await new Promise((resolve) => requestAnimationFrame(resolve));
    for (let i = 1; i <= 5; i++) {
      surface.dispatchEvent(new PointerEvent('pointermove', { clientX: 10 + i * 10, clientY: 10, bubbles: true }));
    }
    home.append(picker);
    return { changes, dragging: surface.hasAttribute('data-dragging') };
  });
  await page.mouse.up();
  expect(after).toEqual({ changes: 0, dragging: false });
});

test('limits and a step changed later count at once in a number field and a scrub field, and a wrong number is tinted', async ({
  page,
}) => {
  await openDesign(page);
  await addMarkup(
    page,
    `<div class="cz-number" id="late-limit" style="position: fixed; z-index: 9; inset: 0 auto auto 0"><button class="cz-number-step" type="button" data-step="down" tabindex="-1" aria-label="Fewer">-</button><input type="number" min="0" max="20" aria-label="Seats" value="4"><button class="cz-number-step" type="button" data-step="up" tabindex="-1" aria-label="More">+</button></div>`,
  );
  const seats = page.locator('#late-limit input');
  const more = page.locator('#late-limit [data-step="up"]');
  await seats.evaluate((input) => input.setAttribute('max', '5'));
  await more.click();
  await expect(seats).toHaveValue('5');
  await expect(more).toBeDisabled();
  await seats.evaluate((input) => {
    input.setAttribute('max', '20');
    input.setAttribute('step', '3');
  });
  await expect(more).toBeEnabled();
  await more.click();
  await expect(seats).toHaveValue('8');
  const tint = (): Promise<string> =>
    page.locator('#late-limit').evaluate((field) => getComputedStyle(field).backgroundColor);
  const plain = await tint();
  await seats.evaluate((input) => input.setAttribute('aria-invalid', 'true'));
  await expect.poll(tint).not.toBe(plain);

  const x = page.locator('#design-x');
  await x.evaluate((input) => input.setAttribute('data-max', '10'));
  await expect(x).toHaveAttribute('aria-valuemax', '10');
  await x.fill('50');
  await x.press('Enter');
  await expect(x).toHaveValue('10');
});

test('a short hex with its opacity, such as #f008, keeps it', async ({ page }) => {
  await openPicker(page);
  const picker = page.locator('#design-fill .cz-color');
  const hex = picker.locator('.cz-color-hex');
  await hex.fill('#f008');
  await hex.press('Enter');
  await expect(picker.locator('.cz-color-percent')).toHaveValue('53');
  await expect(picker.locator('.cz-color-bar[data-channel="alpha"]')).toHaveAttribute('aria-valuenow', '53');
});
