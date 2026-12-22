import {
  type Browser,
  type BrowserContext,
  type CDPSession,
  devices,
  expect,
  type Locator,
  type Page,
  test,
} from '@playwright/test';
import { holdsStill, motionEnds, nextFrame, openDocs, openPlayground } from './page.ts';

// The kit on a phone: WebKit as an iPhone and Chromium as a Pixel, both with touch and a coarse pointer. Playwright
// taps in both, but moves a finger only through Chromium's own protocol, so the drags are pinned there.
const settles = { timeout: 3000 } as const;

let context: BrowserContext | null = null;

async function phone(browser: Browser, browserName: string): Promise<Page> {
  context = await browser.newContext(browserName === 'webkit' ? devices['iPhone 15'] : devices['Pixel 7']);
  return context.newPage();
}

test.afterEach(async () => {
  await context?.close();
  context = null;
});

/** Taps the middle of an element, or a point along it, once it is in view. */
async function tap(page: Page, target: Locator, along = 0.5): Promise<void> {
  await target.scrollIntoViewIfNeeded();
  const box = await target.boundingBox();
  if (!box) throw new Error('nothing to tap');
  await page.touchscreen.tap(box.x + box.width * along, box.y + box.height / 2);
}

/** One finger, moved through Chromium's touch protocol: down, along a path, and up. */
async function finger(page: Page): Promise<{
  down: (x: number, y: number) => Promise<void>;
  move: (x: number, y: number) => Promise<void>;
  up: () => Promise<void>;
}> {
  const cdp: CDPSession = await page.context().newCDPSession(page);
  const send = async (type: 'touchStart' | 'touchMove' | 'touchEnd', x = 0, y = 0): Promise<void> => {
    await cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  };
  return {
    down: (x, y) => send('touchStart', x, y),
    move: async (x, y) => {
      await send('touchMove', x, y);
      // One move a frame, as a real finger reports them.
      await nextFrame(page);
    },
    up: () => send('touchEnd'),
  };
}

test('a tap leaves no hover look behind', async ({ browser, browserName }) => {
  const page = await phone(browser, browserName);
  await openDocs(page);
  // What hover would change on each: its tone, ink, line and lift, and the arrow it nudges.
  const look = (target: Locator) =>
    target.evaluate((element) =>
      [element, ...element.querySelectorAll(':scope svg:not(.cz-copy-icon)')]
        .map((part) => {
          const style = getComputedStyle(part);
          return [
            style.backgroundColor,
            style.backgroundSize,
            style.color,
            style.translate,
            style.scale,
            style.rotate,
          ].join(' ');
        })
        .join(' / '),
    );
  for (const selector of [
    '#breadcrumbs .cz-breadcrumbs a >> nth=1',
    '#link .cz-link >> nth=0',
    '#card a.cz-card',
    '#copy .cz-copy >> nth=0',
  ]) {
    const target = page.locator(selector);
    await target.scrollIntoViewIfNeeded();
    const rest = await look(target);
    await tap(page, target);
    // Sticky after a tap (iOS keeps :hover on what was touched), yet it looks as it did before.
    await expect.poll(() => look(target), { ...settles, message: selector }).toBe(rest);
  }
});

test('a glide plate does not chase a finger', async ({ browser, browserName }) => {
  const page = await phone(browser, browserName);
  await openDocs(page);
  // The table's wash follows a mouse over its rows; a finger landing on a row never brings it.
  await page.locator('#invoices').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const plate = document.querySelector('#invoices > .cz-glide') as HTMLElement;
    const seen = { shown: plate.hasAttribute('data-shown') };
    Object.assign(window, { seen });
    new MutationObserver(() => {
      seen.shown ||= plate.hasAttribute('data-shown');
    }).observe(plate, { attributes: true });
  });
  for (const row of [1, 2]) await tap(page, page.locator('#invoices tbody tr').nth(row), 0.2);
  // Once what the taps set moving has stopped, the wash never showed.
  await motionEnds(page.locator('#invoices'));
  expect(await page.evaluate(() => (window as unknown as { seen: { shown: boolean } }).seen.shown)).toBe(false);

  // A finger held on a tab, then sliding off it, leaves the plate on the chosen tab.
  if (browserName !== 'chromium') return;
  const onChosen = () =>
    page.evaluate(() => {
      const plate = document.querySelector('.cz-tabs-list > .cz-glide')?.getBoundingClientRect();
      const chosen = document.querySelector('.cz-tabs-list [aria-selected="true"]');
      const box = chosen?.getBoundingClientRect();
      return chosen?.id === 'tab-1' && !!plate && !!box && Math.abs(plate.left - box.left) < 1;
    });
  const plate = page.locator('.cz-tabs-list > .cz-glide');
  await page.locator('#tab-3').scrollIntoViewIfNeeded();
  const tab = await page.locator('#tab-3').boundingBox();
  if (!tab) throw new Error('no tab');
  const hand = await finger(page);
  await hand.down(tab.x + tab.width / 2, tab.y + tab.height / 2);
  // A plate that chased the finger would be on its way by the next frame; this one holds still on the chosen tab.
  await holdsStill(plate);
  expect(await onChosen()).toBe(true);
  for (let step = 1; step <= 6; step++) await hand.move(tab.x + tab.width / 2, tab.y + tab.height / 2 + step * 24);
  await hand.up();
  await holdsStill(plate);
  expect(await onChosen()).toBe(true);
});

test('touch-down presses at once', async ({ browser, browserName }) => {
  // WebKit applies :active as the finger lands, as an iPhone does; Chromium's touch emulation applies it only now and then.
  test.skip(browserName !== 'webkit', "Chromium's touch emulation does not apply :active reliably");
  const page = await phone(browser, browserName);
  await openDocs(page);
  // A control's look, taken without its transitions, when the finger lands and on the frame after: either differs
  // from its rest look, so the press shows in the first frame.
  const press = async (target: Locator): Promise<boolean> => {
    await target.scrollIntoViewIfNeeded();
    const pressed = target.evaluate(
      (element) =>
        new Promise<boolean>((resolve) => {
          const read = (): string => {
            const own = (element as HTMLElement).style;
            const before = own.transition;
            own.transition = 'none';
            const style = getComputedStyle(element);
            const look = [style.backgroundColor, style.color, style.scale, style.translate].join(' ');
            own.transition = before;
            return look;
          };
          const rest = read();
          document.addEventListener(
            'pointerdown',
            () => {
              const down = read();
              requestAnimationFrame(() => resolve(down !== rest || read() !== rest));
            },
            { capture: true, once: true },
          );
        }),
    );
    await tap(page, target);
    return pressed;
  };
  for (const selector of [
    '#button .cz-button >> nth=0',
    '#tabs #tab-2',
    '#breadcrumbs .cz-breadcrumbs a >> nth=0',
    '#accordion .cz-accordion summary >> nth=1',
    '#invoices .cz-table-sort >> nth=0',
    '#copy .cz-copy >> nth=1',
  ]) {
    expect(await press(page.locator(selector)), selector).toBe(true);
  }
});

test('fields type at 16 px on a touch screen, and labels keep their size', async ({ browser, browserName }) => {
  const page = await phone(browser, browserName);
  await openDocs(page);
  const sizes = await page.evaluate(() => {
    const fields = [
      '#name-input',
      '#notes-input',
      '#seats',
      '#city-input',
      '#invite-input',
      '#code-demo input',
      '#chat-composer textarea',
      '.cz-command-search input',
    ];
    const size = (selector: string) => {
      const element = document.querySelector(selector);
      return element ? getComputedStyle(element).fontSize : 'missing';
    };
    return {
      fields: Object.fromEntries(fields.map((selector) => [selector, size(selector)])),
      label: size('.cz-field-label'),
      text: getComputedStyle(document.documentElement).getPropertyValue('--cz-text').trim(),
    };
  });
  for (const [field, size] of Object.entries(sizes.fields)) expect(size, field).toBe('16px');
  expect(sizes.label).toBe(sizes.text);
  expect(sizes.text).not.toBe('16px');
});

test('the colour swatches’ finger targets never cover each other', async ({ browser, browserName }) => {
  const page = await phone(browser, browserName);
  await openDocs(page);
  // A picker's row of swatches, as wide as a picker is.
  const overlaps = await page.evaluate(() => {
    const holder = document.createElement('div');
    holder.style.width = '232px';
    const list = document.createElement('div');
    list.className = 'cz-color-swatches';
    for (const colour of ['#111111', '#dc2626', '#ea580c', '#ca8a04', '#16a34a', '#2563eb', '#7c3aed', '#db2777']) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'cz-color-chip';
      chip.setAttribute('aria-label', colour);
      chip.style.setProperty('--cz-swatch', colour);
      list.append(chip);
    }
    holder.append(list);
    document.body.append(holder);
    // Each target is at least 44 px square about its swatch's middle: two cover each other when their middles are
    // nearer than that both ways.
    const middles = [...list.children].map((chip) => {
      const box = chip.getBoundingClientRect();
      const target = getComputedStyle(chip, '::after');
      return {
        name: chip.getAttribute('aria-label'),
        x: box.x + box.width / 2,
        y: box.y + box.height / 2,
        width: Number.parseFloat(target.width),
        height: Number.parseFloat(target.height),
      };
    });
    const found: string[] = [];
    middles.forEach((a, i) => {
      for (const b of middles.slice(i + 1)) {
        const apartX = Math.abs(a.x - b.x) - (a.width + b.width) / 2;
        const apartY = Math.abs(a.y - b.y) - (a.height + b.height) / 2;
        if (apartX < -0.5 && apartY < -0.5) found.push(`${a.name} and ${b.name}`);
      }
    });
    holder.remove();
    return { found, sized: middles.every((one) => one.width >= 44 && one.height >= 44) };
  });
  expect(overlaps).toEqual({ found: [], sized: true });
});

test('a tap puts a slider where it tapped', async ({ browser, browserName }) => {
  const page = await phone(browser, browserName);
  await openDocs(page);
  const slider = page.locator('#volume-input');
  await tap(page, slider, 0.25);
  await expect.poll(() => slider.inputValue().then(Number), settles).toBeLessThan(35);
  await tap(page, slider, 0.75);
  await expect.poll(() => slider.inputValue().then(Number), settles).toBeGreaterThan(65);
});

test('a slider hands a finger to its script only once the script has it, and a disabled one stays put', async ({
  browser,
  browserName,
}) => {
  const page = await phone(browser, browserName);
  await openDocs(page);
  const slider = page.locator('#volume-input');
  await slider.scrollIntoViewIfNeeded();
  const takes = await page.evaluate(() => {
    const input = document.getElementById('volume-input') as HTMLInputElement;
    const wrap = input.parentElement as HTMLElement;
    // A slider the script has not reached (rendered on the server, added later, or styles alone) keeps the native one.
    const bare = wrap.cloneNode(true) as HTMLElement;
    bare.removeAttribute('data-cz-slide');
    wrap.after(bare);
    const result = {
      wired: wrap.hasAttribute('data-cz-slide') && getComputedStyle(input).pointerEvents === 'none',
      bare: getComputedStyle(bare.querySelector('input') as HTMLInputElement).pointerEvents,
    };
    bare.remove();
    // A disabled fieldset disables the slider in it, for a finger too.
    const fieldset = document.createElement('fieldset');
    fieldset.disabled = true;
    wrap.before(fieldset);
    fieldset.append(wrap);
    return result;
  });
  expect(takes).toEqual({ wired: true, bare: 'auto' });
  const before = await slider.inputValue();
  await tap(page, slider, 0.1);
  await tap(page, slider, 0.9);
  // A tap sets the value as the finger lifts; a frame on, it has had its chance.
  await nextFrame(page);
  expect(await slider.inputValue()).toBe(before);
});

test('a slider drags with a finger, and a swipe up the page leaves it as it was', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'Playwright moves a finger only in Chromium');
  const page = await phone(browser, browserName);
  await openDocs(page);
  const slider = page.locator('#volume-input');
  await slider.scrollIntoViewIfNeeded();
  const box = await slider.boundingBox();
  if (!box) throw new Error('no slider');
  const y = box.y + box.height / 2;
  const hand = await finger(page);
  const value = () => slider.inputValue().then(Number);
  const before = await value();
  // Along the track, the value follows the finger.
  await hand.down(box.x + box.width * 0.5, y);
  for (let step = 1; step <= 10; step++) await hand.move(box.x + box.width * 0.5 + step * 12, y);
  await hand.up();
  const dragged = await value();
  expect(dragged).toBeGreaterThan(before + 20);
  // Up the page, the page scrolls and the value stays where it was, wherever the finger landed.
  const scrolled = await page.evaluate(() => scrollY);
  await hand.down(box.x + box.width * 0.1, y);
  for (let step = 1; step <= 8; step++) await hand.move(box.x + box.width * 0.1, y - step * 20);
  await hand.up();
  await expect.poll(() => page.evaluate(() => scrollY), settles).toBeGreaterThan(scrolled + 40);
  expect(await value()).toBe(dragged);
});

test('a sortable item drags after a long press, while a quick swipe scrolls', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'Playwright moves a finger only in Chromium');
  // The slides playground: on a phone its slides are a row that scrolls sideways.
  const page = await phone(browser, browserName);
  await openPlayground(page, 'slides');
  const rail = page.locator('.cz-sortable');
  await expect(rail).toHaveAttribute('data-orientation', 'horizontal');
  await page.evaluate(() => {
    const seen = { reorders: 0, selects: 0 };
    Object.assign(window, { seen });
    document.addEventListener('cz:reorder', () => seen.reorders++);
    document.addEventListener('cz:select', () => seen.selects++);
    // The first slide, followed by who it is rather than by its number, which the app rewrites as slides move.
    (document.querySelector('.cz-sortable > [role="option"]') as HTMLElement).dataset.first = '';
  });
  type Seen = { seen: { reorders: number; selects: number } };
  const seen = () => page.evaluate(() => (window as unknown as Seen).seen);
  const hand = await finger(page);

  // A quick swipe scrolls the row, and neither chooses nor moves anything.
  const second = await page.locator('.cz-sortable > [role="option"]').nth(1).boundingBox();
  if (!second) throw new Error('no slide');
  const y = second.y + second.height / 2;
  await hand.down(second.x + second.width / 2, y);
  for (let step = 1; step <= 8; step++) await hand.move(second.x + second.width / 2 - step * 20, y);
  await hand.up();
  const scrolled = () => rail.evaluate((element) => element.scrollLeft);
  await expect.poll(scrolled, settles).toBeGreaterThan(60);
  expect(await seen()).toEqual({ reorders: 0, selects: 0 });

  // A finger that rests on a slide lifts it; then the row holds still while the slide moves along it. A finger that
  // lands while the row still coasts only stops it, as on a phone, so the row comes to rest first.
  const resting = (): Promise<boolean> =>
    rail.evaluate(async (element) => {
      // Still over a few frames: a row that coasts moves every frame.
      const at = element.scrollLeft;
      for (let frame = 0; frame < 3; frame++) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
        if (element.scrollLeft !== at) return false;
      }
      return true;
    });
  await expect.poll(resting, settles).toBe(true);
  await rail.evaluate((element) => {
    element.scrollLeft = 0;
  });
  await expect.poll(resting, settles).toBe(true);
  const first = await page.locator('[data-first]').boundingBox();
  if (!first) throw new Error('no slide');
  const x = first.x + first.width / 2;
  await hand.down(x, first.y + first.height / 2);
  await expect(page.locator('[data-first]')).toHaveAttribute('data-lifted', '', settles);
  for (let step = 1; step <= 10; step++) await hand.move(x + step * 20, first.y + first.height / 2);
  expect(await rail.evaluate((element) => element.scrollLeft)).toBe(0);
  await hand.up();
  await expect.poll(async () => (await seen()).reorders, settles).toBe(1);
  const index = await page
    .locator('.cz-sortable > [role="option"]')
    .evaluateAll((slides) => slides.findIndex((slide) => slide.hasAttribute('data-first')));
  expect(index).toBeGreaterThan(0);
});

test('a finger that rests on an area opens its context menu; a second finger makes it a pinch, which opens none', async ({
  browser,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Playwright moves a finger only in Chromium');
  const page = await phone(browser, browserName);
  await openDocs(page);
  const area = page.locator('[data-cz-contextmenu="context-actions"]');
  await area.scrollIntoViewIfNeeded();
  const box = await area.boundingBox();
  if (!box) throw new Error('no area');
  const cdp = await page.context().newCDPSession(page);
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  const touch = (type: 'touchStart' | 'touchEnd', touchPoints: { x: number; y: number; id: number }[]) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  const isOpen = (): Promise<boolean> =>
    page.evaluate(() => document.getElementById('context-actions')?.matches(':popover-open') ?? false);
  await touch('touchStart', [{ x: x - 40, y, id: 0 }]);
  await touch('touchStart', [
    { x: x - 40, y, id: 0 },
    { x: x + 40, y, id: 1 },
  ]);
  // Longer than a press must rest: a menu the first finger still asked for would be open by then.
  const opened = await page.evaluate(async () => {
    const menu = document.getElementById('context-actions');
    for (const until = performance.now() + 900; performance.now() < until; ) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      if (menu?.matches(':popover-open')) return true;
    }
    return false;
  });
  expect(opened).toBe(false);
  await touch('touchEnd', []);
  await touch('touchStart', [{ x, y, id: 0 }]);
  await expect.poll(isOpen).toBe(true);
  await touch('touchEnd', []);
  expect(await isOpen()).toBe(true);
});
