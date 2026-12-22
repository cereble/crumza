import { expect, type Locator, type Page, test } from '@playwright/test';
import { openDocs, openPlayground, PATIENCE, settle } from './page.ts';

// Every part that glides one plate between its items, driven the way people drive it, often while something is still
// moving: a list growing in, rows sliding in, a pane folding, rows sorting. Once everything has stopped, the plate
// sits exactly on its item and no item is left transformed. One test per family, so a failure names the part.

/** How far any edge of a plate may be from its item's, in pixels. */
const EXACT = 0.5;
const OPTION = '[role="option"]';
const ROW = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/** Moves the mouse onto an item where it is at this moment: a hand does not wait for motion to end. */
async function point(page: Page, item: Locator): Promise<void> {
  const box = await item.boundingBox();
  const view = page.viewportSize();
  const x = (box?.x ?? -1) + (box?.width ?? 0) / 2;
  const y = (box?.y ?? -1) + (box?.height ?? 0) / 2;
  if (!view || x < 0 || y < 0 || x > view.width || y > view.height) throw new Error('the item is not on screen');
  await page.mouse.move(x, y);
}

/**
 * Waits until a host that grows in as it opens is a hair from its full size, where a plate measured as if it were
 * full size lands a pixel or more off. Its rows are still sliding in then too.
 */
async function nearlyGrown(host: Locator): Promise<void> {
  await host.evaluate(async (root) => {
    const until = performance.now() + 2000;
    while (performance.now() < until) {
      const scale = root.getBoundingClientRect().width / (root as HTMLElement).offsetWidth;
      if (scale > 0.975 && scale < 0.99) return;
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
  });
}

/** The option a field or a trigger has in hand. */
async function inHand(holder: Locator): Promise<Locator> {
  const id = await holder.getAttribute('aria-activedescendant');
  if (!id) throw new Error('nothing in hand');
  return holder.page().locator(`[id="${id}"]`);
}

interface Landing {
  /** The plate held still, and nothing ran in the host, on it or above it, for a few frames. */
  readonly still: boolean;
  readonly shown: boolean;
  /** The plate's left, top, right and bottom edges less the item's, in pixels. */
  readonly miss: number[];
  /** The host's items that keep a translate, scale or rotate, inline or computed. */
  readonly moved: string[];
}

/** Waits until the host is at rest, then measures its plate against the item. `items` is the host's glide() items. */
async function land(host: Locator, item: Locator, items: string): Promise<Landing> {
  const target = await item.elementHandle();
  return host.evaluate(
    async (root, { target, items, patience }) => {
      const plate = root.querySelector(':scope > .cz-glide');
      if (!plate || !target) throw new Error('no plate or no item');
      // An endless loop, such as a spinner, turns in place and is never done.
      const running = (): boolean =>
        document.getAnimations().some((animation) => {
          const effect = animation.effect;
          const element = effect instanceof KeyframeEffect ? effect.target : null;
          return (
            animation.playState === 'running' &&
            effect?.getTiming().iterations !== Number.POSITIVE_INFINITY &&
            element !== null &&
            (root.contains(element) || element.contains(root))
          );
        });
      const box = (element: Element): number[] => {
        const rect = element.getBoundingClientRect();
        return [rect.left, rect.top, rect.right, rect.bottom];
      };
      const own = [...root.querySelectorAll<HTMLElement>(items)].filter(
        (one) => one !== plate && one.parentElement?.closest('[data-cz-glide-host]') === root,
      );
      const TRANSFORMS = ['translate', 'scale', 'rotate'];
      // The plate's box and every item's transforms, which a spring in script moves without an animation.
      const state = (): string =>
        [box(plate).join(), ...own.map((one) => TRANSFORMS.map((name) => getComputedStyle(one).getPropertyValue(name)))]
          .flat()
          .join();
      let last = '';
      let frames = 0;
      const until = performance.now() + patience;
      while (frames < 5 && performance.now() < until) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
        const now = state();
        frames = now === last && !running() ? frames + 1 : 0;
        last = now;
      }
      const from = box(plate);
      const to = box(target);
      // At rest a transform is none, or one that moves nothing.
      const rests = (property: string, value: string): boolean => {
        if (value === 'none') return true;
        const numbers = value.split(' ').map(Number.parseFloat);
        if (property === 'rotate') return numbers.at(-1) === 0;
        return numbers.every((number) => number === (property === 'scale' ? 1 : 0));
      };
      // A part that left as it moved, such as a closed tab, is not checked.
      const moved = own
        .filter((one) => one.isConnected)
        .flatMap((one) => {
          const style = getComputedStyle(one);
          const name = one.getAttribute('aria-label') || one.textContent?.trim().slice(0, 24) || one.localName;
          return TRANSFORMS.flatMap((property) => {
            const inline = one.style.getPropertyValue(property);
            const computed = style.getPropertyValue(property);
            return inline || !rests(property, computed) ? [`${name} ${property} ${inline || computed}`] : [];
          });
        });
      return {
        still: frames >= 5,
        shown: plate.hasAttribute('data-shown'),
        miss: from.map((edge, i) => edge - (to[i] ?? 0)),
        moved,
      };
    },
    { target, items, patience: PATIENCE },
  );
}

function expectExact(landing: Landing): void {
  expect(landing.still, 'everything comes to rest').toBe(true);
  expect(landing.shown, 'the plate shows').toBe(true);
  const off = landing.miss.map((edge) => edge.toFixed(2)).join(', ');
  expect(Math.max(...landing.miss.map(Math.abs)), `plate edges off by ${off} px`).toBeLessThanOrEqual(EXACT);
  expect(landing.moved, 'items left transformed').toEqual([]);
}

/** Waits until the host is at rest, then expects its plate exactly on the item and every item untransformed. */
async function landsOn(host: Locator, item: Locator, items: string): Promise<void> {
  expectExact(await land(host, item, items));
}

test('select: the plate lands on the option in hand as the list grows, from the pointer and the keys', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#select').scrollIntoViewIfNeeded();
  const trigger = page.locator('#country-trigger');
  const list = page.locator('#country-list');
  // The keys move on while the options are still sliding in.
  await trigger.focus();
  for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown']) await page.keyboard.press(key);
  await landsOn(list, await inHand(trigger), OPTION);
  await page.keyboard.press('Escape');
  await trigger.click();
  await nearlyGrown(list);
  const options = list.getByRole('option');
  const chosen = await options.evaluateAll((all) =>
    all.findIndex((one) => one.getAttribute('aria-selected') === 'true'),
  );
  await point(page, options.nth(chosen + 2));
  await landsOn(list, options.nth(chosen + 2), OPTION);
});

test('multi select: the plate lands on the option under the pointer as its list grows', async ({ page }) => {
  await openDocs(page);
  await page.locator('#multi-select').scrollIntoViewIfNeeded();
  const list = page.locator('#labels-list');
  await page.locator('#labels-trigger').click();
  await nearlyGrown(list);
  const option = list.getByRole('option').nth(2);
  await point(page, option);
  await landsOn(list, option, OPTION);
});

test('combobox: the plate lands on the option the keys reach as the list grows, and on one under the pointer', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#combobox').scrollIntoViewIfNeeded();
  const input = page.locator('#city-input');
  const list = page.locator('#city-list');
  const items = `${OPTION}:not([hidden])`;
  await input.focus();
  for (const key of ['ArrowDown', 'ArrowDown', 'ArrowDown']) await page.keyboard.press(key);
  await landsOn(list, await inHand(input), items);
  const option = list.getByRole('option').nth(5);
  await point(page, option);
  await landsOn(list, option, items);
});

test('command palette: the plate lands on the item the keys reach as it grows, and on one under the pointer', async ({
  page,
}) => {
  await openDocs(page);
  await page.locator('#command-palette').scrollIntoViewIfNeeded();
  const input = page.locator('#command .cz-command-search input');
  const list = page.locator('#command .cz-command-list');
  const items = '.cz-command-item:not([hidden])';
  // From its button it grows out of the button; the shortcut opens it in place.
  await page.locator('[commandfor="command"]').click();
  await nearlyGrown(list);
  for (const key of ['ArrowDown', 'ArrowDown']) await page.keyboard.press(key);
  await landsOn(list, await inHand(input), items);
  const item = list.locator('.cz-command-item').nth(4);
  await point(page, item);
  await landsOn(list, item, items);
});

test('menu: the plate lands on the row the keys reach and the row under the pointer as the menu grows', async ({
  page,
}) => {
  await openDocs(page);
  const button = page.locator('[popovertarget="menu-actions"]');
  // In the middle of the window, so the menu opens on screen.
  await button.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  const menu = page.locator('#menu-actions');
  const rows = menu.getByRole('menuitem');
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(rows.first()).toBeFocused();
  for (const key of ['ArrowDown', 'ArrowDown']) await page.keyboard.press(key);
  await landsOn(menu, rows.nth(2), ROW);
  await page.keyboard.press('Escape');
  // Clicked where it is: a click that waits for the menu to fade out can scroll the page and the menu off screen.
  await expect(menu).toBeHidden();
  await point(page, button);
  await page.mouse.down();
  await page.mouse.up();
  await nearlyGrown(menu);
  await point(page, rows.nth(3));
  await landsOn(menu, rows.nth(3), ROW);

  // A row in a group slides in with its group, not on its own.
  await openPlayground(page, 'desktop');
  const view = page.locator('#editor-mb-view');
  await page.locator('[popovertarget="editor-mb-view"]').click();
  await nearlyGrown(view);
  const radio = view.locator('[role="group"] > [role="menuitemradio"]').nth(1);
  await point(page, radio);
  await landsOn(view, radio, ROW);
});

test('menu bar: the plate follows the open menu along the bar, and the menu it morphs into takes the pointer', async ({
  page,
}) => {
  await openPlayground(page, 'desktop');
  const bar = page.locator('.cz-menubar');
  await page.locator('[popovertarget="editor-mb-file"]').click();
  await point(page, page.locator('[popovertarget="editor-mb-view"]'));
  // The pointer moves on as soon as the bar has moved to View, while its plate and menu are still on the way.
  await expect(page.locator('#editor-mb-view')).toBeVisible();
  const name = page.locator('[popovertarget="editor-mb-go"]');
  await point(page, name);
  await landsOn(bar, name, '.cz-menubar-item');
  const menu = page.locator('#editor-mb-go');
  await expect(menu).toBeVisible();
  const row = menu.getByRole('menuitem').nth(1);
  await point(page, row);
  await landsOn(menu, row, ROW);
});

test('accordion: the wash lands on the header under the pointer, and stays on one that moves as items open', async ({
  page,
}) => {
  await openDocs(page);
  const accordion = page.locator('#accordion .cz-accordion');
  await accordion.scrollIntoViewIfNeeded();
  const headers = accordion.locator('summary');
  // Opening the second item closes the first, so the second header rides up as both move.
  await headers.nth(1).press('Enter');
  await landsOn(accordion, headers.nth(1), 'summary');
  await point(page, headers.nth(2));
  await landsOn(accordion, headers.nth(2), 'summary');
});

test('a wash that follows the pointer leaves the scroll where the wheel put it', async ({ page }) => {
  await openDocs(page);
  // A long accordion at the top of the page: as the page scrolls under a pointer at rest, header after header
  // passes beneath it and takes the wash.
  await page.evaluate(() => {
    const long = document.createElement('div');
    long.className = 'cz-accordion';
    long.id = 'long-accordion';
    long.innerHTML = Array.from(
      { length: 80 },
      (_, i) =>
        `<details><summary>Question ${i + 1}</summary><div class="cz-accordion-panel"><div class="cz-accordion-body">Answer ${i + 1}</div></div></details>`,
    ).join('');
    document.querySelector('.doc-section')?.before(long);
    scrollTo(0, 0);
  });
  const accordion = page.locator('#long-accordion');
  await point(page, accordion.locator('summary').nth(6));
  await expect(accordion.locator(':scope > .cz-glide')).toHaveAttribute('data-shown', '');
  for (let step = 0; step < 30; step++) {
    await page.mouse.wheel(0, 20);
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
  }
  await settle(page);
  // A browser that holds what is in view in place while the page changes must not hold it by the wash: it would
  // scroll on to keep up with it, which brings the next header under the pointer, and so on down the page.
  expect(await page.evaluate(() => Math.round(scrollY))).toBe(600);
});

test('table: the wash lands on the row under the pointer, and is never left where a sorted row was', async ({
  page,
}) => {
  await openDocs(page);
  const table = page.locator('#invoices');
  await table.scrollIntoViewIfNeeded();
  const row = table.locator('tr[data-customer="Jon Silva"]');
  await point(page, row);
  await landsOn(table, row, 'tbody tr');
  // Sorted by amount, the row moves down one place.
  await table.locator('.cz-table-sort[data-key="amount"]').click();
  const sorted = await land(table, row, 'tbody tr');
  // Off the rows, the wash may leave; if it stays, it stays on its row.
  if (sorted.shown) expectExact(sorted);
  const other = table.locator('tr[data-customer="Mira Kale"]');
  await point(page, other);
  await landsOn(table, other, 'tbody tr');
});

test('tabs: the plate lands on the tab the keys and the pointer choose, and back on it when the pointer leaves', async ({
  page,
}) => {
  await openDocs(page);
  const list = page.locator('#tabs .cz-tabs-list');
  await list.scrollIntoViewIfNeeded();
  const tabs = list.getByRole('tab');
  await tabs.first().focus();
  for (const key of ['ArrowRight', 'ArrowRight']) await page.keyboard.press(key);
  await landsOn(list, tabs.nth(2), '[role="tab"]');
  await tabs.nth(1).click();
  await landsOn(list, tabs.nth(1), '[role="tab"]');
  await point(page, tabs.nth(3));
  await landsOn(list, tabs.nth(3), '[role="tab"]');
  await point(page, page.locator('#tabs header'));
  await landsOn(list, tabs.nth(1), '[role="tab"]');
});

test('tabs: a tab chosen by a press held until it shows gets the plate at its resting size', async ({ page }) => {
  await openDocs(page);
  const list = page.locator('#tabs .cz-tabs-list');
  await list.scrollIntoViewIfNeeded();
  const tab = list.getByRole('tab').nth(2);
  const box = await tab.boundingBox();
  if (!box) throw new Error('no tab');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  // A person holds the button longer than a script does: until the tab has sunk under the press.
  await expect
    .poll(() => tab.evaluate((element) => Number.parseFloat(getComputedStyle(element).scale)))
    .toBeLessThan(0.99);
  await page.mouse.up();
  await landsOn(list, tab, '[role="tab"]');
});

test('segmented: the plate lands on the option the pointer and the keys choose', async ({ page }) => {
  await openDocs(page);
  const control = page.locator('#segmented .cz-segmented').first();
  await control.scrollIntoViewIfNeeded();
  const labels = control.locator('label');
  await labels.nth(2).click();
  await landsOn(control, labels.nth(2), 'label');
  await labels.nth(2).locator('input').focus();
  await page.keyboard.press('ArrowRight');
  await landsOn(control, labels.nth(3), 'label');
});

test('pagination: the plate lands on the page chosen and on the one the next arrow moves to', async ({ page }) => {
  await openDocs(page);
  const nav = page.locator('#pagination .cz-pagination');
  await nav.scrollIntoViewIfNeeded();
  const pages = nav.locator('.cz-page[data-page]');
  await pages.nth(2).click();
  await landsOn(nav, pages.nth(2), '.cz-page:not([data-step])');
  await nav.locator('[data-step="next"]').click();
  await landsOn(nav, pages.nth(3), '.cz-page:not([data-step])');
});

test('app shell: the side nav plate lands on the place chosen, and on it again once folded to a rail', async ({
  page,
}) => {
  await openDocs(page);
  const shell = page.locator('#shell-demo');
  await shell.scrollIntoViewIfNeeded();
  const nav = shell.locator('.cz-sidenav-body');
  const place = nav.locator('.cz-nav-item').nth(2);
  await place.click();
  await landsOn(nav, place, '.cz-nav-item');
  await shell.locator('.cz-sidenav-toggle').click();
  await landsOn(nav, place, '.cz-nav-item');
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('app shell: the tab bar plate follows the place a finger chooses', async ({ page, browserName }) => {
    test.skip(
      browserName === 'firefox',
      'Playwright emulates no phone in Firefox, so phones are checked in Chromium and WebKit',
    );
    await openDocs(page);
    const bar = page.locator('#shell-demo .cz-tabbar');
    await bar.scrollIntoViewIfNeeded();
    const place = bar.locator('.cz-tabbar-item').nth(2);
    await place.tap();
    await landsOn(bar, place, '.cz-tabbar-item');
  });
});

test("toolbar: the plate lands on the button under the pointer, and a group's plate on the button chosen", async ({
  page,
}) => {
  await openDocs(page);
  const toolbar = page.locator('#tooltip .cz-toolbar');
  await toolbar.scrollIntoViewIfNeeded();
  const button = toolbar.locator('.cz-button').nth(2);
  await point(page, button);
  await landsOn(toolbar, button, '.cz-button');
  await openPlayground(page, 'design');
  const group = page.locator('#design-tools');
  const tool = group.locator('.cz-button').nth(2);
  await tool.click();
  await landsOn(group, tool, '.cz-button');
});

test('activity bar: the plate lands on the view chosen and on the one the keys reach', async ({ page }) => {
  await openPlayground(page, 'desktop');
  const bar = page.locator('.cz-activitybar');
  const views = bar.locator('.cz-activity');
  await views.nth(2).click();
  await landsOn(bar, views.nth(2), '.cz-activity');
  await views.nth(2).focus();
  await page.keyboard.press('ArrowDown');
  await landsOn(bar, views.nth(3), '.cz-activity');
});

test('sidebar: the plate lands on the heading under the pointer, and on a row arriving as its section opens', async ({
  page,
}) => {
  await openPlayground(page, 'desktop');
  const sidebar = page.locator('#editor-pane-side .cz-sidebar');
  const items = '.cz-sidebar-item, .cz-sidebar-heading';
  const heading = sidebar.locator('.cz-sidebar-heading').first();
  await point(page, heading);
  await landsOn(sidebar, heading, items);
  await heading.click();
  const row = sidebar.locator('.cz-sidebar-item').first();
  // The pointer goes to the row as soon as it shows, while its section is still opening.
  await expect(row).toBeVisible();
  await point(page, row);
  await landsOn(sidebar, row, items);
});

test('tree: the plate lands on the row under the pointer, and on a row sliding in as its folder opens', async ({
  page,
}) => {
  await openPlayground(page, 'desktop');
  const tree = page.locator('#editor-files');
  const rows = tree.locator('.cz-tree-row');
  await point(page, rows.nth(2));
  await landsOn(tree, rows.nth(2), '.cz-tree-row');
  // The closed components folder, and its first file.
  await tree.locator('.cz-tree-row:has(> .cz-tree-label:text-is("components"))').click();
  const child = tree.locator('[data-file="invoices"] > .cz-tree-row');
  // The pointer goes to the row as soon as it shows, while it is still sliding in.
  await expect(child).toBeVisible();
  await point(page, child);
  await landsOn(tree, child, '.cz-tree-row');
});

test('document tabs: the plate lands on the tab chosen, and stays on it as a tab before it folds away', async ({
  page,
}) => {
  await openPlayground(page, 'desktop');
  const strip = page.locator('#editor-tabs');
  const chosen = strip.locator('[data-file="api"]');
  await chosen.click();
  await landsOn(strip, chosen, '.cz-doctab');
  await strip.locator('[data-file="page"]').click({ button: 'middle' });
  await landsOn(strip, chosen, '.cz-doctab');
});

test('status bar: the plate lands on the item under the pointer', async ({ page }) => {
  await openPlayground(page, 'desktop');
  const bar = page.locator('.cz-statusbar');
  const item = bar.locator('button.cz-status-item').nth(1);
  await point(page, item);
  await landsOn(bar, item, 'button.cz-status-item');
});

test('colour picker: the plate lands on the swatch under the pointer as the picker grows, and on the one chosen', async ({
  page,
}) => {
  await openPlayground(page, 'design');
  await page.locator('.cz-color-field').click();
  const swatches = page.locator('#design-fill .cz-color-swatches');
  const chips = swatches.locator('.cz-color-chip');
  await nearlyGrown(swatches);
  await point(page, chips.nth(2));
  await landsOn(swatches, chips.nth(2), '.cz-color-chip');
  await chips.nth(5).click();
  await landsOn(swatches, chips.nth(5), '.cz-color-chip');
});

test('ribbon: the plate lands on the tab the keys and the pointer choose', async ({ page }) => {
  await openPlayground(page, 'docs-app');
  const strip = page.locator('.cz-ribbon-tabs');
  const tabs = strip.getByRole('tab');
  await tabs.first().focus();
  for (const key of ['ArrowRight', 'ArrowRight']) await page.keyboard.press(key);
  await landsOn(strip, tabs.nth(2), '[role="tab"]');
  await tabs.last().click();
  await landsOn(strip, tabs.last(), '[role="tab"]');
});

test('sortable: the plate lands on the slide chosen, follows one dragged and lands on it where it drops', async ({
  page,
}) => {
  await openPlayground(page, 'slides');
  const rail = page.locator('.cz-sortable');
  const items = ':scope > :not(.cz-glide)';
  const slides = rail.locator('.sl-thumb');
  await slides.nth(2).click();
  await landsOn(rail, slides.nth(2), items);
  // Dragged, the slide moves by hand and the plate goes with it.
  const dragged = slides.filter({ hasText: 'Q1 review' });
  const from = await dragged.boundingBox();
  const past = await slides.nth(1).boundingBox();
  if (!from || !past) throw new Error('no slides');
  const x = from.x + from.width / 2;
  const y = from.y + from.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  const by = past.y + past.height / 2 - y + 12;
  for (let step = 1; step <= 10; step++) await page.mouse.move(x, y + (by * step) / 10);
  const held = await rail.evaluate((root) => {
    const plate = root.querySelector(':scope > .cz-glide')?.getBoundingClientRect();
    const lifted = root.querySelector(':scope > [data-lifted]')?.getBoundingClientRect();
    return plate && lifted ? Math.abs(plate.top + plate.height / 2 - (lifted.top + lifted.height / 2)) : 99;
  });
  expect(held).toBeLessThan(4);
  await page.mouse.up();
  // Dropped, the slide is let go: until then it rests lifted, a little larger than the plate, and would be measured so.
  await expect(rail.locator(':scope > [data-lifted]')).toHaveCount(0);
  await landsOn(rail, dragged, items);
  // The keys move it on.
  await page.keyboard.press('Alt+ArrowDown');
  await landsOn(rail, dragged, items);
});
