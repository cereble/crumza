import { expect, type Page, test } from '@playwright/test';
import { addMarkup, openDocs, watchConsole } from './page.ts';

// The app shell, in the docs' own contained demo (#shell-demo) and in the docs page itself (.doc-app).
const DEMO = '#shell-demo';
const settles = { timeout: 3000 } as const;

/** Brings the whole demo frame into the middle of the window, clear of the docs' own top bar. */
const centreDemo = (page: Page) =>
  page.locator('.doc-frame').evaluate((frame) => frame.scrollIntoView({ block: 'center' }));

/** Opens the docs with the shells' remembered states already set, the demo in view. */
async function openShell(page: Page, stored: Record<string, string> = {}): Promise<void> {
  await page.addInitScript((entries) => {
    for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
  }, stored);
  await openDocs(page);
  await centreDemo(page);
}

const box = (page: Page, selector: string) =>
  page.locator(selector).evaluate((element) => {
    const { left, right, top, bottom, width, height } = element.getBoundingClientRect();
    return { left, right, top, bottom, width, height };
  });

const sidenavWidth = (page: Page, app = DEMO) => box(page, `${app} > .cz-sidenav`).then((rect) => rect.width);

/** Moves the pointer to the middle of an element. */
async function pointAt(page: Page, selector: string, steps = 1): Promise<void> {
  const rect = await box(page, selector);
  await page.mouse.move(rect.left + rect.width / 2, rect.top + rect.height / 2, { steps });
}

/**
 * Reloads once the browser holds `value` under `key`. Chromium hands a page's storage writes to the browser
 * asynchronously, so a reload straight after one can begin before it lands; a second tab in the same session reads
 * what the browser holds.
 */
async function reloadWhenStored(page: Page, key: string, value: string): Promise<void> {
  const other = await page.context().newPage();
  watchConsole(other);
  await other.goto(page.url());
  await expect.poll(() => other.evaluate((name) => localStorage.getItem(name), key)).toBe(value);
  await other.close();
  await page.reload({ waitUntil: 'networkidle' });
}

test('the collapse button folds the side nav to a rail and back, and the choice survives a reload', async ({
  page,
}) => {
  await openShell(page);
  const app = page.locator(DEMO);
  const toggle = app.locator('.cz-sidenav-toggle');
  await expect(app).toHaveAttribute('data-cz-sidenav', 'open');
  await expect(toggle).toHaveAccessibleName('Collapse sidebar');
  await toggle.click();
  await expect(app).toHaveAttribute('data-cz-sidenav', 'rail');
  await expect.poll(() => sidenavWidth(page), settles).toBe(60);
  // The page gave the words for each state; the library has none of its own.
  await expect(toggle).toHaveAccessibleName('Open sidebar');

  await reloadWhenStored(page, 'cz-demo-sidenav', 'rail');
  await centreDemo(page);
  await expect(app).toHaveAttribute('data-cz-sidenav', 'rail');
  expect(await sidenavWidth(page)).toBe(60);
  // The docs' own shell keeps its own choice.
  await expect(page.locator('.doc-app')).toHaveAttribute('data-cz-sidenav', 'open');

  await toggle.click();
  await expect(app).toHaveAttribute('data-cz-sidenav', 'open');
  await expect.poll(() => sidenavWidth(page), settles).toBe(200);
  await reloadWhenStored(page, 'cz-demo-sidenav', 'open');
  await expect(app).toHaveAttribute('data-cz-sidenav', 'open');
});

test('the collapse button leads the top bar, its icon on the content line and 16 px before the title; phones have none', async ({
  page,
}) => {
  await openShell(page);
  for (const app of [DEMO, '.doc-app']) {
    const toggle = page.locator(`${app} > .cz-topbar > .cz-sidenav-toggle`);
    await expect(toggle).toBeVisible();
    const at = await toggle.evaluate((button) => {
      const bar = button.parentElement as HTMLElement;
      const main = bar.parentElement?.querySelector(':scope > .cz-main') as HTMLElement;
      const icon = (button.querySelector('svg') as SVGElement).getBoundingClientRect();
      // The first words after it that show: the page's title or its trail.
      let next = button.nextElementSibling;
      while (next && (getComputedStyle(next).display === 'none' || !next.textContent?.trim()))
        next = next.nextElementSibling;
      const words = document.createTreeWalker(next as Node, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => (node.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP),
      });
      const range = document.createRange();
      range.selectNodeContents(words.nextNode() as Node);
      const line = main.getBoundingClientRect().left + Number.parseFloat(getComputedStyle(main).paddingInlineStart);
      return {
        first: bar.firstElementChild === button,
        edge: icon.left - line,
        gap: range.getBoundingClientRect().left - icon.right,
      };
    });
    expect(at.first).toBe(true);
    expect(Math.abs(at.edge)).toBeLessThan(0.5);
    expect(at.gap).toBeGreaterThanOrEqual(15.5);
    expect(at.gap).toBeLessThan(17.5);
  }
  // A phone has no side nav to fold.
  await page.setViewportSize({ width: 390, height: 844 });
  for (const app of [DEMO, '.doc-app'])
    await expect(page.locator(`${app} > .cz-topbar > .cz-sidenav-toggle`)).toBeHidden();
});

test('peeking the rail on hover lays it over the main area, which does not move', async ({ page }) => {
  await openShell(page, { 'cz-demo-sidenav': 'rail' });
  const before = await box(page, `${DEMO} > .cz-main`);
  // Record the main area on every frame from before the pointer arrives until the peek has landed, however few
  // frames a busy machine draws on the way.
  await page.evaluate((selector) => {
    const main = document.querySelector(`${selector} > .cz-main`) as HTMLElement;
    const nav = document.querySelector(`${selector} > .cz-sidenav`) as HTMLElement;
    const sampling = { seen: [] as number[][], done: false };
    Object.assign(window, { sampling });
    const until = performance.now() + 5000;
    const tick = (): void => {
      const { left, top, width, height } = main.getBoundingClientRect();
      sampling.seen.push([left, top, width, height]);
      if (nav.getBoundingClientRect().width < 200 && performance.now() < until) requestAnimationFrame(tick);
      else sampling.done = true;
    };
    requestAnimationFrame(tick);
  }, DEMO);
  await pointAt(page, `${DEMO} .cz-nav-item[data-place="design"]`);
  await expect(page.locator(DEMO)).toHaveAttribute('data-cz-peek', '');
  await expect.poll(() => sidenavWidth(page), settles).toBe(200);
  const sidenav = await box(page, `${DEMO} > .cz-sidenav`);
  expect(sidenav.right).toBeGreaterThan(before.left + 100);
  type Sampling = { sampling: { seen: number[][]; done: boolean } };
  await expect.poll(() => page.evaluate(() => (window as unknown as Sampling).sampling.done), settles).toBe(true);
  const seen = await page.evaluate(() => (window as unknown as Sampling).sampling.seen);
  expect(seen.length).toBeGreaterThan(1);
  for (const frame of seen) expect(frame).toEqual([before.left, before.top, before.width, before.height]);
  // Leaving folds it again.
  await page.mouse.move(before.right - 20, before.bottom - 20);
  await expect(page.locator(DEMO)).not.toHaveAttribute('data-cz-peek');
  await expect.poll(() => sidenavWidth(page), settles).toBe(60);
});

test('Tab into the rail peeks it at once, and focus shows more than hover does', async ({ page, browserName }) => {
  // Safari moves through every control with Option+Tab; plain Tab skips buttons and links.
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await openShell(page, { 'cz-demo-sidenav': 'rail' });
  const app = page.locator(DEMO);
  // Start from a stop just before the demo, so the next Tab lands on its first control.
  await page.evaluate((selector) => {
    const before = document.createElement('button');
    before.id = 'before-demo';
    before.textContent = 'Before';
    document.querySelector(selector)?.closest('.doc-frame')?.before(before);
    before.focus();
  }, DEMO);
  await centreDemo(page);
  await page.keyboard.press(tab);
  await expect(page.locator(`${DEMO} .cz-switcher`)).toBeFocused();
  await expect(app).toHaveAttribute('data-cz-peek', '');
  // A keyboard change lands at once: the side nav is open on the next frame, with no width moving.
  expect(await sidenavWidth(page)).toBe(200);

  // What an item shows: its own colour and background, and the plate under it.
  const look = (place: string) =>
    page.evaluate(
      ({ selector, place }) => {
        const item = document.querySelector(`${selector} .cz-nav-item[data-place="${place}"]`) as HTMLElement;
        const r = item.getBoundingClientRect();
        const plate = [...document.querySelectorAll(`${selector} .cz-glide[data-shown]`)].find((p) => {
          const b = p.getBoundingClientRect();
          return Math.abs(b.top - r.top) < 1 && Math.abs(b.height - r.height) < 1;
        });
        // Compare where colours land, not a frame of their fade.
        for (const animation of [item, plate].flatMap((element) => element?.getAnimations() ?? [])) {
          animation.finish();
        }
        const style = getComputedStyle(item);
        return [style.color, style.backgroundColor, plate ? getComputedStyle(plate).backgroundColor : 'none'];
      },
      { selector: DEMO, place },
    );
  const resting = await look('search');
  // The current item already holds the plate; focus on it deepens the plate.
  const current = await look('library');
  await page.keyboard.press(tab);
  await expect(page.locator(`${DEMO} .cz-nav-item[data-place="library"]`)).toBeFocused();
  const focusedCurrent = await look('library');
  expect(focusedCurrent).not.toEqual(current);
  await page.keyboard.press(tab);
  await expect(page.locator(`${DEMO} .cz-nav-item[data-place="search"]`)).toBeFocused();
  const focused = await look('search');
  expect(focused).not.toEqual(resting);

  // Focus leaving folds it at once. Hover peeks the rail too and brings the plate under the item, but the item
  // itself stays as it rests: the focus plate belongs to the keyboard alone, so focus is never mistaken for hover.
  await page.evaluate(() => (document.activeElement as HTMLElement).blur());
  await expect(app).not.toHaveAttribute('data-cz-peek');
  await pointAt(page, `${DEMO} .cz-nav-item[data-place="search"]`);
  await expect(app).toHaveAttribute('data-cz-peek', '');
  await expect.poll(async () => (await look('search'))[2], settles).not.toBe('none');
  const hoveredSearch = await look('search');
  expect(hoveredSearch[1]).toBe(resting[1]);
  expect(hoveredSearch).not.toEqual(focused);
  await pointAt(page, `${DEMO} .cz-nav-item[data-place="library"]`);
  await expect.poll(async () => (await look('library'))[2], settles).not.toBe('none');
  expect(await look('library')).not.toEqual(focusedCurrent);

  // Where there is no plate, the account row in the foot, hover washes the row and focus paints the focus plate.
  const account = `${DEMO} .cz-sidenav-foot .cz-nav-item[popovertarget]`;
  const background = () =>
    page.locator(account).evaluate((el) => {
      for (const animation of el.getAnimations()) animation.finish();
      return getComputedStyle(el).backgroundColor;
    });
  await pointAt(page, account);
  await expect.poll(background, settles).not.toBe('rgba(0, 0, 0, 0)');
  const hovered = await background();
  await page.mouse.move(5, 300);
  await expect(app).not.toHaveAttribute('data-cz-peek');
  await page.locator('#before-demo').focus();
  await centreDemo(page);
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press(tab);
    if (await page.locator(account).evaluate((el) => el === document.activeElement)) break;
  }
  await expect(page.locator(account)).toBeFocused();
  await expect.poll(background, settles).not.toBe(hovered);
  expect(await background()).not.toBe('rgba(0, 0, 0, 0)');
});

test('rail items name themselves in a tooltip on their end side', async ({ page }) => {
  await openShell(page, { 'cz-demo-sidenav': 'rail' });
  // Resting on the rail peeks it open; Escape folds it again under the pointer, which leaves it folded.
  const library = `${DEMO} .cz-nav-item[data-place="library"]`;
  await pointAt(page, library, 6);
  await expect(page.locator(DEMO)).toHaveAttribute('data-cz-peek', '', settles);
  await page.locator(library).focus();
  await page.keyboard.press('Escape');
  await expect(page.locator(DEMO)).not.toHaveAttribute('data-cz-peek');
  await expect.poll(() => sidenavWidth(page), settles).toBe(60);
  // Labels are hidden in the rail; they stay in the accessibility tree.
  const label = page.locator(`${DEMO} .cz-nav-item[data-place="general"] .cz-nav-label`);
  await expect.poll(() => label.evaluate((el) => getComputedStyle(el).opacity), settles).toBe('0');
  await expect(page.locator(`${DEMO} .cz-nav-item[data-place="general"]`)).toHaveAccessibleName('General');

  await pointAt(page, `${DEMO} .cz-nav-item[data-place="general"]`, 6);
  const tip = page.locator(`${DEMO} > .cz-sidenav > .cz-tip`);
  await expect(tip).toHaveAttribute('data-shown', '', settles);
  await expect(tip).toHaveText('General');
  await expect(page.locator(DEMO)).not.toHaveAttribute('data-cz-peek');
  const item = await box(page, `${DEMO} .cz-nav-item[data-place="general"]`);
  await expect
    .poll(async () => {
      const at = await box(page, `${DEMO} > .cz-sidenav > .cz-tip`);
      return at.left >= item.right && Math.abs(at.top + at.height / 2 - (item.top + item.height / 2)) < 1;
    }, settles)
    .toBe(true);
  // It moves on to the next item and takes its name.
  await pointAt(page, `${DEMO} .cz-nav-item[data-place="settings"]`, 6);
  await expect(tip).toHaveText('Settings', settles);
});

test('under reduced motion the side nav changes size at once', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1360, height: 900 } });
  const page = await context.newPage();
  await openShell(page);
  const sizes = await page.evaluate(async (selector) => {
    const app = document.querySelector(selector) as HTMLElement;
    const sidenav = app.querySelector(':scope > .cz-sidenav') as HTMLElement;
    (app.querySelector('.cz-sidenav-toggle') as HTMLElement).click();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const moving = [app, ...app.querySelectorAll('.cz-sidenav, .cz-sidenav *')]
      .flatMap((element) => element.getAnimations())
      .map((animation) => (animation as CSSTransition).transitionProperty ?? '')
      .filter((property) => /width|height|padding|margin|grid|translate|scale/.test(property));
    return { width: sidenav.getBoundingClientRect().width, moving };
  }, DEMO);
  expect(sizes).toEqual({ width: 60, moving: [] });
  await context.close();
});

test('right to left mirrors the shell', async ({ page }) => {
  await openShell(page, { 'cz-demo-sidenav': 'rail' });
  await page.evaluate(() => {
    document.documentElement.dir = 'rtl';
  });
  const app = await box(page, DEMO);
  const main = await box(page, `${DEMO} > .cz-main`);
  const rail = await box(page, `${DEMO} > .cz-sidenav`);
  expect(Math.abs(rail.right - app.right)).toBeLessThan(1);
  expect(main.right).toBeLessThanOrEqual(rail.left + 1);
  // The peek opens toward the inline end, the left, over the main area, which stays put.
  await pointAt(page, `${DEMO} .cz-nav-item[data-place="design"]`);
  await expect.poll(() => sidenavWidth(page), settles).toBe(200);
  const peek = await box(page, `${DEMO} > .cz-sidenav`);
  expect(Math.abs(peek.right - app.right)).toBeLessThan(1);
  expect(peek.left).toBeLessThan(main.right - 100);
  expect(await box(page, `${DEMO} > .cz-main`)).toEqual(main);
});

test('on a phone the tab bar takes the side nav’s place and nothing sits under it', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await openDocs(page);
  for (const app of ['.doc-app', DEMO]) {
    await expect(page.locator(`${app} > .cz-sidenav`)).toBeHidden();
    await expect(page.locator(`${app} > .cz-tabbar`)).toBeVisible();
  }
  expect(await page.locator('.doc-app > .cz-tabbar .cz-tabbar-item').count()).toBeLessThanOrEqual(5);
  // No menu button stands in for the navigation.
  await expect(page.getByRole('button', { name: /^menu$/i })).toHaveCount(0);

  // The page's tab bar holds to the foot of the screen; at the very end the content stops above it.
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect.poll(() => box(page, '.doc-app > .cz-tabbar').then((bar) => Math.round(bar.bottom)), settles).toBe(844);
  const bar = await box(page, '.doc-app > .cz-tabbar');
  expect(bar.height).toBe(56);
  const last = await box(page, '.doc-main > :last-child');
  expect(last.bottom).toBeLessThanOrEqual(bar.top);

  // The demo does the same inside its own frame.
  await page.locator('#app-shell').scrollIntoViewIfNeeded();
  await page.locator(DEMO).evaluate((app) => app.scrollTo(0, app.scrollHeight));
  const frame = await box(page, DEMO);
  const demoBar = await box(page, `${DEMO} > .cz-tabbar`);
  expect(Math.abs(demoBar.bottom - frame.bottom)).toBeLessThan(1);
  const table = await box(page, `${DEMO} .cz-table`);
  expect(table.bottom).toBeLessThanOrEqual(demoBar.top);
  await context.close();
});

test('a tablet starts with the rail, unless the side nav was kept open', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 768, height: 1024 } });
  const page = await context.newPage();
  await openShell(page);
  await expect(page.locator('.doc-app')).toHaveAttribute('data-cz-sidenav', 'rail');
  await expect(page.locator(DEMO)).toHaveAttribute('data-cz-sidenav', 'rail');
  // The pointer starts over the rail, which can peek before it moves away, so the width is read once it settles.
  await expect.poll(() => sidenavWidth(page, '.doc-app')).toBe(60);
  await page.evaluate(() => localStorage.setItem('cz-docs-sidenav', 'open'));
  await reloadWhenStored(page, 'cz-docs-sidenav', 'open');
  await expect(page.locator('.doc-app')).toHaveAttribute('data-cz-sidenav', 'open');
  await context.close();
});

/** Every border, shadow, ring or blur drawn by the shells' own parts right now. */
const decorations = (page: Page) =>
  page.evaluate(() => {
    const parts = [
      '.cz-app',
      '.cz-app > :is(.cz-sidenav, .cz-topbar, .cz-tabbar, .cz-main)',
      '.cz-app > :is(.cz-sidenav, .cz-topbar, .cz-tabbar) *',
    ].join(', ');
    const found: string[] = [];
    for (const element of document.querySelectorAll(parts)) {
      if (element.closest('svg') || element.matches(':popover-open, :popover-open *')) continue;
      const style = getComputedStyle(element);
      const name = `${element.tagName.toLowerCase()}.${[...element.classList].join('.')}`;
      const border = ['Top', 'Right', 'Bottom', 'Left'].some(
        (side) =>
          style.getPropertyValue(`border-${side.toLowerCase()}-style`) !== 'none' &&
          Number.parseFloat(style.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0,
      );
      if (border) found.push(`${name}: border`);
      if (style.boxShadow !== 'none' || style.textShadow !== 'none') found.push(`${name}: shadow`);
      if (style.outlineStyle !== 'none' && Number.parseFloat(style.outlineWidth) > 0) found.push(`${name}: ring`);
      if (style.filter.includes('drop-shadow') || (style.backdropFilter ?? 'none') !== 'none')
        found.push(`${name}: filter`);
    }
    return found;
  });

test('no shell part draws a border, a shadow or a ring, in any state', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await openShell(page);
  // Two shells' worth of parts are read each time, so selectors that found none would check nothing.
  expect(await page.locator('.cz-app > :is(.cz-sidenav, .cz-topbar, .cz-tabbar) *').count()).toBeGreaterThan(40);
  const seen: string[] = [...(await decorations(page))];
  // Hover and keyboard focus, open.
  await pointAt(page, `${DEMO} .cz-nav-item[data-place="design"]`);
  seen.push(...(await decorations(page)));
  await page.locator(`${DEMO} .cz-nav-item[data-place="members"]`).focus();
  await page.keyboard.press(tab);
  seen.push(...(await decorations(page)));
  // Folded, peeking, and with a tooltip.
  await page.locator(`${DEMO} .cz-sidenav-toggle`).click();
  await expect.poll(() => sidenavWidth(page), settles).toBe(60);
  seen.push(...(await decorations(page)));
  await page.mouse.move(5, 400);
  await pointAt(page, `${DEMO} .cz-nav-item[data-place="general"]`);
  await expect.poll(() => sidenavWidth(page), settles).toBe(200);
  seen.push(...(await decorations(page)));
  // The tab bar on a phone, with an item focused.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.doc-app > .cz-tabbar .cz-tabbar-item').first().focus();
  seen.push(...(await decorations(page)));
  expect([...new Set(seen)]).toEqual([]);
});

test('undone, the collapse buttons show their own words again', async ({ page }) => {
  await openDocs(page);
  await addMarkup(
    page,
    `<div class="cz-app" id="late-app" data-cz-sidenav-key="late-shell">
  <nav class="cz-sidenav" aria-label="Main">
    <button type="button" class="cz-sidenav-toggle" id="late-worded" data-label-open="Fold the menu" data-label-rail="Open the menu"><span class="cz-nav-label">Menu</span></button>
    <button type="button" class="cz-sidenav-toggle" id="late-named" aria-label="Menu" data-label-open="Fold the menu" data-label-rail="Open the menu"></button>
    <div class="cz-sidenav-body"></div>
  </nav>
  <main class="cz-main">Main</main>
</div>`,
  );
  await expect(page.locator('#late-worded .cz-nav-label')).toHaveText('Fold the menu');
  await expect(page.locator('#late-named')).toHaveAttribute('aria-label', 'Fold the menu');
  const left = await page.evaluate(async () => {
    const app = document.getElementById('late-app') as HTMLElement;
    app.remove();
    // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return [
      app.querySelector('#late-worded .cz-nav-label')?.textContent,
      app.querySelector('#late-named')?.getAttribute('aria-label'),
    ];
  });
  expect(left).toEqual(['Menu', 'Menu']);
});
