import { expect, type Page, test } from '@playwright/test';
import { addMarkup, holdsStill, motionEnds, openPlayground } from './page.ts';

// The find bar on the document playground: a count assistive technology hears in the page's words, a field that says
// when nothing matches, and a searched page that never moves and is left as it was.

async function open(page: Page): Promise<void> {
  await page.addInitScript(() => localStorage.clear());
  await openPlayground(page, 'docs-app');
}

/** Types a query; the bar searches a moment later, so each call is followed by a check that waits for its answer. */
const find = (page: Page, query: string): Promise<void> =>
  page.locator('#docs .cz-findbar-input[data-find]').fill(query);

test('the count is a status region in the page’s words, and a query that finds nothing marks the field', async ({
  page,
}) => {
  await open(page);
  await page.click('[data-open-find] >> nth=0');
  const count = page.locator('#docs [data-find-count]');
  const field = page.locator('#docs .cz-findbar-input[data-find]');
  await expect(count).toHaveAttribute('role', 'status');
  await find(page, 'invoice');
  await expect(count).toHaveText('1 of 7');
  await expect(field).not.toHaveAttribute('aria-invalid');
  await find(page, 'zebra crossing');
  await expect(count).toHaveText('No results');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await find(page, '');
  await expect(field).not.toHaveAttribute('aria-invalid');
  // A rolling count is busy until its words land, so they are read once.
  await find(page, 'invoice');
  await expect(count).toHaveText('1 of 7');
  await expect(count).not.toHaveAttribute('aria-busy');
});

test('searching moves nothing on the page, and undoing the bar leaves the page as it was', async ({ page }) => {
  await open(page);
  // Prose styles often take the space under the last paragraph; a plate added as a child at the first search would
  // take that place and move the page.
  await page.addStyleTag({ content: '.dx-page > :last-child { margin-block-end: 64px; }' });
  const boxes = (): Promise<string> =>
    page.evaluate(() => {
      const host = document.getElementById('docs-page') as HTMLElement;
      const parts = [host, ...host.children].filter((part) => !part.classList.contains('cz-find-plate'));
      return JSON.stringify(parts.map((part) => part.getBoundingClientRect()).map(({ y, height }) => [y, height]));
    });
  const before = await boxes();
  await page.click('[data-open-find] >> nth=0');
  const count = page.locator('#docs [data-find-count]');
  await find(page, 'invoice');
  await expect(count).toHaveText('1 of 7');
  await page.keyboard.press('Enter');
  await expect(count).toHaveText('2 of 7');
  // Read once the plate has glided to the next match and nothing on the page moves.
  await motionEnds(page.locator('#docs-page'));
  await holdsStill(page.locator('#docs-page .cz-find-plate'));
  expect(await boxes()).toBe(before);
  // Out of the page, the bar's behaviour is undone: the searched element has no style of its own again, and no plate.
  const host = await page.evaluate(async () => {
    const bar = document.querySelector('#docs .cz-findbar') as HTMLElement;
    bar.remove();
    // enhance() undoes a part as it hears it leave the page; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const element = document.getElementById('docs-page') as HTMLElement;
    return { style: element.getAttribute('style'), plates: element.querySelectorAll('.cz-find-plate').length };
  });
  expect(host).toEqual({ style: null, plates: 0 });
});

/** A second find bar over a host of its own, with the whole-word option and the replace row. */
async function addBar(page: Page): Promise<void> {
  await addMarkup(
    page,
    `<div class="cz-findbar" id="words-bar" data-target="words-host" data-label-count="{n} of {total}" data-label-empty="No results" hidden>
      <div class="cz-findbar-row">
        <input class="cz-findbar-input" data-find aria-label="Find">
        <span class="cz-findbar-count" data-find-count></span>
        <button type="button" class="cz-button" data-variant="ghost" data-size="sm" data-find-option="word" aria-pressed="false">Whole word</button>
        <button type="button" class="cz-button" data-variant="ghost" data-size="sm" data-find="close">Close</button>
      </div>
      <div class="cz-findbar-row" data-row="replace">
        <input class="cz-findbar-input" data-replace aria-label="Replace with">
        <button type="button" class="cz-button" data-variant="soft" data-size="sm" data-find="replace">Replace</button>
        <button type="button" class="cz-button" data-variant="soft" data-size="sm" data-find="all">All</button>
      </div>
    </div>
    <div id="words-host"><p id="hello">привет мир</p><p>мирный день</p><p id="apart"></p></div>`,
  );
  // Two text nodes side by side, as a framework renders {first}{second}.
  await page.evaluate(() => {
    const apart = document.getElementById('apart') as HTMLElement;
    apart.append(document.createTextNode('one '), document.createTextNode('two'));
    document.getElementById('words-bar')?.dispatchEvent(new CustomEvent('cz:find-open'));
  });
}

test('whole word knows words in every script', async ({ page }) => {
  await open(page);
  await addBar(page);
  const count = page.locator('#words-bar [data-find-count]');
  await page.locator('#words-bar .cz-findbar-input[data-find]').fill('мир');
  await expect(count).toHaveText('1 of 2');
  await page.locator('#words-bar [data-find-option="word"]').click();
  await expect(count).toHaveText('1 of 1');
});

test('replacing checks each match is still there, and joins only the text it replaced', async ({ page }) => {
  await open(page);
  await addBar(page);
  const count = page.locator('#words-bar [data-find-count]');
  await page.locator('#words-bar .cz-findbar-input[data-find]').fill('мир');
  await page.locator('#words-bar [data-find-option="word"]').click();
  await expect(count).toHaveText('1 of 1');
  await page.locator('#words-bar .cz-findbar-input[data-replace]').fill('свет');
  // Words typed in front of the match before the bar has searched again: the match it knew no longer holds the word.
  const stale = await page.evaluate(() => {
    const bar = document.getElementById('words-bar') as HTMLElement;
    const searched = new Promise((resolve) => bar.addEventListener('cz:find', resolve, { once: true }));
    Object.assign(window, { searched });
    const hello = document.getElementById('hello') as HTMLElement;
    (hello.firstChild as Text).insertData(7, 'ой ');
    bar.querySelector<HTMLElement>('[data-find="replace"]')?.click();
    return hello.textContent;
  });
  expect(stale).toBe('привет ой мир');
  // Once it has searched again, Replace takes the match, and the text nodes elsewhere stay as they were.
  await page.evaluate(() => (window as unknown as { searched: Promise<unknown> }).searched);
  await expect(count).toHaveText('1 of 1');
  await page.locator('#words-bar [data-find="replace"]').click();
  await expect(page.locator('#hello')).toHaveText('привет ой свет');
  expect(await page.locator('#apart').evaluate((element) => element.childNodes.length)).toBe(2);
  expect(await page.locator('#hello').evaluate((element) => element.childNodes.length)).toBe(1);
});

test('two find bars on one page keep each other’s matches lit', async ({ page }) => {
  await open(page);
  await page.click('[data-open-find] >> nth=0');
  await find(page, 'invoice');
  await expect(page.locator('#docs [data-find-count]')).toHaveText('1 of 7');
  const lit = (): Promise<number> =>
    page.evaluate(
      () => (CSS as unknown as { highlights: Map<string, { size: number }> }).highlights.get('cz-find')?.size ?? 0,
    );
  // Every match but the current one is lit.
  await expect.poll(lit).toBe(6);
  await addBar(page);
  await page.locator('#words-bar .cz-findbar-input[data-find]').fill('мир');
  await expect(page.locator('#words-bar [data-find-count]')).toHaveText('1 of 2');
  await expect.poll(lit).toBe(7);
  await page.locator('#words-bar [data-find="close"]').click();
  await expect.poll(lit).toBe(6);
});

/** A find bar over a host of its own: a table whose cells paint their own background, or plain text. */
async function addCovered(page: Page, cells: boolean): Promise<void> {
  const host = cells
    ? '<table><tbody><tr><td style="background-color: canvas">Silva</td><td style="background-color: canvas">Rivera</td></tr></tbody></table>'
    : '<p>Silva and Rivera</p>';
  await addMarkup(
    page,
    `<div class="cz-findbar" id="cover-bar" data-target="cover-host" data-label-count="{n} of {total}" data-label-empty="No results" hidden>
      <div class="cz-findbar-row">
        <input class="cz-findbar-input" data-find aria-label="Find">
        <span class="cz-findbar-count" data-find-count></span>
      </div>
    </div>
    <div id="cover-host">${host}</div>`,
  );
  await page.evaluate(() => document.getElementById('cover-bar')?.dispatchEvent(new CustomEvent('cz:find-open')));
  await page.locator('#cover-bar .cz-findbar-input[data-find]').fill('Silva');
  await expect(page.locator('#cover-bar [data-find-count]')).toHaveText('1 of 1');
}

/** How many ranges the shared highlight of this name holds, and whether the bar's plate shows. */
const lit = (page: Page) =>
  page.evaluate(() => {
    const current = CSS.highlights.get('cz-find-current');
    const plate = document.querySelector<HTMLElement>('#cover-host .cz-find-plate');
    return { current: current?.size ?? 0, plate: plate !== null && 'shown' in plate.dataset };
  });

test('over cells with their own background the current match is lit by a highlight, not the hidden plate', async ({
  page,
}) => {
  await open(page);
  await addCovered(page, true);
  await expect.poll(() => lit(page)).toEqual({ current: 1, plate: false });
  // Undoing the bar takes its range out of the shared highlight.
  await page.evaluate(() => document.getElementById('cover-bar')?.remove());
  await expect.poll(() => lit(page)).toEqual({ current: 0, plate: false });
});

test('over plain text the current match still shows the plate, and no second highlight', async ({ page }) => {
  await open(page);
  await addCovered(page, false);
  await expect.poll(() => lit(page)).toEqual({ current: 0, plate: true });
});
