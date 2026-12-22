import { expect, type Page, test } from '@playwright/test';
import { addMarkup as add, motionEnds, openPlayground as open, openDocs, watchPointer } from './page.ts';

// Menus, the menu bar, the context menu and the toolbar on the docs page and the desktop playground: what they do
// with parts added later, with menus shared between areas, and what they leave behind when they are undone.

/** Opens a desktop playground with nothing remembered from before. */
async function openPlayground(page: Page, name: string): Promise<void> {
  await page.addInitScript(() => localStorage.clear());
  await open(page, name);
}

const openMenus = (page: Page): Promise<string[]> =>
  page.evaluate(() =>
    [...document.querySelectorAll('.cz-menu:popover-open')].map(
      (menu) => menu.id || menu.getAttribute('aria-label') || '',
    ),
  );

test('a menu bar name added later opens its menu, and Escape gives focus back to it', async ({ page }) => {
  await openPlayground(page, 'desktop');
  await page.evaluate(() => {
    const bar = document.querySelector('.cz-menubar');
    bar?.insertAdjacentHTML(
      'beforeend',
      '<button type="button" class="cz-menubar-item" role="menuitem" popovertarget="late-menu">Tools</button>',
    );
    document.body.insertAdjacentHTML(
      'beforeend',
      '<div class="cz-popover cz-menu" id="late-menu" popover role="menu" aria-label="Tools"><button type="button" class="cz-menu-item" role="menuitem">Tasks</button></div>',
    );
  });
  const item = page.locator('[popovertarget="late-menu"]');
  await expect(item).toHaveAttribute('aria-haspopup', 'menu');
  await expect(item).toHaveAttribute('tabindex', '-1');
  await item.click();
  await expect.poll(() => openMenus(page)).toEqual(['late-menu']);
  await expect(item).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect.poll(() => openMenus(page)).toEqual([]);
  await expect(item).toHaveAttribute('aria-expanded', 'false');
  await expect(item).toBeFocused();
});

test('Arrow Up on a menu bar name opens its menu on the last row', async ({ page }) => {
  await openPlayground(page, 'desktop');
  await page.locator('[popovertarget="editor-mb-go"]').focus();
  await page.keyboard.press('ArrowUp');
  // The menu's own last row: the rows of the submenu it opens are another menu's.
  const last = page
    .locator('#editor-mb-go')
    .locator(':scope > .cz-menu-item, :scope > .cz-menu-sub > .cz-menu-item')
    .last();
  await expect(last).toBeFocused();
  // Focus enters a menu in the task after it opens; once the menu has grown in, that has long run and left it here.
  await motionEnds(page.locator('#editor-mb-go'));
  await expect(last).toBeFocused();
});

test('a menu bar undone with its menu open closes the menu and puts its names back', async ({ page }) => {
  await openPlayground(page, 'desktop');
  await page.click('[popovertarget="editor-mb-file"]');
  await expect.poll(() => openMenus(page)).toEqual(['editor-mb-file']);
  const left = await page.evaluate(async () => {
    const bar = document.querySelector('.cz-menubar') as HTMLElement;
    bar.remove();
    // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const item = bar.querySelector('.cz-menubar-item') as HTMLElement;
    return ['aria-expanded', 'aria-haspopup', 'tabindex'].filter((name) => item.hasAttribute(name));
  });
  expect(left).toEqual([]);
  await expect.poll(() => openMenus(page)).toEqual([]);
});

test('a context menu shared by two areas gives focus back to the one that opened it', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<section class="cz-context" id="area-a" data-cz-contextmenu="shared-menu" tabindex="0" aria-label="First">First</section>
<section class="cz-context" id="area-b" data-cz-contextmenu="shared-menu" tabindex="0" aria-label="Second">Second</section>
<div class="cz-popover cz-menu" id="shared-menu" popover role="menu"><button type="button" class="cz-menu-item" role="menuitem">Copy</button></div>`,
  );
  await page.locator('#area-a').focus();
  await page.keyboard.press('Shift+F10');
  await expect(page.locator('#shared-menu .cz-menu-item')).toBeFocused();
  await expect(page.locator('#area-a')).toHaveAttribute('data-open', '');
  await expect(page.locator('#area-b')).not.toHaveAttribute('data-open');
  await page.keyboard.press('Escape');
  await expect.poll(() => openMenus(page)).toEqual([]);
  await expect(page.locator('#area-a')).toBeFocused();
});

test('a menu opened from the keys puts focus on its first row, though the page moves under a mouse at rest', async ({
  page,
}) => {
  await openDocs(page);
  const trigger = page.locator('[popovertarget="menu-actions"]');
  await watchPointer(page);
  await trigger.hover();
  // Between the key and the menu's opening, what Safari sends as a page scrolls under the mouse.
  await trigger.evaluate((element) => {
    element.addEventListener('keydown', () => {
      const { clientX, clientY } = (window as unknown as { pointed: PointerEvent }).pointed;
      element.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX, clientY }));
    });
  });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#menu-actions .cz-menu-item').first()).toBeFocused();
});

test('a context menu whose area is undone while it is open closes, and its popover attribute comes back', async ({
  page,
}) => {
  await openDocs(page);
  const area = page.locator('[data-cz-contextmenu="context-actions"]');
  await area.scrollIntoViewIfNeeded();
  await area.click({ button: 'right', position: { x: 40, y: 20 } });
  await expect.poll(() => openMenus(page)).toEqual(['context-actions']);
  await area.evaluate((element) => element.remove());
  await expect.poll(() => openMenus(page)).toEqual([]);
  await expect(page.locator('#context-actions')).toHaveAttribute('popover', '');
});

test('a menu undone puts back the aria-expanded it gave rows with submenus', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<div class="cz-popover cz-menu" id="sub-host" popover role="menu" aria-label="File">
  <div class="cz-menu-sub" role="none">
    <button type="button" class="cz-menu-item" role="menuitem" aria-haspopup="menu">Export as</button>
    <div class="cz-popover cz-menu" popover role="menu" aria-label="Export as"><button type="button" class="cz-menu-item" role="menuitem">PDF</button></div>
  </div>
</div>`,
  );
  const row = page.locator('#sub-host [aria-haspopup="menu"]');
  await expect(row).toHaveAttribute('aria-expanded', 'false');
  const left = await page.evaluate(async () => {
    const menu = document.getElementById('sub-host') as HTMLElement;
    menu.remove();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return menu.querySelector('[aria-haspopup]')?.getAttribute('aria-expanded') ?? null;
  });
  expect(left).toBeNull();
});

test('a radio row outside any group leaves the rows of a group alone', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<button type="button" id="radio-trigger" popovertarget="radio-menu" aria-haspopup="menu">View</button>
<div class="cz-popover cz-menu" id="radio-menu" popover role="menu" aria-label="View" data-keep-open>
  <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="true" data-value="list">List</button>
  <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false" data-value="grid">Grid</button>
  <div role="group" aria-label="Sort by">
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="true" data-value="name">Name</button>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false" data-value="size">Size</button>
  </div>
</div>`,
  );
  await page.click('#radio-trigger');
  await page.locator('#radio-menu [data-value="grid"]').click();
  const checked = await page
    .locator('#radio-menu [role="menuitemradio"][aria-checked="true"]')
    .evaluateAll((rows) => rows.map((row) => row.getAttribute('data-value')));
  expect(checked).toEqual(['grid', 'name']);
});

test('Space typed while typing to jump joins the word and does not choose the row', async ({ page }) => {
  // The pause that ends a word is measured on the page's clock, which the test moves.
  await page.clock.install();
  await openDocs(page);
  await add(
    page,
    `<button type="button" id="jump-trigger" popovertarget="jump-menu" aria-haspopup="menu">Sort</button>
<div class="cz-popover cz-menu" id="jump-menu" popover role="menu" aria-label="Sort">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="name">Name</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="date-added">Date added</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="date-modified">Date modified</button>
</div>`,
  );
  const chosen = await page.evaluateHandle(() => {
    const values: string[] = [];
    document.getElementById('jump-menu')?.addEventListener('cz:select', (event) => {
      values.push((event as CustomEvent<{ value: string }>).detail.value);
    });
    return values;
  });
  await page.locator('#jump-trigger').focus();
  // Stopped, the clock gives every key the same moment, however long the machine takes between them.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
  await page.keyboard.press('Enter');
  await expect(page.locator('#jump-menu [data-value="name"]')).toBeFocused();
  await page.keyboard.type('date m');
  await expect(page.locator('#jump-menu [data-value="date-modified"]')).toBeFocused();
  expect(await openMenus(page)).toEqual(['jump-menu']);
  expect(await chosen.evaluate((values) => values)).toEqual([]);
  // After the 600 ms pause Space is the row's again, and chooses it.
  await page.clock.runFor(700);
  await page.clock.resume();
  await page.keyboard.press('Space');
  await expect.poll(() => openMenus(page)).toEqual([]);
  expect(await chosen.evaluate((values) => values)).toEqual(['date-modified']);
});

test('the More button takes its name from data-label-more', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<div class="cz-toolbar" id="label-bar" aria-label="Narrow" data-overflow data-label-more="Plus" style="inline-size: 120px">
  ${['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((name) => `<button type="button" class="cz-button" data-variant="ghost">${name}</button>`).join('')}
</div>`,
  );
  const more = page.locator('#label-bar .cz-toolbar-more');
  await expect(more).toBeVisible();
  await expect(more).toHaveAttribute('aria-label', 'Plus');
});

const BUTTONS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six']
  .map((name) => `<button type="button" class="cz-button" data-variant="ghost">${name}</button>`)
  .join('');

test('toolbar: as the row narrows and widens, exactly one shown control is its Tab stop', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<button type="button" class="cz-button" id="before-bar">Before</button>
<div class="cz-toolbar" id="stop-bar" aria-label="Format" data-overflow data-label-more="More" style="inline-size: 640px">${BUTTONS}</div>`,
  );
  const bar = page.locator('#stop-bar');
  const more = bar.locator('.cz-toolbar-more');
  const stops = () =>
    bar.evaluate((root) =>
      [...root.querySelectorAll('[tabindex="0"]')]
        .filter((control) => control.getClientRects().length > 0)
        .map((control) => control.getAttribute('aria-label') ?? control.textContent),
    );
  const tabbedIn = async (): Promise<boolean> => {
    await page.locator('#before-bar').focus();
    await page.keyboard.press('Tab');
    return bar.evaluate((root) => root.contains(document.activeElement));
  };
  await expect(more).toBeHidden();
  // The last button becomes the stop, then the row narrows until it moves into the More menu.
  await bar.getByRole('button', { name: 'Six' }).focus();
  await page.locator('#before-bar').focus();
  await bar.evaluate((root) => {
    root.style.inlineSize = '180px';
  });
  await expect(more).toBeVisible();
  await expect.poll(stops).toHaveLength(1);
  expect(await tabbedIn()).toBe(true);
  // The More button becomes the stop, then the row widens until everything fits and it goes.
  await more.focus();
  await page.locator('#before-bar').focus();
  await bar.evaluate((root) => {
    root.style.inlineSize = '640px';
  });
  await expect(more).toBeHidden();
  await expect.poll(stops).toHaveLength(1);
  expect(await tabbedIn()).toBe(true);
});

test('toolbar: inside a modal dialog its More menu can be reached and its rows pressed', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<dialog class="cz-dialog" id="bar-host" aria-label="Format">
  <div class="cz-dialog-body">
    <div class="cz-toolbar" id="modal-bar" aria-label="Format" data-overflow data-label-more="More" style="inline-size: 160px">
      ${['Bold', 'Italic', 'Underline', 'Strike', 'Code', 'Quote'].map((name) => `<button type="button" class="cz-button" data-variant="ghost" aria-pressed="false" data-value="${name.toLowerCase()}">${name}</button>`).join('')}
    </div>
  </div>
</dialog>`,
  );
  await page.evaluate(() => (document.getElementById('bar-host') as HTMLDialogElement).showModal());
  const bar = page.locator('#modal-bar');
  const more = bar.locator('.cz-toolbar-more');
  await expect(more).toBeVisible();
  await more.click();
  const row = page.getByRole('menuitemcheckbox', { name: 'Quote' });
  await expect(row).toBeVisible();
  await row.focus();
  await expect(row).toBeFocused();
  await row.click();
  await expect(bar.locator('[data-value="quote"]')).toHaveAttribute('aria-pressed', 'true');
});

test('menu: a row a script focuses as it opens the menu keeps focus', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<div class="cz-popover cz-menu" id="pick-menu" popover role="menu" aria-label="Pick">
  <button type="button" class="cz-menu-item" role="menuitem">One</button>
  <button type="button" class="cz-menu-item" role="menuitem">Two</button>
</div>`,
  );
  // Shown and focused in one task, ahead of the toggle event that tells the menu it opened.
  const focused = await page.evaluate(async () => {
    const menu = document.getElementById('pick-menu') as HTMLElement;
    const opened = new Promise((resolve) => menu.addEventListener('toggle', resolve, { once: true }));
    menu.showPopover();
    menu.querySelectorAll<HTMLElement>('.cz-menu-item')[1]?.focus();
    await opened;
    return document.activeElement?.textContent;
  });
  expect(focused).toBe('Two');
});

test('toolbar: its More menu is tied to its button once, and untied when the toolbar is undone', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<div class="cz-toolbar" id="tie-bar" aria-label="Narrow" data-overflow data-label-more="More" style="inline-size: 160px">${BUTTONS}</div>`,
  );
  const more = page.locator('#tie-bar .cz-toolbar-more');
  await expect(more).toBeVisible();
  for (let round = 0; round < 2; round++) {
    await more.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();
  }
  const left = await page.evaluate(async () => {
    const bar = document.getElementById('tie-bar') as HTMLElement;
    const button = bar.querySelector('.cz-toolbar-more') as HTMLElement;
    bar.remove();
    // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return button.style.getPropertyValue('anchor-name');
  });
  expect(left).toBe('');
});

test('a submenu stays beside its row as the page scrolls', async ({ page }) => {
  await openDocs(page);
  await add(
    page,
    `<div style="padding: 200px 0 1200px">
  <button type="button" class="cz-button" id="scroll-trigger" popovertarget="scroll-menu" aria-haspopup="menu" style="anchor-name: --scroll-trigger">File</button>
  <div class="cz-popover cz-menu" id="scroll-menu" popover role="menu" aria-label="File" style="position-anchor: --scroll-trigger">
    <button type="button" class="cz-menu-item" role="menuitem">New file</button>
    <div class="cz-menu-sub" role="none">
      <button type="button" class="cz-menu-item" role="menuitem" aria-haspopup="menu" id="scroll-row">Export as</button>
      <div class="cz-popover cz-menu" id="scroll-sub" popover role="menu" aria-label="Export as"><button type="button" class="cz-menu-item" role="menuitem">PDF</button></div>
    </div>
  </div>
</div>`,
  );
  await page.locator('#scroll-trigger').scrollIntoViewIfNeeded();
  await page.click('#scroll-trigger');
  await page.click('#scroll-row');
  await expect(page.locator('#scroll-sub')).toBeVisible();
  await motionEnds(page.locator('#scroll-sub'));
  const offset = () =>
    page.evaluate(() => {
      const row = (document.getElementById('scroll-row') as HTMLElement).getBoundingClientRect();
      const sub = (document.getElementById('scroll-sub') as HTMLElement).getBoundingClientRect();
      return { x: sub.left - row.right, y: sub.top - row.top };
    });
  const before = await offset();
  const scrolled = await page.evaluate(async () => {
    const from = window.scrollY;
    window.scrollBy(0, 60);
    // Script placement follows at most once a frame; two frames on, it has.
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return window.scrollY - from;
  });
  expect(scrolled).toBe(60);
  const after = await offset();
  expect(Math.abs(after.y - before.y)).toBeLessThan(1);
  expect(Math.abs(after.x - before.x)).toBeLessThan(1);
  expect(await page.evaluate(() => document.getElementById('scroll-sub')?.matches(':popover-open'))).toBe(true);
});

test('a context menu keeps its corner on the pointer at the window’s far corner, and an area inside another opens its own menu only', async ({
  page,
}) => {
  await openDocs(page);
  const menu = (id: string, row: string): string =>
    `<div class="cz-popover cz-menu" id="${id}" popover role="menu" aria-label="${row}"><button type="button" class="cz-menu-item" role="menuitem">${row}</button></div>`;
  await add(
    page,
    `<section class="cz-context" id="outer-area" data-cz-contextmenu="outer-menu" tabindex="0" aria-label="Board" style="position: fixed; z-index: 9; inset-block-end: 0; inset-inline-end: 0; inline-size: 300px; block-size: 200px">
  <div id="inner-area" data-cz-contextmenu="inner-menu" tabindex="0" style="inline-size: 120px; block-size: 80px">Card</div>
</section>${menu('outer-menu', 'New card')}${menu('inner-menu', 'Archive')}`,
  );
  const view = page.viewportSize();
  if (!view) throw new Error('no window');
  const [x, y] = [view.width - 20, view.height - 20];
  await page.mouse.click(x, y, { button: 'right' });
  await expect.poll(() => openMenus(page)).toEqual(['outer-menu']);
  await motionEnds(page.locator('#outer-menu'));
  const box = await page.locator('#outer-menu').boundingBox();
  if (!box) throw new Error('no menu');
  // No room after the pointer or below it: the menu grows the other way, its far corner on the pointer.
  expect(Math.abs(box.x + box.width - x)).toBeLessThan(1.5);
  expect(Math.abs(box.y + box.height - y)).toBeLessThan(1.5);
  await page.keyboard.press('Escape');
  await expect.poll(() => openMenus(page)).toEqual([]);
  await page.locator('#inner-area').click({ button: 'right' });
  await expect.poll(() => openMenus(page)).toEqual(['inner-menu']);
});

test('toolbar: a control added later goes to the More menu when it does not fit, and a disabled stop hands over', async ({
  page,
}) => {
  await openDocs(page);
  await add(
    page,
    `<div class="cz-toolbar" id="grow-bar" aria-label="Format" data-overflow data-label-more="More" style="inline-size: 180px">${BUTTONS}</div>`,
  );
  const bar = page.locator('#grow-bar');
  await expect(bar.locator('.cz-toolbar-more')).toBeVisible();
  await bar.evaluate((root) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cz-button';
    button.dataset.variant = 'ghost';
    button.textContent = 'Seven';
    root.querySelector('.cz-toolbar-more')?.before(button);
  });
  const seven = bar.getByRole('button', { name: 'Seven', includeHidden: true });
  await expect(seven).toHaveAttribute('data-overflowed', '');
  await bar.locator('.cz-toolbar-more').click();
  await expect(page.getByRole('menuitem', { name: 'Seven' })).toBeVisible();
  await page.keyboard.press('Escape');
  // The first control is the bar's Tab stop until it can no longer take focus.
  const one = bar.getByRole('button', { name: 'One' });
  await one.focus();
  await one.evaluate((button) => {
    (button as HTMLButtonElement).disabled = true;
  });
  await expect(bar.getByRole('button', { name: 'Two' })).toHaveAttribute('tabindex', '0');
  await expect(one).toHaveAttribute('tabindex', '-1');
});
