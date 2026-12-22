import { expect, type Locator, type Page, test } from '@playwright/test';
import { addMarkup, nextFrame, openPlayground as open, said } from './page.ts';

// The canvas, the split view, the ribbon and the title bar: what a keyboard and a screen reader get from them, what
// they leave behind once undone, and the events they hear from each other when they nest.

test.beforeEach(async ({ page }) => {
  // Motion lands at once, so what is checked is where things end up.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.clear());
});

const object = (page: Page, id: string): Locator => page.locator(`#design-canvas [data-id="${id}"]`);
const activeId = (canvas: Locator): Promise<string | null> =>
  canvas.evaluate((root) => {
    const id = root.getAttribute('aria-activedescendant');
    return id ? (document.getElementById(id)?.dataset.id ?? null) : null;
  });
const selectedIds = (canvas: Locator): Promise<string[]> =>
  canvas.evaluate((root) =>
    [...root.querySelectorAll<HTMLElement>('[data-cz-select][aria-selected="true"]')].map(
      (item) => item.dataset.id ?? '',
    ),
  );
const marked = (canvas: Locator): Promise<string[]> =>
  canvas.evaluate((root) =>
    [...root.querySelectorAll<HTMLElement>('[data-selected]')].map((item) => item.dataset.id ?? ''),
  );

test.describe('canvas', () => {
  test('is a named list of its objects, each reached, chosen, moved and resized from the keys', async ({ page }) => {
    await open(page, 'design');
    const canvas = page.locator('#design-canvas');
    await expect(canvas).toHaveRole('listbox');
    await expect(canvas).toHaveAccessibleName('Canvas');
    await expect(canvas).toHaveAttribute('aria-multiselectable', 'true');
    // Every visible object is an option the list owns, in reading order, frames and what they hold alike.
    const owned = await canvas.evaluate((root) => {
      const ids = (root.getAttribute('aria-owns') ?? '').split(/\s+/).filter(Boolean);
      return ids.map((id) => {
        const item = document.getElementById(id);
        return `${item?.dataset.id} ${item?.getAttribute('role')} ${item?.getAttribute('aria-selected')}`;
      });
    });
    expect(owned.slice(0, 3)).toEqual(['desk option false', 'nav option false', 'title option true']);
    expect(owned).toHaveLength(15);

    // Tab arrives from the handle before it, on the object already chosen, and Tab moves on through the objects.
    await page.locator('#design-layers + .cz-split-handle').focus();
    await page.keyboard.press('Tab');
    await expect(canvas).toBeFocused();
    expect(await activeId(canvas)).toBe('title');
    await page.keyboard.press('Tab');
    expect(await activeId(canvas)).toBe('lede');
    await expect(canvas).toBeFocused();
    // Focus shows: a plate lands on the object the keys are on.
    const plate = canvas.locator('.cz-canvas-focus');
    await expect(plate).toHaveAttribute('data-shown', '');
    await expect(plate).toBeVisible();
    const [shown, lede] = await Promise.all([plate.boundingBox(), object(page, 'lede').boundingBox()]);
    expect(Math.abs((shown?.x ?? 0) - (lede?.x ?? 99))).toBeLessThan(2);
    expect(Math.abs((shown?.width ?? 0) - (lede?.width ?? 99))).toBeLessThan(2);

    // Enter chooses it alone; Shift adds the next one.
    await page.keyboard.press('Enter');
    expect(await selectedIds(canvas)).toEqual(['lede']);
    expect(await marked(canvas)).toEqual(['lede']);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Enter');
    expect(await selectedIds(canvas)).toEqual(['lede', 'cta']);

    // Arrows nudge what is chosen.
    const left = (id: string): Promise<number> => object(page, id).evaluate((item: HTMLElement) => item.offsetLeft);
    const [lede0, cta0] = [await left('lede'), await left('cta')];
    await page.keyboard.press('ArrowRight');
    expect([await left('lede'), await left('cta')]).toEqual([lede0 + 1, cta0 + 1]);
    await expect(said(page)).toContainText('Lede and Button moved');

    // Escape lets go of all of it, the marks too.
    await page.keyboard.press('Escape');
    expect(await selectedIds(canvas)).toEqual([]);
    expect(await marked(canvas)).toEqual([]);

    // Space chooses as it is let go, and Alt with the arrows resizes.
    await page.keyboard.press('Space');
    expect(await selectedIds(canvas)).toEqual(['cta']);
    const size = (): Promise<[number, number]> =>
      object(page, 'cta').evaluate((item: HTMLElement): [number, number] => [item.offsetWidth, item.offsetHeight]);
    const [w, h] = await size();
    await page.keyboard.press('Alt+ArrowRight');
    await page.keyboard.press('Alt+Shift+ArrowDown');
    expect(await size()).toEqual([w + 1, h + 10]);
    await expect(said(page)).toContainText(`Button resized to ${w + 1} by ${h + 10}`);

    // Past the last object, Tab leaves the canvas.
    await page.keyboard.press('End');
    expect(await activeId(canvas)).toBe('p-art');
    await page.keyboard.press('Tab');
    await expect(canvas).not.toBeFocused();
  });

  test('Space pans only while focus is in the canvas, not on a button elsewhere', async ({ page }) => {
    await open(page, 'design');
    const canvas = page.locator('#design-canvas');
    await canvas.hover();
    const share = page.locator('#design .cz-titlebar-end .cz-button', { hasText: 'Share' });
    await share.focus();
    // Whether the button's own Space went through, read once every listener has had the key.
    await share.evaluate((button) => {
      button.addEventListener(
        'keydown',
        // A frame on, the key has been through every listener.
        (event) => requestAnimationFrame(() => button.setAttribute('data-probe', String(!event.defaultPrevented))),
        { once: true },
      );
    });
    await page.keyboard.down(' ');
    await expect(share).toHaveAttribute('data-probe', 'true');
    await expect(canvas).not.toHaveAttribute('data-space', '');
    await page.keyboard.up(' ');
  });

  test('a locked object is never chosen, by the marquee, by the page or by the keys, and never changed', async ({
    page,
  }) => {
    await open(page, 'design');
    const canvas = page.locator('#design-canvas');
    const phone = object(page, 'phone');
    // Chosen, then locked: it leaves the selection, and the arrows leave it where it is.
    await canvas.evaluate(
      (root, item) => {
        root.dispatchEvent(new CustomEvent('cz:select-items', { detail: [item] }));
      },
      await phone.elementHandle(),
    );
    expect(await selectedIds(canvas)).toEqual(['phone']);
    await phone.evaluate((item) => item.setAttribute('data-locked', ''));
    await expect.poll(() => selectedIds(canvas)).toEqual([]);
    const before = await phone.evaluate((item: HTMLElement) => item.offsetLeft);
    await canvas.focus();
    await page.keyboard.press('ArrowRight');
    expect(await phone.evaluate((item: HTMLElement) => item.offsetLeft)).toBe(before);
    // The page cannot choose it either.
    await canvas.evaluate(
      (root, item) => {
        root.dispatchEvent(new CustomEvent('cz:select-items', { detail: [item] }));
      },
      await phone.elementHandle(),
    );
    expect(await selectedIds(canvas)).toEqual([]);
    // Nor can a marquee drawn across it.
    const box = await phone.boundingBox();
    const area = await canvas.boundingBox();
    if (!box || !area) throw new Error('no phone frame');
    await page.mouse.move(Math.min(box.x + box.width + 20, area.x + area.width - 4), box.y - 20);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
    await page.mouse.up();
    expect(await selectedIds(canvas)).toEqual([]);
    // Nor the keys: Enter on it says it is locked.
    await canvas.focus();
    await page.keyboard.press('End');
    for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft');
    expect(await activeId(canvas)).toBe('phone');
    await page.keyboard.press('Enter');
    expect(await selectedIds(canvas)).toEqual([]);
    await expect(phone).toHaveAttribute('aria-disabled', 'true');
    await expect(said(page)).toContainText('Home, phone is locked');
  });

  test('once undone it fires nothing and leaves no frame running', async ({ page }) => {
    await open(page, 'design');
    const outcome = await page.evaluate(async () => {
      const original = document.getElementById('design-canvas');
      if (!original) return null;
      const copy = original.cloneNode(true) as HTMLElement;
      copy.id = 'probe-canvas';
      for (const made of copy.querySelectorAll('.cz-selection, .cz-canvas-focus')) made.remove();
      let zooms = 0;
      copy.addEventListener('cz:zoom', () => (zooms += 1));
      original.parentElement?.append(copy);
      // enhance() wires it from its watch, a microtask away, and undoes it the same way, before its first frame.
      await Promise.resolve();
      await Promise.resolve();
      const wired = copy.querySelector('.cz-selection') !== null;
      copy.remove();
      // Twenty frames, any of which a loop left running would have fired on.
      for (let frame = 0; frame < 20; frame++) await new Promise((resolve) => requestAnimationFrame(resolve));
      return { wired, zooms };
    });
    expect(outcome).toEqual({ wired: true, zooms: 0 });
  });

  test('a drag ends when the canvas loses the pointer', async ({ page }) => {
    await open(page, 'design');
    const canvas = page.locator('#design-canvas');
    const lede = object(page, 'lede');
    const box = await lede.boundingBox();
    if (!box) throw new Error('no lede');
    await canvas.evaluate((root: HTMLElement) => {
      root.addEventListener('pointerdown', (event) => root.setAttribute('data-probe', String(event.pointerId)), {
        once: true,
      });
    });
    const left = (): Promise<number> => lede.evaluate((item: HTMLElement) => item.offsetLeft);
    const start = await left();
    await page.mouse.move(box.x + 10, box.y + 10);
    await page.mouse.down();
    await page.mouse.move(box.x + 60, box.y + 10, { steps: 4 });
    const dragged = await left();
    expect(dragged).toBeGreaterThan(start);
    await canvas.evaluate((root) => root.releasePointerCapture(Number(root.getAttribute('data-probe'))));
    await page.mouse.move(box.x + 160, box.y + 10, { steps: 4 });
    expect(await left()).toBe(dragged);
    await page.mouse.up();
  });

  test('its listeners take only their own events, not ones bubbling from what it holds', async ({ page }) => {
    await open(page, 'design');
    // The zoom read on each of a dozen frames: a zoom the event set off would show on one of them.
    const zoom = await page.locator('#design-canvas').evaluate(async (root) => {
      const read = (): number => Number(getComputedStyle(root).getPropertyValue('--cz-canvas-zoom'));
      const before = read();
      root
        .querySelector('[data-id="title"]')
        ?.dispatchEvent(new CustomEvent('cz:zoom-to', { bubbles: true, detail: 4 }));
      let most = 0;
      for (let frame = 0; frame < 12; frame++) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
        most = Math.max(most, Math.abs(read() - before));
      }
      return most;
    });
    expect(zoom).toBe(0);
  });
});

test.describe('canvas, undone and in other languages', () => {
  test('one that does not show as it is wired fits its objects once it does, and a choice is reported once', async ({
    page,
  }) => {
    await open(page, 'design');
    await addMarkup(
      page,
      `<div id="late-tab" hidden style="position: fixed; z-index: 9; inset: 0 auto auto 0"><div class="cz-canvas" id="late-canvas" aria-label="Late" data-label-selected="{name} selected" style="inline-size: 400px; block-size: 300px"><div class="cz-canvas-world"><div data-cz-select aria-label="Card" style="position: absolute; left: 1000px; top: 800px; width: 200px; height: 100px"></div></div></div></div>`,
    );
    const canvas = page.locator('#late-canvas');
    await expect(canvas).toHaveRole('listbox');
    await canvas.evaluate((root) => {
      root.setAttribute('data-told', '0');
      root.addEventListener('cz:select', () => root.setAttribute('data-told', String(Number(root.dataset.told) + 1)));
      (root.parentElement as HTMLElement).hidden = false;
    });
    const card = canvas.locator('[data-cz-select]');
    // Its middle is the canvas's middle: 200, 150.
    const off = async (): Promise<number> => {
      const box = await card.boundingBox();
      return box ? Math.abs(box.x + box.width / 2 - 200) + Math.abs(box.y + box.height / 2 - 150) : 99;
    };
    await expect.poll(off).toBeLessThan(2);
    await card.click();
    await card.click();
    await expect(canvas).toHaveAttribute('data-told', '1');
  });

  test('undone mid-marquee, it leaves no marquee behind', async ({ page }) => {
    await open(page, 'design');
    const canvas = page.locator('#design-canvas');
    const area = await canvas.boundingBox();
    if (!area) throw new Error('no canvas');
    // Empty space near the canvas's bottom end, dragged up and in.
    const x = area.x + area.width - 12;
    const y = area.y + area.height - 12;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 60, y - 40, { steps: 5 });
    await expect(canvas.locator('.cz-marquee')).toHaveCount(1);
    const left = await canvas.evaluate(async (root) => {
      const home = root.parentElement as HTMLElement;
      const next = root.nextSibling;
      root.remove();
      // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const marquees = root.querySelectorAll('.cz-marquee').length;
      home.insertBefore(root, next);
      return marquees;
    });
    await page.mouse.up();
    expect(left).toBe(0);
  });

  test('the size under the selection is written with the page’s digits', async ({ page }) => {
    await open(page, 'design');
    const canvas = page.locator('#design-canvas');
    await canvas.evaluate(
      (root, item) => {
        root.setAttribute('lang', 'ar-EG');
        root.dispatchEvent(new CustomEvent('cz:select-items', { detail: [item] }));
      },
      await object(page, 'phone').elementHandle(),
    );
    await expect(canvas.locator('.cz-selection-size')).toHaveText(/^[\u0660-\u0669]+ × [\u0660-\u0669]+$/);
  });
});

test.describe('split', () => {
  test('a drag ends when the handle loses the pointer, and stops with the disposer', async ({ page }) => {
    await open(page, 'design');
    const handle = page.locator('#design-layers + .cz-split-handle');
    const box = await handle.boundingBox();
    if (!box) throw new Error('no handle');
    await handle.evaluate((element: HTMLElement) => {
      element.addEventListener('pointerdown', (event) => element.setAttribute('data-probe', String(event.pointerId)), {
        once: true,
      });
    });
    await page.mouse.move(box.x + box.width / 2, box.y + 200);
    await page.mouse.down();
    await page.mouse.move(box.x + 40, box.y + 200, { steps: 4 });
    await expect(handle).toHaveAttribute('data-dragging', '');
    await handle.evaluate((element) => element.releasePointerCapture(Number(element.getAttribute('data-probe'))));
    // The loss arrives with the pointer's next event, as browsers settle capture changes.
    await page.mouse.move(box.x + 44, box.y + 200);
    await expect(handle).not.toHaveAttribute('data-dragging', '');
    await page.mouse.up();

    // Undone in the middle of a drag, the handle hears no more of it and the pane keeps the size it was written with.
    await page.mouse.move(box.x + box.width / 2, box.y + 200);
    await page.mouse.down();
    const size = await handle.evaluate(async (element) => {
      const pane = document.getElementById('design-layers');
      element.closest('.cz-split')?.remove();
      // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
      await new Promise((resolve) => requestAnimationFrame(resolve));
      element.dispatchEvent(
        new PointerEvent('pointermove', { clientX: 600, clientY: 200, pointerId: 1, bubbles: true }),
      );
      // A frame on, anything the move set off has run.
      await new Promise((resolve) => requestAnimationFrame(resolve));
      return pane?.style.getPropertyValue('--cz-pane-size') ?? null;
    });
    expect(size).toBe('');
    await page.mouse.up();
  });

  test('the handle resizes from the keys the right way round on a right-to-left page', async ({ page }) => {
    await open(page, 'design');
    await page.locator('#design').evaluate((app) => app.setAttribute('dir', 'rtl'));
    const pane = page.locator('#design-layers');
    const handle = page.locator('#design-layers + .cz-split-handle');
    const width = (): Promise<number> => pane.evaluate((element) => element.getBoundingClientRect().width);
    // The layers come first, so on this page they sit on the right with the handle at their left edge.
    const [paneBox, handleBox] = [await pane.boundingBox(), await handle.boundingBox()];
    if (!paneBox || !handleBox) throw new Error('no pane');
    expect(handleBox.x + handleBox.width / 2).toBeLessThan(paneBox.x + paneBox.width / 2);
    const before = await width();
    await handle.focus();
    await page.keyboard.press('ArrowLeft');
    await expect.poll(width).toBeGreaterThan(before);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect.poll(width).toBeLessThan(before);
  });

  test("a handle with no name of its own takes the split's words, never English from the kit", async ({ page }) => {
    await open(page, 'design');
    const name = await page.evaluate(async () => {
      const split = document.createElement('div');
      split.className = 'cz-split';
      split.dataset.labelResize = 'Redimensionner';
      split.innerHTML =
        '<section class="cz-pane" data-size="200"></section><hr class="cz-split-handle"><section class="cz-pane"></section>';
      document.body.append(split);
      // enhance() wires it as it hears it arrive; a frame on, that has run.
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const label = split.querySelector('.cz-split-handle')?.getAttribute('aria-label');
      split.remove();
      return label;
    });
    expect(name).toBe('Redimensionner');
  });
});

test.describe('split, at its edges', () => {
  test('a pane may close to nothing with data-min="0", and a memory that holds nothing useful is no memory', async ({
    page,
  }) => {
    await page.addInitScript(() => localStorage.setItem('cz-split:zero', 'null'));
    await open(page, 'design');
    await addMarkup(
      page,
      '<div class="cz-split" id="zero-split" data-persist="zero" data-label-resize="Resize" style="inline-size: 600px; block-size: 80px"><section class="cz-pane" data-size="200" data-min="0"></section><hr class="cz-split-handle"><section class="cz-pane"></section></div>',
    );
    const handle = page.locator('#zero-split .cz-split-handle');
    await expect(handle).toHaveAttribute('aria-valuemin', '0');
    await expect(handle).toHaveAttribute('aria-valuenow', '200');
    await handle.focus();
    await page.keyboard.press('Home');
    await expect(handle).toHaveAttribute('aria-valuenow', '0');
  });
});

test.describe('ribbon', () => {
  test('a menu opened from a folded ribbon keeps the panel it hangs from, and a plain command closes it', async ({
    page,
  }) => {
    await open(page, 'docs-app');
    const ribbon = page.locator('.cz-ribbon');
    await ribbon.locator('[data-ribbon-fold]').click();
    await ribbon.getByRole('tab').first().click();
    await expect(ribbon).toHaveAttribute('data-peek', '');
    const font = ribbon.locator('.cz-ribbon-panel:not([hidden]) [popovertarget]').first();
    await font.click();
    const menu = page.locator(`[id="${await font.getAttribute('popovertarget')}"]`);
    await expect(menu).toBeVisible();
    await expect(ribbon).toHaveAttribute('data-peek', '');
    // Escape closes the menu alone.
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(ribbon).toHaveAttribute('data-peek', '');
    await ribbon.locator('.cz-ribbon-panel:not([hidden]) .cz-button:not([popovertarget])').first().click();
    await expect(ribbon).not.toHaveAttribute('data-peek', '');
  });

  test("a folded ribbon's open panel closes on Escape and when focus leaves it", async ({ page }) => {
    await open(page, 'docs-app');
    const ribbon = page.locator('.cz-ribbon');
    const fold = ribbon.locator('[data-ribbon-fold]');
    await fold.click();
    await expect(ribbon).toHaveAttribute('data-folded', '');
    await expect(fold).toHaveAttribute('aria-pressed', 'true');
    const tab = ribbon.getByRole('tab').nth(1);
    await tab.click();
    await expect(ribbon).toHaveAttribute('data-peek', '');
    await expect(tab).toHaveAttribute('aria-expanded', 'true');
    // Escape closes it and leaves focus on its tab.
    await page.keyboard.press('Escape');
    await expect(ribbon).not.toHaveAttribute('data-peek', '');
    await expect(tab).toBeFocused();
    await expect(tab).toHaveAttribute('aria-expanded', 'false');
    // Open again, it closes when focus moves out to the page.
    await page.keyboard.press('Enter');
    await expect(ribbon).toHaveAttribute('data-peek', '');
    await page.locator('#docs-page').focus();
    await expect(ribbon).not.toHaveAttribute('data-peek', '');
  });
});

test.describe('ribbon keys', () => {
  test('the arrows move among visible, enabled tabs only, and one tab is the Tab stop as tabs come, go and hide', async ({
    page,
  }) => {
    await open(page, 'docs-app');
    const ribbon = page.locator('.cz-ribbon');
    // Every tab by its place, hidden ones too, which a role query leaves out.
    const tabs = ribbon.locator('[role="tab"]');
    const stops = (): Promise<number> =>
      ribbon.evaluate((root) => root.querySelectorAll('[role="tab"][tabindex="0"]').length);
    expect(await tabs.count()).toBeGreaterThanOrEqual(3);
    // The second tab hides, as a contextual tab does: the arrow goes past it.
    await tabs.nth(1).evaluate((tab) => tab.setAttribute('hidden', ''));
    await tabs.first().click();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(2)).toBeFocused();
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
    expect(await stops()).toBe(1);
    // A disabled tab is passed over the other way too.
    await tabs.first().evaluate((tab) => tab.setAttribute('disabled', ''));
    await page.keyboard.press('Home');
    await expect(tabs.nth(2)).toBeFocused();
    await tabs.first().evaluate((tab) => tab.removeAttribute('disabled'));
    // A tab added later is not a Tab stop of its own; nor is one shown again.
    await ribbon.locator('.cz-ribbon-tabs').evaluate((strip) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'cz-ribbon-tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', 'false');
      tab.textContent = 'Table';
      strip.querySelector('.cz-ribbon-end')?.before(tab);
    });
    await tabs.nth(1).evaluate((tab) => tab.removeAttribute('hidden'));
    await expect(tabs.last()).toHaveAttribute('tabindex', '-1');
    await expect(tabs.nth(1)).toHaveAttribute('tabindex', '-1');
    expect(await stops()).toBe(1);
    // The chosen tab hidden or taken out: the stop moves to the first tab that can take it.
    await tabs.nth(2).evaluate((tab) => tab.setAttribute('hidden', ''));
    await expect(tabs.first()).toHaveAttribute('tabindex', '0');
    expect(await stops()).toBe(1);
  });
});

test.describe('events', () => {
  test("a pane's cz:resize handler ignores the canvas's, which shares the name", async ({ page }) => {
    await open(page, 'desktop');
    await page.evaluate(() => {
      document
        .querySelector('.cz-split')
        ?.dispatchEvent(new CustomEvent('cz:resize', { bubbles: true, detail: { items: [] } }));
    });
    // A handler that took the canvas's event for its own would throw by the next frame, and the watched console fails
    // the test.
    await nextFrame(page);
  });
});
