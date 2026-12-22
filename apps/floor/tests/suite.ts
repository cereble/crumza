import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import type { Browser, Page } from 'chromium-floor';
import { type Engine, launch, VERSIONS } from '../scripts/engines.ts';

// The built docs page and a desktop playground, opened from disk as the docs suite opens them.
const DOCS = new URL('../../docs/index.html', import.meta.url).href;
const DESKTOP = new URL('../../docs/dist/desktop.html', import.meta.url).href;
const CORE = new URL('../../../packages/ui/src/core/', import.meta.url);
const VIEWPORT = { width: 1360, height: 900 };
// How long a step may wait, and a whole check. A wait ends as soon as what it waits for has come, so only a stuck page
// uses these up; a busy machine takes a few times longer than a laptop, which is not a failure.
const PATIENCE = 20_000;
const LIMIT = { timeout: 90_000 };

interface View {
  readonly page: Page;
  readonly problems: string[];
}

/**
 * What an engine reports that is no fault of the page. Safari 18.0 reports a ResizeObserver whose notifications it put
 * off to the next frame, as a menu closes; they still arrive, and newer Safari reports nothing there.
 */
const HARMLESS: Readonly<Record<Engine, RegExp | null>> = {
  chromium: null,
  firefox: null,
  webkit: /^ResizeObserver loop completed with undelivered notifications\.$/,
};

/** Opens `url` in a fresh context, noting every page error, console error and warning from the kit. */
async function visit(browser: Browser, url: string, engine: Engine): Promise<View> {
  const context = await browser.newContext({ viewport: VIEWPORT });
  const page = await context.newPage();
  // A step that cannot happen names itself, instead of running into the check's own limit.
  page.setDefaultTimeout(PATIENCE);
  const problems: string[] = [];
  page.on('pageerror', (error) => {
    if (!HARMLESS[engine]?.test(error.message)) problems.push(`threw: ${error.message}`);
  });
  page.on('crash', () => problems.push('the tab crashed'));
  page.on('console', (message) => {
    const text = message.text();
    if (message.type() === 'error') problems.push(`logged an error: ${text}`);
    else if (text.startsWith('Crumza:')) problems.push(`warned: ${text}`);
  });
  await page.goto(url, { waitUntil: 'load' });
  return { page, problems };
}

/** Fails on anything the page said went wrong, then closes it. */
async function leave(view: View): Promise<void> {
  try {
    assert.deepEqual(view.problems, [], 'the page logged no error and the kit gave no warning');
  } finally {
    await view.page.context().close();
  }
}

/** Waits until nothing in `selector` (the whole page by default) is still animating, a frame apart. */
async function rest(page: Page, selector = 'html'): Promise<void> {
  const still = await page.$eval(selector, async (root) => {
    await document.fonts.ready;
    const frame = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));
    const moving = (): Animation[] =>
      root
        .getAnimations({ subtree: true })
        .filter(
          (animation) =>
            animation.playState === 'running' && animation.effect?.getComputedTiming().endTime !== Infinity,
        );
    for (let round = 0; round < 40; round++) {
      const ends = Promise.allSettled(moving().map((animation) => animation.finished));
      await Promise.race([ends, new Promise((resolve) => setTimeout(resolve, 1000))]);
      await frame();
      if (moving().length === 0) return true;
    }
    return false;
  });
  assert.equal(still, true, `${selector} stops moving`);
}

/** Opens the docs page once its app is wired, with the pointer resting on the title, clear of every part. */
async function docs(browser: Browser, engine: Engine): Promise<View> {
  const view = await visit(browser, DOCS, engine);
  await view.page.waitForSelector('.doc-app[data-cz-sidenav]:not([data-cz-instant])', { state: 'attached' });
  const title = await view.page.locator('#doc-title').boundingBox();
  if (title) await view.page.mouse.move(Math.max(240, title.x + title.width / 2), title.y + title.height / 2);
  await rest(view.page);
  return view;
}

/** Adds markup to the end of the page and waits a frame, so the kit has wired it. */
async function add(page: Page, html: string): Promise<void> {
  await page.evaluate(async (markup) => {
    document.body.insertAdjacentHTML('beforeend', markup);
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }, html);
}

interface Box {
  readonly top: number;
  readonly left: number;
  readonly bottom: number;
  readonly right: number;
}

/** Where `selector` is once it holds still for a frame, or null if it never shows. */
async function boxOf(page: Page, selector: string): Promise<Box | null> {
  return page.$eval(selector, async (element) => {
    const frame = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));
    let last = '';
    // Only motion that ends is waited for, and only so long: a spinner never ends and a paused animation waits.
    const ending = (): Promise<unknown>[] =>
      element
        .getAnimations({ subtree: true })
        .filter(
          (animation) =>
            animation.playState === 'running' && animation.effect?.getComputedTiming().endTime !== Infinity,
        )
        .map((animation) => animation.finished);
    for (let round = 0; round < 90; round++) {
      await Promise.race([Promise.allSettled(ending()), new Promise((resolve) => setTimeout(resolve, 1000))]);
      await frame();
      const box = element.getBoundingClientRect();
      const now = `${box.top},${box.left},${box.bottom},${box.right}`;
      if (box.width > 0 && box.height > 0 && now === last) {
        return { top: box.top, left: box.left, bottom: box.bottom, right: box.right };
      }
      last = now;
    }
    return null;
  });
}

const near = (popup: Box, trigger: Box, reach = 16): boolean =>
  popup.top <= trigger.bottom + reach &&
  popup.bottom >= trigger.top - reach &&
  popup.left <= trigger.right + reach &&
  popup.right >= trigger.left - reach;

const inside = (box: Box): boolean =>
  box.top >= -0.5 && box.left >= -0.5 && box.bottom <= VIEWPORT.height + 0.5 && box.right <= VIEWPORT.width + 0.5;

/** A part the floor places by script: how to open it, and whether it follows its trigger as the page scrolls. */
interface Placed {
  readonly name: string;
  readonly trigger: string;
  readonly popup: string;
  readonly open: (page: Page) => Promise<void>;
  readonly close: (page: Page) => Promise<void>;
  readonly follows: boolean;
}

const away = async (page: Page): Promise<void> => {
  const title = await page.locator('#doc-title').boundingBox();
  if (title) await page.mouse.move(Math.max(240, title.x + title.width / 2), title.y + title.height / 2);
};
const pressEscape = async (page: Page): Promise<void> => page.keyboard.press('Escape');

const PLACED: readonly Placed[] = [
  {
    name: 'a select',
    trigger: '#country-trigger',
    popup: '.cz-select-popup:has(#country-list)',
    open: (page) => page.click('#country-trigger'),
    close: pressEscape,
    follows: true,
  },
  {
    name: 'a combobox',
    trigger: '#city-input',
    popup: '#city-list',
    open: async (page) => {
      await page.focus('#city-input');
      await page.keyboard.press('ArrowDown');
    },
    close: pressEscape,
    follows: true,
  },
  {
    name: 'a menu',
    trigger: '[popovertarget="menu-actions"]',
    popup: '#menu-actions',
    open: (page) => page.click('[popovertarget="menu-actions"]'),
    close: pressEscape,
    follows: true,
  },
  {
    name: 'a popover',
    trigger: '[popovertarget="share-pop"]',
    popup: '#share-pop',
    open: (page) => page.click('[popovertarget="share-pop"]'),
    close: pressEscape,
    follows: true,
  },
  {
    // A context menu opens where the pointer is, so it has no trigger to follow.
    name: 'a context menu',
    trigger: '[data-cz-contextmenu="context-actions"]',
    popup: '#context-actions',
    open: (page) => page.click('[data-cz-contextmenu="context-actions"]', { button: 'right' }),
    close: pressEscape,
    follows: false,
  },
  {
    // Closed by the pointer leaving, so its grace timer closes it rather than Escape.
    name: 'a hover card',
    trigger: '[data-cz-hovercard="card-asha"]',
    popup: '#card-asha',
    open: (page) => page.hover('[data-cz-hovercard="card-asha"]'),
    close: away,
    follows: true,
  },
  {
    name: 'a tooltip',
    trigger: '#tooltip [data-tip="Search"]',
    popup: '#tooltip .cz-tip',
    open: (page) => page.hover('#tooltip [data-tip="Search"]'),
    close: away,
    follows: false,
  },
];

/** A part moved into a modal dialog: what to move, how to open it, and what opens. */
interface Nested {
  readonly name: string;
  readonly parts: readonly string[];
  readonly open: (page: Page) => Promise<void>;
  readonly popup: string;
}

const NESTED: readonly Nested[] = [
  {
    name: 'a select',
    parts: ['.cz-select:has(#country-trigger)'],
    open: (page) => page.click('#country-trigger'),
    popup: '.cz-select-popup:has(#country-list)',
  },
  {
    name: 'a menu',
    parts: ['[popovertarget="menu-actions"]', '#menu-actions'],
    open: (page) => page.click('[popovertarget="menu-actions"]'),
    popup: '#menu-actions',
  },
  {
    name: 'a popover',
    parts: ['[popovertarget="share-pop"]', '#share-pop'],
    open: (page) => page.click('[popovertarget="share-pop"]'),
    popup: '#share-pop',
  },
  {
    name: 'a tooltip',
    parts: ['#tooltip .cz-toolbar'],
    open: (page) => page.hover('#floor-host [data-tip="Search"]'),
    popup: '#floor-host .cz-tip',
  },
];

/** The nearest box that scrolls `selector`, scrolled down by `by` pixels. */
async function scrollPast(page: Page, selector: string, by: number): Promise<void> {
  await page.$eval(
    selector,
    (element, distance) => {
      let scroller = element.parentElement;
      while (
        scroller &&
        !(scroller.scrollHeight > scroller.clientHeight && /auto|scroll/.test(getComputedStyle(scroller).overflowY))
      ) {
        scroller = scroller.parentElement;
      }
      (scroller ?? document.scrollingElement ?? document.documentElement).scrollBy(0, distance);
    },
    by,
  );
}

/** Runs the floor checks on one engine, on the build its own Playwright ships. */
export function floorSuite(engine: Engine): void {
  describe(`${engine} at the floor`, () => {
    let browser: Browser;
    before(async () => {
      browser = await launch(engine);
    });
    after(async () => {
      await browser?.close();
    });

    test('runs the browser version browsers.json names', LIMIT, () => {
      const major = Number(browser.version().split('.')[0]);
      for (const version of VERSIONS[engine])
        assert.equal(major, version, `${engine} ${browser.version()} is the floor's ${version}`);
    });

    for (const mode of ['light', 'dark'] as const) {
      test(`accepts every colour token in ${mode} mode`, LIMIT, async () => {
        const css = ['tokens.css', 'brand.css', 'roles.css']
          .map((file) => readFileSync(new URL(file, CORE), 'utf8'))
          .join('\n');
        const names = [...new Set([...css.matchAll(/(--cz-[\w-]+)\s*:/g)].map((match) => match[1] ?? ''))];
        // Declared straight as a colour in the source, so the page must find at least this many.
        const declared = new Set(
          [...css.matchAll(/(--cz-[\w-]+)\s*:\s*(oklch|oklab|color|color-mix|light-dark|rgb|hsl)\(/g)].map(
            (match) => match[1],
          ),
        );
        const page = await browser.newPage();
        await page.setContent(
          `<!doctype html><html data-mode="${mode}"><style>${css}</style><body><p>x</p></body></html>`,
        );
        const { checked, refused } = await page.evaluate((list) => {
          const root = getComputedStyle(document.documentElement);
          const refused: string[] = [];
          let checked = 0;
          for (const name of list) {
            const value = root.getPropertyValue(name).trim();
            if (!/^(oklch|oklab|color|color-mix|light-dark|rgb|hsl)\(|^#/.test(value)) continue;
            checked += 1;
            if (!CSS.supports('color', value)) refused.push(name);
          }
          return { checked, refused };
        }, names);
        await page.close();
        assert.ok(declared.size > 0, 'the core files declare colours');
        assert.ok(checked >= declared.size, `checked ${checked} colours, at least the ${declared.size} declared`);
        assert.deepEqual(refused, []);
      });
    }

    test('the docs page loads clean and enhance() wires its parts', LIMIT, async () => {
      const view = await docs(browser, engine);
      const wired = await view.page.evaluate(() => ({
        sidenav: document.querySelector('.doc-app[data-cz-sidenav]') !== null,
        tabs: document.querySelector('.cz-tabs-list[aria-label="Project"] > .cz-glide') !== null,
        tips: document.querySelector('#tooltip .cz-toolbar[data-cz-tip-host]') !== null,
        segmented: document.querySelector('.cz-segmented[aria-label="Period"] > .cz-glide') !== null,
      }));
      assert.deepEqual(wired, { sidenav: true, tabs: true, tips: true, segmented: true });
      await leave(view);
    });

    test('a desktop playground loads clean', LIMIT, async () => {
      const view = await visit(browser, DESKTOP, engine);
      await rest(view.page);
      assert.ok((await view.page.locator('.cz-glide').count()) > 0, 'its plates are wired');
      await leave(view);
    });

    for (const part of PLACED) {
      test(
        `${part.name} opens beside its trigger, inside the window, and leaves no placement behind`,
        LIMIT,
        async () => {
          const view = await docs(browser, engine);
          const { page } = view;
          await page.$eval(part.trigger, (element) => element.scrollIntoView({ block: 'center' }));
          await rest(page);
          await part.open(page);
          await page.waitForFunction(
            (selector) => document.querySelector(selector)?.matches(':popover-open'),
            part.popup,
          );
          const trigger = await boxOf(page, part.trigger);
          const popup = await boxOf(page, part.popup);
          assert.ok(trigger && popup, 'both show');
          assert.ok(near(popup, trigger), `${JSON.stringify(popup)} is beside ${JSON.stringify(trigger)}`);
          assert.ok(inside(popup), `${JSON.stringify(popup)} is inside the window`);
          if (part.follows) {
            const gap = popup.top - trigger.top;
            await scrollPast(page, part.trigger, 40);
            // Times out unless the popup comes back to the same distance from its trigger.
            await page.waitForFunction(
              ({ trigger, popup, gap }) => {
                const a = document.querySelector(trigger)?.getBoundingClientRect();
                const b = document.querySelector(popup)?.getBoundingClientRect();
                return !!a && !!b && Math.abs(b.top - a.top - gap) <= 1;
              },
              { trigger: part.trigger, popup: part.popup, gap },
            );
          }
          await part.close(page);
          const left = await page.waitForFunction((selector) => {
            const element = document.querySelector<HTMLElement>(selector);
            if (!element || element.matches(':popover-open')) return false;
            const { position, top, left } = element.style;
            return position === '' && top === '' && left === '' ? 'clean' : false;
          }, part.popup);
          assert.equal(await left.jsonValue(), 'clean');
          await leave(view);
        },
      );
    }

    test(
      'a commandfor button opens its dialog without sending the form, and Escape closes the top layer first',
      LIMIT,
      async () => {
        const view = await docs(browser, engine);
        const { page } = view;
        await add(
          page,
          `<form id="floor-form"><button class="cz-button" id="floor-open" commandfor="floor-dialog" command="show-modal">People</button></form>
        <dialog class="cz-dialog" id="floor-dialog" aria-label="People"><form method="dialog" class="cz-dialog-body">
          <p>Assigned to <a class="cz-link" href="#floor" id="floor-link" data-cz-hovercard="floor-card">Asha Rao</a></p>
          <div class="cz-popover cz-hovercard" id="floor-card" popover="manual"><p>Design lead</p></div>
          <button type="submit" class="cz-button" value="cancel">Cancel</button>
        </form></dialog>`,
        );
        await page.$eval('#floor-form', (form) =>
          form.addEventListener('submit', (event) => {
            event.preventDefault();
            (form as HTMLElement).dataset.sent = 'yes';
          }),
        );
        // From the keyboard: Safari does not focus a button a mouse presses, so focus would have nowhere to return.
        await page.focus('#floor-open');
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => document.querySelector('#floor-dialog')?.matches('[open]:modal'));
        assert.equal(await page.$eval('#floor-form', (form) => (form as HTMLElement).dataset.sent ?? 'no'), 'no');
        await rest(page, '#floor-dialog');
        await page.hover('#floor-link');
        await page.waitForFunction(() => document.querySelector('#floor-card')?.matches(':popover-open'));
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !document.querySelector('#floor-card')?.matches(':popover-open'));
        await rest(page, '#floor-dialog');
        assert.equal(await page.$eval('#floor-dialog', (dialog) => (dialog as HTMLDialogElement).open), true);
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !(document.querySelector('#floor-dialog') as HTMLDialogElement | null)?.open);
        await page.waitForFunction(() => document.activeElement?.id === 'floor-open');
        await leave(view);
      },
    );

    for (const part of NESTED) {
      test(`${part.name} open in a modal dialog takes the first Escape, and the dialog the second`, LIMIT, async () => {
        const view = await docs(browser, engine);
        const { page } = view;
        // enhance() undoes each part as it leaves its place and wires it again inside the dialog, which the kit opens.
        await page.evaluate((parts) => {
          document.body.insertAdjacentHTML(
            'beforeend',
            `<button type="button" class="cz-button" id="floor-host-open" commandfor="floor-host" command="show-modal">Open</button>
            <dialog class="cz-dialog" id="floor-host" aria-label="Host"><div class="cz-dialog-body"></div></dialog>`,
          );
          const body = document.querySelector('#floor-host > .cz-dialog-body');
          for (const selector of parts) {
            const element = document.querySelector(selector);
            if (element) body?.append(element);
          }
        }, part.parts);
        await page.focus('#floor-host-open');
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => document.querySelector('#floor-host')?.matches('[open]:modal'));
        await rest(page, '#floor-host');
        await part.open(page);
        await page.waitForFunction(
          (selector) => document.querySelector(selector)?.matches(':popover-open'),
          part.popup,
        );
        await rest(page, '#floor-host');
        await page.keyboard.press('Escape');
        await page.waitForFunction(
          (selector) => !document.querySelector(selector)?.matches(':popover-open'),
          part.popup,
        );
        await rest(page, '#floor-host');
        assert.equal(await page.$eval('#floor-host', (dialog) => (dialog as HTMLDialogElement).open), true);
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => !(document.getElementById('floor-host') as HTMLDialogElement | null)?.open);
        await leave(view);
      });
    }

    test('a native input inside a card shows a focus ring after Tab', LIMIT, async () => {
      const view = await docs(browser, engine);
      const { page } = view;
      await page.evaluate(() => {
        const box = document.createElement('div');
        box.innerHTML =
          '<button type="button" id="floor-start">Start</button><div class="cz-card"><input id="floor-input" aria-label="Name"></div>';
        document.body.prepend(box);
      });
      await page.focus('#floor-start');
      await page.keyboard.press('Tab');
      const ring = await page.$eval('#floor-input', (input) => {
        const style = getComputedStyle(input);
        return {
          focused: document.activeElement === input,
          shows: style.outlineStyle !== 'none' || (style.boxShadow !== 'none' && style.boxShadow !== ''),
        };
      });
      assert.deepEqual(ring, { focused: true, shows: true });
      await leave(view);
    });

    for (const [name, host, item] of [
      ['the tabs', '.cz-tabs-list[aria-label="Project"]', '#tab-3'],
      [
        'the segmented control',
        '.cz-segmented[aria-label="Period"]',
        '.cz-segmented[aria-label="Period"] > label:nth-of-type(3)',
      ],
    ] as const) {
      test(`the gliding plate of ${name} lands on the chosen item`, LIMIT, async () => {
        const view = await docs(browser, engine);
        const { page } = view;
        await page.$eval(host, (element) => element.scrollIntoView({ block: 'center' }));
        await rest(page);
        await page.click(item);
        const plate = await boxOf(page, `${host} > .cz-glide`);
        const chosen = await boxOf(page, item);
        assert.ok(plate && chosen, 'both show');
        const miss = [
          plate.top - chosen.top,
          plate.left - chosen.left,
          plate.bottom - chosen.bottom,
          plate.right - chosen.right,
        ];
        assert.ok(
          miss.every((edge) => Math.abs(edge) <= 1),
          `every edge within 1 px: ${miss.join(', ')}`,
        );
        await leave(view);
      });
    }

    test('an accordion panel grows to its content and closes to nothing', LIMIT, async () => {
      const view = await docs(browser, engine);
      const { page } = view;
      const item = '.cz-accordion[data-exclusive] > details:nth-of-type(2)';
      await page.$eval(item, (element) => element.scrollIntoView({ block: 'center' }));
      await rest(page);
      // Heights read on every frame from the press until the panel rests, so a jump without motion shows. The page waits
      // for the press itself: told to start after it, a busy machine would miss most of the motion.
      const press = async (): Promise<number[]> => {
        await page.$eval(item, (details) => {
          const panel = details.querySelector('.cz-accordion-panel');
          const recording = { heights: [] as number[], done: false };
          Object.assign(window, { recording });
          const { heights } = recording;
          let still = 0;
          let moved = false;
          const read = (): void => {
            const height = panel?.getBoundingClientRect().height ?? -1;
            const last = heights.at(-1);
            if (last !== undefined && last !== height) moved = true;
            still = last === height ? still + 1 : 0;
            heights.push(height);
            // Done once the height has changed and then held for a few frames: a motion may start a frame late.
            recording.done = moved && still >= 4;
            if (!recording.done) requestAnimationFrame(read);
          };
          details.addEventListener('click', read, { once: true });
        });
        await page.click(`${item} > summary`);
        type Recorder = { readonly recording: { readonly heights: number[]; readonly done: boolean } };
        await page.waitForFunction(() => (window as unknown as Recorder).recording.done);
        return page.evaluate(() => (window as unknown as Recorder).recording.heights);
      };
      const opening = await press();
      const content = await page.$eval(`${item} .cz-accordion-body`, (body) => body.getBoundingClientRect().height);
      const full = opening.at(-1) ?? -1;
      assert.ok(content > 0 && Math.abs(full - content) <= 1, `opens to its content, ${full} for ${content}`);
      assert.ok(
        opening.some((height) => height > 1 && height < full - 1),
        'it grows rather than jumps',
      );
      const closing = await press();
      // The motion ends at nothing; the closed item may then lay out its hidden panel again, as newer engines do.
      const end = closing.indexOf(0);
      assert.ok(
        end > 0 && closing.slice(1, end).some((height) => height > 1 && height < full - 1),
        `it shrinks to nothing: ${closing.join(' ')}`,
      );
      await page.waitForFunction(
        (selector) => !(document.querySelector(selector) as HTMLDetailsElement | null)?.open,
        item,
      );
      await leave(view);
    });

    test('with reduced motion a dialog lands at once', LIMIT, async () => {
      const view = await docs(browser, engine);
      const { page } = view;
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const trigger = '[commandfor="delete-dialog"]';
      await page.$eval(trigger, (element) => element.scrollIntoView({ block: 'center' }));
      await rest(page);
      await page.click(trigger);
      const first = await page.$eval('#delete-dialog', async (dialog) => {
        await new Promise((resolve) => requestAnimationFrame(resolve));
        const box = dialog.getBoundingClientRect();
        return {
          open: (dialog as HTMLDialogElement).open,
          width: box.width,
          full: (dialog as HTMLElement).offsetWidth,
          top: box.top,
        };
      });
      await rest(page, '#delete-dialog');
      const last = await page.$eval('#delete-dialog', (dialog) => dialog.getBoundingClientRect().top);
      assert.equal(first.open, true);
      assert.ok(
        Math.abs(first.width - first.full) <= 0.5,
        `full size in its first frame: ${first.width} of ${first.full}`,
      );
      assert.ok(Math.abs(first.top - last) <= 0.5, `in place in its first frame: ${first.top}, then ${last}`);
      await leave(view);
    });
  });
}
