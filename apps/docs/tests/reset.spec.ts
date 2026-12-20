import { expect, type Page, test } from '@playwright/test';
import { openDocs, settle } from './page.ts';

// The kit under a project's CSS reset. A new Next.js or Vite project starts with Tailwind's preflight, which zeroes every
// margin, padding and border and makes every box border-box; Crumza must not lean on the browser's defaults it removes.

// Tailwind 4's preflight, the parts that touch what Crumza draws.
const PREFLIGHT = `
*, ::after, ::before, ::backdrop, ::file-selector-button { box-sizing: border-box; margin: 0; padding: 0; border: 0 solid; }
html { line-height: 1.5; -webkit-text-size-adjust: 100%; tab-size: 4; }
hr { height: 0; color: inherit; border-top-width: 1px; }
h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit; }
a { color: inherit; text-decoration: inherit; }
b, strong { font-weight: bolder; }
code, kbd, samp, pre { font-size: 1em; }
small { font-size: 80%; }
table { text-indent: 0; border-color: inherit; border-collapse: collapse; }
summary { display: list-item; }
ol, ul, menu { list-style: none; }
img, svg, video, canvas, audio, iframe, embed, object { display: block; vertical-align: middle; }
img, video { max-width: 100%; height: auto; }
button, input, select, optgroup, textarea, ::file-selector-button {
  font: inherit; letter-spacing: inherit; color: inherit; border-radius: 0; background-color: transparent; opacity: 1;
}
::placeholder { opacity: 1; }
textarea { resize: vertical; }
button, input:where([type="button"], [type="reset"], [type="submit"]), ::file-selector-button { appearance: button; }
`;

// What every reset does to the box model, the part no layer order can soften once it is unlayered.
const BOX_RESET =
  '*, ::after, ::before, ::backdrop { box-sizing: border-box; margin: 0; padding: 0; border: 0 solid; }';

/**
 * Adds a reset to the docs page. Layered, it comes before Crumza's own layers, as `@import "tailwindcss"` ahead of
 * Crumza places it; unlayered, it beats every layered rule, Crumza's included.
 */
async function reset(page: Page, css: string, layered: boolean): Promise<void> {
  await page.evaluate(
    ({ css, layered }) => {
      const style = document.createElement('style');
      style.textContent = layered ? `@layer reset {${css}}` : css;
      const kit = document.querySelector('link[rel="stylesheet"]');
      if (layered && kit) kit.before(style);
      else document.head.append(style);
    },
    { css, layered },
  );
  // Plates measure their items again as the boxes change; the page is read once everything has landed.
  await settle(page);
}

interface Box {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly width: number;
  readonly height: number;
}

interface View {
  /** Where the page's own box ends, which is where the scrollbar's room begins. */
  readonly width: number;
  /** The whole window, the scrollbar's room included. */
  readonly window: number;
  readonly height: number;
}

const box = (page: Page, selector: string): Promise<Box> =>
  page.locator(selector).evaluate((element) => {
    const { left, top, right, bottom, width, height } = element.getBoundingClientRect();
    return { left, top, right, bottom, width, height };
  });

/**
 * Checks where each overlay lands: dialogs centred, the bottom sheet on the foot, the palette hung from the top,
 * popovers on their trigger. A sheet moves on a spring in script, which no animation list shows, so each is polled.
 */
async function placements(page: Page): Promise<void> {
  const near = (a: number, b: number, by = 2) => Math.abs(a - b) <= by;
  // The page's own box while the overlay is open: a modal keeps the scrollbar's room, which on Linux and Windows has
  // a width, and an overlay is centred in what is left, which ends where that room begins.
  const viewOf = (): Promise<View> =>
    page.evaluate(() => ({
      width: document.documentElement.getBoundingClientRect().right,
      window: innerWidth,
      height: document.documentElement.clientHeight,
    }));
  const overlay = async (trigger: string, target: string, check: (it: Box, from: Box, view: View) => string | null) => {
    await page.locator(trigger).scrollIntoViewIfNeeded();
    const from = await box(page, trigger);
    await page.click(trigger);
    await settle(page);
    await expect
      .poll(async () => check(await box(page, target), from, await viewOf()), { message: target, timeout: 3000 })
      .toBeNull();
    await page.keyboard.press('Escape');
    await settle(page);
  };
  // Centred in the page's box, or in the whole window: Chrome up to 128 lays its top layer over the scrollbar's room
  // as well, where newer engines keep it to the page's box.
  const centred = (it: Box, view: View) =>
    near(it.left + it.width / 2, view.width / 2) || near(it.left + it.width / 2, view.window / 2);
  await overlay('[commandfor="delete-dialog"][command="show-modal"] >> nth=0', '#delete-dialog', (it, _, view) =>
    centred(it, view) && near(it.top + it.height / 2, view.height / 2) ? null : `not centred (${it.left}, ${it.top})`,
  );
  await overlay('[commandfor="sheet-bottom"][command="show-modal"]', '#sheet-bottom', (it, _, view) =>
    centred(it, view) && near(it.bottom, view.height) ? null : `not on the foot, centred (${it.left}, ${it.bottom})`,
  );
  await overlay('[commandfor="command"][command="show-modal"]', '#command', (it, _, view) =>
    centred(it, view) && near(it.top, view.height * 0.12)
      ? null
      : `not hung centred from the top (${it.left}, ${it.top})`,
  );
  // A popover or menu touches its trigger: above or below it, overlapping it along the line.
  const onTrigger = (it: Box, from: Box) => {
    const gap = Math.max(it.top - from.bottom, from.top - it.bottom);
    const along = Math.min(it.right, from.right) - Math.max(it.left, from.left);
    return gap >= -1 && gap <= 12 && along > 0 ? null : `off its trigger (gap ${gap}, overlap ${along})`;
  };
  await overlay('[popovertarget="share-pop"]', '#share-pop', onTrigger);
  await overlay('[popovertarget="menu-actions"]', '#menu-actions', onTrigger);
}

// Controls whose size is the design: buttons, fields, rows and toggles.
const SIZED = [
  '.cz-button',
  '.cz-input',
  '.cz-select-trigger',
  '.cz-multi-select-field',
  '.cz-number',
  '.cz-chip-input',
  '.cz-chip',
  '.cz-tab',
  '.cz-segmented > label',
  '.cz-nav-item',
  '.cz-sidebar-item',
  '.cz-tree-row',
  '.cz-check',
  '.cz-switch',
  '.cz-page',
].join(', ');

/** The size of every visible sized control, by its place on the page. */
const sizes = (page: Page): Promise<Record<string, string>> =>
  page.evaluate((selector) => {
    const out: Record<string, string> = {};
    document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      const name = `${index} ${element.tagName.toLowerCase()}.${[...element.classList].join('.')}`;
      out[name] = `${width.toFixed(1)} x ${height.toFixed(1)}`;
    });
    return out;
  }, SIZED);

test('under Tailwind preflight, overlays land where they should and controls keep their sizes', async ({ page }) => {
  await openDocs(page);
  const before = await sizes(page);
  expect(Object.keys(before).length).toBeGreaterThan(40);
  await reset(page, PREFLIGHT, true);
  const after = await sizes(page);
  const changed = Object.entries(before)
    .filter(([name, size]) => after[name] !== size)
    .map(([name, size]) => `${name}: ${size} -> ${after[name]}`);
  expect(changed).toEqual([]);
  await placements(page);
});

test('under an unlayered reset of every margin and padding, overlays still land where they should', async ({
  page,
}) => {
  await openDocs(page);
  await reset(page, BOX_RESET, false);
  await placements(page);
});
