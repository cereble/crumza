import { expect, type Locator, type Page, test } from '@playwright/test';
import { addMarkup, holdsStill, openPlayground, said } from './page.ts';

// The spreadsheet on the sheets playground: a grid a keyboard can leave, that assistive technology can read, that
// mirrors on a right-to-left page and that leaves nothing behind when it is undone.

const GRID = '#sheets .cz-spreadsheet';

async function open(page: Page): Promise<Locator> {
  await page.addInitScript(() => localStorage.clear());
  await openPlayground(page, 'sheets');
  // Every cz:select and cz:change the grid fires, in order.
  await page.evaluate((selector) => {
    const fired: { type: string; detail: unknown }[] = [];
    const grid = document.querySelector(selector) as HTMLElement;
    for (const type of ['cz:select', 'cz:change']) {
      grid.addEventListener(type, (event) => fired.push({ type, detail: (event as CustomEvent).detail }));
    }
    Object.assign(window, { fired });
  }, GRID);
  return page.locator(GRID);
}

/** A cell by its name, such as E3: the row's header cell comes first, so column A is the second child. */
const cell = (page: Page, ref: string): Locator => {
  const [, letters = 'A', row = '1'] = /^([A-Z])(\d+)$/.exec(ref) ?? [];
  return page.locator(`${GRID} tbody tr:nth-child(${row}) td:nth-child(${letters.charCodeAt(0) - 63})`);
};
const fired = (page: Page, type: string): Promise<{ range: string; ref: string; cells?: unknown[] }[]> =>
  page.evaluate(
    (kind) =>
      (window as unknown as { fired: { type: string; detail: { range: string; ref: string } }[] }).fired
        .filter((each) => each.type === kind)
        .map((each) => each.detail),
    type,
  );
const lastRange = async (page: Page): Promise<string | undefined> => (await fired(page, 'cz:select')).at(-1)?.range;
const activeRef = (page: Page): Promise<string | null> => page.locator('#sheets-formula .cz-formula-ref').textContent();

test('Tab leaves the grid at its first and last columns, and moves along between them', async ({ page }) => {
  const grid = await open(page);
  await cell(page, 'B3').click();
  await page.keyboard.press('Tab');
  expect(await activeRef(page)).toBe('C3');
  await expect(grid).toBeFocused();
  await cell(page, 'H3').click();
  await page.keyboard.press('Tab');
  await expect(grid).not.toBeFocused();
  // Back in from the formula bar by the keyboard, to the first column, and out again the other way. (After a click,
  // WebKit starts Shift Tab from the clicked cell, so it lands on the grid once more before it leaves.)
  await page.locator('#sheets-formula .cz-formula-input').focus();
  await page.keyboard.press('Tab');
  await expect(grid).toBeFocused();
  await page.keyboard.press('Home');
  await page.keyboard.press('Shift+Tab');
  await expect(grid).not.toBeFocused();
  await expect(page.locator('#sheets-formula .cz-formula-input')).toBeFocused();
});

test('assistive technology reads a grid: headers, the active cell and the selected range', async ({ page }) => {
  await open(page);
  const grid = page.getByRole('grid', { name: 'Invoices' });
  await expect(grid).toHaveAttribute('aria-multiselectable', 'true');
  await expect(page.locator(`${GRID} > table`)).toHaveAttribute('role', 'presentation');
  await expect(grid.getByRole('columnheader', { name: 'B', exact: true })).toHaveCount(1);
  await expect(grid.getByRole('rowheader', { name: '3', exact: true })).toHaveCount(1);
  await expect(grid.getByRole('row')).toHaveCount(27);
  await cell(page, 'B3').click();
  await cell(page, 'C4').click({ modifiers: ['Shift'] });
  // The grid points at the active cell by its id, and the four cells of the range say they are selected.
  const active = await grid.evaluate((element) => {
    const id = element.getAttribute('aria-activedescendant') ?? '';
    return document.getElementById(id)?.closest('tr')?.querySelector('th')?.textContent ?? null;
  });
  expect(active).toBe('4');
  await expect(grid.locator('td[aria-selected="true"]')).toHaveCount(4);
  await expect(grid.getByRole('gridcell', { selected: true })).toHaveCount(4);
  await expect(said(page)).toHaveText('B3 to C4 selected');
  // An edit is read out in the page's words.
  await cell(page, 'E3').click();
  await page.keyboard.type('2000');
  await page.keyboard.press('Enter');
  await expect(said(page)).toHaveText('E3: $2,000.00');
});

test('arrows and column widths mirror on a right-to-left page', async ({ page }) => {
  await open(page);
  await page.evaluate(() => document.getElementById('sheets')?.setAttribute('dir', 'rtl'));
  await cell(page, 'B3').click();
  await page.keyboard.press('ArrowRight');
  expect(await activeRef(page)).toBe('A3');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  expect(await activeRef(page)).toBe('C3');
  // The column's edge is on its left now: dragging it further left widens it. The handle is pressed on the column's
  // own half, its right one, clear of the next column's header.
  const col = page.locator(`${GRID} col`).nth(2);
  const width = (): Promise<number> =>
    col.evaluate((element) => Number.parseFloat((element as HTMLElement).style.width));
  const before = await width();
  const handle = await page.locator(`${GRID} thead th`).nth(2).locator('.cz-spreadsheet-resize').boundingBox();
  if (!handle) throw new Error('no resize handle');
  const x = handle.x + handle.width * 0.75;
  await page.mouse.move(x, handle.y + handle.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 6; i++) await page.mouse.move(x - i * 5, handle.y + handle.height / 2);
  await page.mouse.up();
  expect(await width()).toBeCloseTo(before + 30, 0);
  // And from the keyboard, the arrow that points out of the column's end side widens it.
  await cell(page, 'B3').click();
  const now = await width();
  await page.keyboard.press('Alt+Shift+ArrowLeft');
  expect(await width()).toBe(now + 8);
});

test('a column widens and narrows from the keyboard', async ({ page }) => {
  await open(page);
  const col = page.locator(`${GRID} col`).nth(3);
  const width = (): Promise<number> =>
    col.evaluate((element) => Number.parseFloat((element as HTMLElement).style.width));
  const before = await width();
  await cell(page, 'C3').click();
  await page.keyboard.press('Alt+Shift+ArrowRight');
  expect(await width()).toBe(before + 8);
  await expect(said(page)).toHaveText(`Column C, ${before + 8} pixels`);
  await page.keyboard.press('Alt+Shift+ArrowLeft');
  await page.keyboard.press('Alt+Shift+ArrowLeft');
  expect(await width()).toBe(before - 8);
  expect(await activeRef(page)).toBe('C3');
});

test('Ctrl Space takes the whole column and Shift Space the whole row', async ({ page }) => {
  await open(page);
  await cell(page, 'C5').click();
  await page.keyboard.press('Control+Space');
  expect(await lastRange(page)).toBe('C1:C26');
  await cell(page, 'C5').click();
  await page.keyboard.press('Shift+Space');
  expect(await lastRange(page)).toBe('A5:H5');
  await expect(page.locator(`${GRID} .cz-spreadsheet-editor`)).toHaveCount(0);
});

test('a paste ignores the newline a spreadsheet ends it with, and cz:change names every cell written', async ({
  page,
}) => {
  const grid = await open(page);
  // Two rows over the last two clients: the Total row under them keeps its words.
  await cell(page, 'A10').click();
  await grid.evaluate((element) => {
    const data = new DataTransfer();
    data.setData('text/plain', 'Kite\t1-20\r\nRivet\t1-21\r\n');
    element.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  });
  await expect(cell(page, 'B11')).toHaveText('1-21');
  await expect(cell(page, 'A12')).toHaveText('Total');
  let change = (await fired(page, 'cz:change')).at(-1);
  expect(change?.range).toBe('A10:B11');
  expect(change?.cells).toHaveLength(4);
  await expect(said(page)).toHaveText('Pasted into A10:B11');
  // Clearing a range reports the range too.
  await cell(page, 'A10').click();
  await cell(page, 'B11').click({ modifiers: ['Shift'] });
  await page.keyboard.press('Delete');
  change = (await fired(page, 'cz:change')).at(-1);
  expect(change?.range).toBe('A10:B11');
  expect(change?.cells).toHaveLength(4);
  await expect(cell(page, 'B11')).toHaveText('');
});

test('a percent typed shows as one, and cells that refer to each other show #CYCLE', async ({ page }) => {
  await open(page);
  await cell(page, 'B14').click();
  await page.keyboard.type('50%');
  await page.keyboard.press('Enter');
  await expect(cell(page, 'B14')).toHaveText('50%');
  await cell(page, 'C14').click();
  await page.keyboard.type('=D14');
  await page.keyboard.press('Tab');
  await page.keyboard.type('=C14');
  await page.keyboard.press('Enter');
  await expect(cell(page, 'C14')).toHaveText('#CYCLE');
  await expect(cell(page, 'D14')).toHaveText('#CYCLE');
});

test('leaving the page and coming back removes the open editor and adds nothing twice', async ({ page }) => {
  const grid = await open(page);
  await cell(page, 'B3').click();
  await page.keyboard.press('F2');
  await expect(grid.locator('.cz-spreadsheet-editor')).toHaveCount(1);
  await grid.evaluate(async (element) => {
    // A frame apart, so enhance() hears the grid leave and come back as two changes, not as one move.
    const tick = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));
    const parent = element.parentNode as Node;
    const next = element.nextSibling;
    // Out of the page without its editor losing focus first, as a framework that unmounts it would.
    const input = element.querySelector('.cz-spreadsheet-editor');
    input?.addEventListener('blur', (event) => event.stopImmediatePropagation(), { capture: true });
    element.remove();
    await tick();
    parent.insertBefore(element, next);
    await tick();
  });
  await expect(grid.locator('.cz-spreadsheet-editor')).toHaveCount(0);
  await expect(grid.locator('.cz-spreadsheet-resize')).toHaveCount(8);
  await expect(grid.locator('.cz-spreadsheet-cursor')).toHaveCount(1);
  await expect(grid.locator('.cz-spreadsheet-value')).toHaveCount(26 * 8);
});

test('a resize moves the frame to its cell without an event or a scroll', async ({ page }) => {
  const grid = await open(page);
  await cell(page, 'F20').click();
  const scrolled = await grid.evaluate((element) => element.scrollTop);
  const selects = (await fired(page, 'cz:select')).length;
  // Column A grows past the grid's width, so the table grows too.
  await page
    .locator(`${GRID} col`)
    .nth(1)
    .evaluate((col) => {
      (col as HTMLElement).style.width = '900px';
    });
  const cursor = grid.locator('.cz-spreadsheet-cursor');
  const off = async (): Promise<number> =>
    Math.abs(((await cursor.boundingBox())?.x ?? 0) - ((await cell(page, 'F20').boundingBox())?.x ?? 0));
  await expect.poll(off).toBeLessThan(2);
  await holdsStill(cursor);
  expect(await off()).toBeLessThan(2);
  expect((await fired(page, 'cz:select')).length).toBe(selects);
  expect(await grid.evaluate((element) => element.scrollTop)).toBe(scrolled);
});

test('on a German page, opening a cell and closing it again changes nothing and fires nothing', async ({ page }) => {
  const grid = await open(page);
  await page.evaluate(() => document.getElementById('sheets')?.setAttribute('lang', 'de'));
  // Numbers stored as code may write them: with an exponent, a plus, and grouping commas.
  const raws: Record<string, string> = { B14: '1.5e3', C14: '+5.5', D14: '1,234.5' };
  for (const [ref, raw] of Object.entries(raws)) {
    await grid.evaluate((element, detail) => element.dispatchEvent(new CustomEvent('cz:cell-set', { detail })), {
      ref,
      raw,
    });
  }
  const shown = await Promise.all(Object.keys(raws).map((ref) => cell(page, ref).textContent()));
  const changes = (await fired(page, 'cz:change')).length;
  // F2 then Enter; a double-click then a click on another cell; Enter to edit then Tab.
  await cell(page, 'B14').click();
  await page.keyboard.press('F2');
  await page.keyboard.press('Enter');
  await cell(page, 'C14').dblclick();
  await expect(grid.locator('.cz-spreadsheet-editor')).toHaveCount(1);
  await cell(page, 'C16').click();
  await expect(grid.locator('.cz-spreadsheet-editor')).toHaveCount(0);
  await cell(page, 'D14').click();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  // And Enter in the formula bar on a cell that was not changed.
  await cell(page, 'B14').click();
  await page.locator('#sheets-formula .cz-formula-input').click();
  await page.keyboard.press('Enter');
  for (const [i, [ref, raw]] of Object.entries(raws).entries()) {
    await expect(cell(page, ref)).toHaveAttribute('data-raw', raw);
    await expect(cell(page, ref)).toHaveText(shown[i] ?? '');
  }
  expect((await fired(page, 'cz:change')).length).toBe(changes);
});

test('a click on another field while a cell is edited keeps focus in that field', async ({ page }) => {
  const grid = await open(page);
  await cell(page, 'B14').click();
  await page.keyboard.type('12');
  await expect(grid.locator('.cz-spreadsheet-editor')).toHaveCount(1);
  const formula = page.locator('#sheets-formula .cz-formula-input');
  await formula.click();
  await expect(formula).toBeFocused();
  await expect(grid.locator('.cz-spreadsheet-editor')).toHaveCount(0);
  await expect(cell(page, 'B14')).toHaveAttribute('data-raw', '12');
  // Enter, Tab and Escape still hand focus back to the grid.
  await cell(page, 'B15').click();
  await page.keyboard.press('F2');
  await page.keyboard.press('Escape');
  await expect(grid).toBeFocused();
});

test('what a cell holds is the sheet’s value: an edit stays when the sheet is undone and wired again', async ({
  page,
}) => {
  await open(page);
  await addMarkup(
    page,
    `<div class="cz-spreadsheet" id="kept-sheet" aria-label="Kept" data-label-edit="Edit {cell}" data-label-changed="{cell}: {value}">
      <table>
        <thead><tr><th></th><th>A</th><th>B</th></tr></thead>
        <tbody><tr><th>1</th><td>5</td><td data-raw="7"></td></tr></tbody>
      </table>
    </div>`,
  );
  const sheet = page.locator('#kept-sheet');
  const first = sheet.locator('td').first();
  const second = sheet.locator('td').nth(1);
  await first.click();
  await page.keyboard.type('9');
  await page.keyboard.press('Tab');
  await page.keyboard.type('8');
  await page.keyboard.press('Enter');
  // Out of the page, the behaviour is undone: what the cells hold, and show, stays; its own parts go.
  const undone = await sheet.evaluate(async (element) => {
    const tick = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));
    const parent = element.parentNode as Node;
    element.remove();
    await tick();
    const cells = [...element.querySelectorAll('td')].map((td) => [td.getAttribute('data-raw'), td.innerHTML]);
    const made = element.querySelectorAll('.cz-spreadsheet-value, .cz-spreadsheet-cursor').length;
    parent.appendChild(element);
    await tick();
    return { cells, made };
  });
  expect(undone).toEqual({
    cells: [
      ['9', '9'],
      ['8', '8'],
    ],
    made: 0,
  });
  await expect(first).toHaveText('9');
  await expect(second).toHaveText('8');
  await expect(sheet.locator('.cz-spreadsheet-value')).toHaveCount(2);
});

test('a cut takes the range’s values with it and leaves its cells empty', async ({ page }) => {
  const grid = await open(page);
  await cell(page, 'A10').click();
  await cell(page, 'B11').click({ modifiers: ['Shift'] });
  const before = await Promise.all(['A10', 'B10', 'A11', 'B11'].map((ref) => cell(page, ref).textContent()));
  const carried = await grid.evaluate((element) => {
    const data = new DataTransfer();
    element.dispatchEvent(new ClipboardEvent('cut', { clipboardData: data, bubbles: true, cancelable: true }));
    return data.getData('text/plain');
  });
  expect(
    carried
      .trimEnd()
      .split(/\r?\n/)
      .map((row) => row.split('\t')),
  ).toEqual([before.slice(0, 2), before.slice(2)]);
  for (const ref of ['A10', 'B10', 'A11', 'B11']) await expect(cell(page, ref)).toHaveText('');
  expect((await fired(page, 'cz:change')).at(-1)?.range).toBe('A10:B11');
});
