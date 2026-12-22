import { writeFileSync } from 'node:fs';
import { expect, type Page, type TestInfo, test } from '@playwright/test';
import { build } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import { holdsStill, motionEnds, said, watchConsole } from './page.ts';

// The drag lists: document tabs, the sortable list and the tree, on a right-to-left page, where the first tab sits on
// the right. Each part is wired by hand from the kit the docs build installs, so a test holds its disposer: a drag
// lands where the pointer left it, the keys move items and say so, items added later are set up, and disposing in the
// middle of a drag leaves nothing behind.

const kit = new URL('../src/crumza/', import.meta.url);
const bundle = await build({
  stdin: {
    contents: [
      "import { docTabs } from './components/doc-tabs';",
      "import { sortable } from './components/sortable';",
      "import { tree } from './components/tree';",
      "import { trackInput } from './lib/motion/env';",
      'trackInput();',
      'Object.assign(window, { czLists: { docTabs, sortable, tree } });',
    ].join('\n'),
    resolveDir: new URL('.', kit).pathname,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'iife',
  target: esbuildTargets(),
  logLevel: 'warning',
});
const script = bundle.outputFiles[0]?.text ?? '';

const MOVED = 'data-label-moved="{name}, moved to {position} of {total}"';
const tab = (name: string, more = ''): string =>
  `<div class="cz-doctab" data-name="${name}"${more}><span class="cz-doctab-label">${name}</span><span class="cz-doctab-close"></span></div>`;
const leaf = (name: string): string =>
  `<li class="cz-tree-item" role="treeitem" data-name="${name}"><span class="cz-tree-row"><span class="cz-tree-label">${name}</span></span></li>`;
const PAGE = (dir: 'rtl' | 'ltr'): string => `<!doctype html>
<html lang="en" dir="${dir}">
<head><meta charset="utf-8"><base href="${new URL('../', import.meta.url).href}"><link rel="stylesheet" href="dist/docs.css"></head>
<body style="padding: 40px">
  <div class="cz-doctabs" id="tabs" role="tablist" aria-label="Files" ${MOVED} style="inline-size: 640px">
    ${tab('one', ' aria-selected="true"')}${tab('two')}${tab('three', ' aria-disabled="true"')}${tab('four')}
  </div>
  <div class="cz-sortable" id="row" data-orientation="horizontal" role="listbox" aria-label="Steps" ${MOVED}>
    ${['a', 'b', 'c', 'd'].map((name) => `<div role="option" aria-label="${name}" data-name="${name}" style="inline-size: 80px; block-size: 40px">${name}</div>`).join('')}
  </div>
  <ul class="cz-tree" id="tree" role="tree" aria-label="Files" data-label-rename="Rename {name}" ${MOVED} style="inline-size: 320px">
    <li class="cz-tree-item" role="treeitem" aria-expanded="false" data-name="src"><span class="cz-tree-row"><span class="cz-tree-label">src</span></span><ul role="group">${leaf('a.ts')}</ul></li>
    ${leaf('b.ts')}${leaf('c.ts')}
  </ul>
</body>
</html>`;

type Part = 'docTabs' | 'sortable' | 'tree';
type Seen = { type: string; name: string; index?: number; position?: string; target?: string };
type Lists = { czLists: Record<Part, (root: HTMLElement) => () => void>; czUndo: Record<string, () => void> };

/** Opens the page with the three parts wired, motion on or off, and every cz event counted on the page. */
async function open(
  page: Page,
  info: TestInfo,
  { dir = 'rtl', calm = true }: { dir?: 'rtl' | 'ltr'; calm?: boolean } = {},
): Promise<void> {
  watchConsole(page);
  if (calm) await page.emulateMedia({ reducedMotion: 'reduce' });
  const file = info.outputPath('lists.html');
  writeFileSync(file, PAGE(dir));
  await page.goto(`file://${file}`, { waitUntil: 'load' });
  await page.addScriptTag({ content: script });
  await page.evaluate(() => {
    const { czLists } = window as unknown as Lists;
    const get = (id: string) => document.getElementById(id) as HTMLElement;
    const czUndo = {
      tabs: czLists.docTabs(get('tabs')),
      row: czLists.sortable(get('row')),
      tree: czLists.tree(get('tree')),
    };
    const seen: Seen[] = [];
    for (const type of ['cz:reorder', 'cz:move', 'cz:select']) {
      document.addEventListener(type, (event) => {
        const detail = (event as CustomEvent).detail as Record<string, unknown>;
        const item = (detail.item ?? (detail.items as HTMLElement[])?.[0]) as HTMLElement;
        seen.push({
          type,
          name: item.dataset.name ?? '',
          ...(typeof detail.index === 'number' ? { index: detail.index } : {}),
          ...(typeof detail.position === 'string' ? { position: detail.position } : {}),
          ...(detail.target instanceof HTMLElement ? { target: detail.target.dataset.name ?? '' } : {}),
        });
      });
    }
    Object.assign(window, { czUndo, seen });
  });
}

const order = (page: Page, id: string): Promise<string[]> =>
  page.evaluate(
    (at) =>
      [...(document.getElementById(at)?.querySelectorAll<HTMLElement>(':scope > [data-name]') ?? [])].map(
        (one) => one.dataset.name ?? '',
      ),
    id,
  );
const seen = (page: Page, type: string) =>
  page.evaluate((kind) => (window as unknown as { seen: Seen[] }).seen.filter((one) => one.type === kind), type);

/** Presses on the middle of `from` and drags it sideways by `dx` in small steps, then lets go unless told to hold. */
async function drag(page: Page, selector: string, dx: number, dy = 0, { hold = false } = {}): Promise<void> {
  const box = await page.locator(selector).boundingBox();
  if (!box) throw new Error(`no ${selector}`);
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(x + (dx * i) / 12, y + (dy * i) / 12);
  if (!hold) await page.mouse.up();
}

/** The distance between the middles of two elements along the row. */
async function apart(page: Page, a: string, b: string): Promise<number> {
  const [one, two] = await Promise.all([page.locator(a).boundingBox(), page.locator(b).boundingBox()]);
  if (!one || !two) throw new Error('no boxes');
  return two.x + two.width / 2 - (one.x + one.width / 2);
}

test('right to left, a tab dragged along the strip lands past the one neighbour it passed', async ({ page }, info) => {
  await open(page, info);
  // The first tab sits on the right; its neighbour lies to the left.
  const step = await apart(page, '#tabs [data-name="one"]', '#tabs [data-name="two"]');
  expect(step).toBeLessThan(0);
  await drag(page, '#tabs [data-name="one"]', step - 12);
  await expect.poll(() => order(page, 'tabs')).toEqual(['two', 'one', 'three', 'four']);
  expect(await seen(page, 'cz:reorder')).toEqual([{ type: 'cz:reorder', name: 'one', index: 1 }]);
});

test('right to left, a sortable row item dragged leftwards lands one place on', async ({ page }, info) => {
  await open(page, info);
  const step = await apart(page, '#row [data-name="a"]', '#row [data-name="b"]');
  expect(step).toBeLessThan(0);
  await drag(page, '#row [data-name="a"]', step - 10);
  await expect.poll(() => order(page, 'row')).toEqual(['b', 'a', 'c', 'd']);
  expect(await seen(page, 'cz:reorder')).toEqual([{ type: 'cz:reorder', name: 'a', index: 1 }]);
});

test('right to left, the keys follow the reading direction and Alt moves an item, said aloud', async ({
  page,
}, info) => {
  await open(page, info);
  // Sortable: in a row, the left arrow goes on.
  await page.locator('#row [data-name="a"]').click();
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#row [data-name="b"]')).toBeFocused();
  await page.keyboard.press('Alt+ArrowLeft');
  await expect.poll(() => order(page, 'row')).toEqual(['a', 'c', 'b', 'd']);
  await expect(said(page)).toHaveText('b, moved to 3 of 4');
  await expect(page.locator('#row [data-name="b"]')).toBeFocused();

  // Document tabs: Alt and the left arrow move the tab on along the strip.
  await page.locator('#tabs [data-name="one"]').click();
  await page.keyboard.press('Alt+ArrowLeft');
  await expect.poll(() => order(page, 'tabs')).toEqual(['two', 'one', 'three', 'four']);
  await expect(said(page)).toHaveText('one, moved to 2 of 4');
  await expect(page.locator('#tabs [data-name="one"]')).toBeFocused();
  expect((await seen(page, 'cz:reorder')).map(({ name, index }) => [name, index])).toEqual([
    ['b', 2],
    ['one', 1],
  ]);

  // Tree: Alt and Down move the item after its next sibling, through cz:move.
  await page.locator('#tree [data-name="b.ts"] > .cz-tree-row').click();
  await page.keyboard.press('Alt+ArrowDown');
  await expect.poll(() => order(page, 'tree')).toEqual(['src', 'c.ts', 'b.ts']);
  expect(await seen(page, 'cz:move')).toEqual([{ type: 'cz:move', name: 'b.ts', position: 'after', target: 'c.ts' }]);
  await expect(said(page)).toHaveText('b.ts, moved to 3 of 3');
  await expect(page.locator('#tree [data-name="b.ts"]')).toBeFocused();
  // F2 names its field from the page's words.
  await page.keyboard.press('F2');
  await expect(page.locator('#tree .cz-tree-rename')).toHaveAttribute('aria-label', 'Rename b.ts');
  await page.keyboard.press('Escape');
});

test('right to left, a wheel turned down scrolls the strip toward its end', async ({ page }, info) => {
  await open(page, info);
  await page.locator('#tabs').evaluate((strip) => {
    strip.style.inlineSize = '160px';
  });
  const box = await page.locator('#tabs').boundingBox();
  if (!box) throw new Error('no strip');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.wheel(0, 120);
  // Right to left, scrollLeft counts down from 0 toward the end.
  await expect.poll(() => page.locator('#tabs').evaluate((strip) => strip.scrollLeft)).toBeLessThan(0);
});

test('a disabled document tab is never chosen, and the arrows pass over it', async ({ page }, info) => {
  await open(page, info, { dir: 'ltr' });
  const chosen = () =>
    page.evaluate(() => document.querySelector<HTMLElement>('#tabs [aria-selected="true"]')?.dataset.name);
  // Playwright will not press what says it is disabled unless forced; a person can still click it.
  await page.locator('#tabs [data-name="three"]').click({ force: true });
  expect(await chosen()).toBe('one');
  await expect(page.locator('#tabs [data-name="three"]')).not.toBeFocused();
  await page.locator('#tabs [data-name="three"]').dispatchEvent('cz:activate', { bubbles: true });
  expect(await chosen()).toBe('one');
  await page.locator('#tabs [data-name="two"]').click();
  await page.keyboard.press('ArrowRight');
  expect(await chosen()).toBe('four');
  await page.keyboard.press('ArrowLeft');
  expect(await chosen()).toBe('two');
});

test('items added later are set up: a tree lays them out, and tabs are wired and undone', async ({ page }, info) => {
  await open(page, info, { dir: 'ltr' });
  const added = await page.evaluate(async () => {
    const tree = document.getElementById('tree') as HTMLElement;
    const make = (html: string): HTMLElement => {
      const holder = document.createElement('ul');
      holder.innerHTML = html;
      return holder.firstElementChild as HTMLElement;
    };
    // A child loaded into the closed folder, and a new closed folder with a group of its own.
    tree
      .querySelector('[data-name="src"] > [role="group"]')
      ?.append(
        make(
          '<li class="cz-tree-item" role="treeitem" data-name="lazy"><span class="cz-tree-row"><span class="cz-tree-label">lazy</span></span></li>',
        ),
      );
    tree.append(
      make(
        '<li class="cz-tree-item" role="treeitem" aria-expanded="false" data-name="lib"><span class="cz-tree-row"><span class="cz-tree-label">lib</span></span><ul role="group"><li class="cz-tree-item" role="treeitem"><span class="cz-tree-row"><span class="cz-tree-label">x.ts</span></span></li></ul></li>',
      ),
    );
    const strip = document.getElementById('tabs') as HTMLElement;
    strip.insertAdjacentHTML(
      'beforeend',
      '<div class="cz-doctab" data-name="five"><span class="cz-doctab-label">five</span><span class="cz-doctab-close"></span></div>',
    );
    // Each part hears items arrive and sets them up at once; a frame on, that has run.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const lazy = tree.querySelector<HTMLElement>('[data-name="lazy"]');
    const five = strip.querySelector<HTMLElement>('[data-name="five"]');
    const before = {
      depth: lazy?.style.getPropertyValue('--cz-depth'),
      level: lazy?.getAttribute('aria-level'),
      tabindex: lazy?.getAttribute('tabindex'),
      hidden: tree.querySelector<HTMLElement>('[data-name="lib"] > [role="group"]')?.hidden,
      tab: [five?.getAttribute('role'), five?.getAttribute('aria-selected'), five?.getAttribute('tabindex')],
    };
    const { czUndo } = window as unknown as Lists;
    czUndo.tabs?.();
    return { ...before, afterTab: [five?.getAttribute('role'), five?.getAttribute('aria-keyshortcuts')] };
  });
  expect(added).toEqual({
    depth: '1',
    level: '2',
    tabindex: '-1',
    hidden: true,
    tab: ['tab', 'false', '-1'],
    afterTab: [null, null],
  });
});

test('disposing in the middle of a drag ends it and leaves nothing behind', async ({ page }, info) => {
  await open(page, info, { calm: false });
  const leftovers = () =>
    page.evaluate(() => ({
      marks: document.querySelectorAll('[data-dragging], [data-dragged], [data-lifted], [data-drop-into]').length,
      made: document.querySelectorAll('.cz-tree-ghost, .cz-tree-drop').length,
      moved: [...document.querySelectorAll<HTMLElement>('[data-name]')].filter((one) => one.style.translate).length,
    }));
  const undo = (name: string) =>
    page.evaluate((key) => {
      (window as unknown as Lists).czUndo[key]?.();
    }, name);

  // The tree: right to left, the drop line starts past the indent on the right and runs to the left edge.
  const target = await page.locator('#tree [data-name="c.ts"] > .cz-tree-row').boundingBox();
  const from = await page.locator('#tree [data-name="b.ts"] > .cz-tree-row').boundingBox();
  if (!target || !from) throw new Error('no rows');
  await drag(
    page,
    '#tree [data-name="b.ts"] > .cz-tree-row',
    0,
    target.y + target.height * 0.8 - (from.y + from.height / 2),
    {
      hold: true,
    },
  );
  await expect(page.locator('.cz-tree-ghost')).toHaveCount(1);
  await expect(page.locator('#tree .cz-tree-drop[data-shown]')).toHaveCount(1);
  // The line is measured where it comes to rest.
  await motionEnds(page.locator('#tree'));
  await holdsStill(page.locator('#tree .cz-tree-drop'));
  const [line, tree] = await Promise.all([
    page.locator('#tree .cz-tree-drop').boundingBox(),
    page.locator('#tree').boundingBox(),
  ]);
  if (!line || !tree) throw new Error('no line');
  expect(Math.abs(line.x - (tree.x + 4))).toBeLessThan(2);
  expect(Math.abs(tree.x + tree.width - (line.x + line.width) - 24)).toBeLessThan(2);
  await undo('tree');
  await page.mouse.up();

  // Document tabs and the sortable row, held mid-drag with their neighbours parting.
  await drag(page, '#tabs [data-name="one"]', -90, 0, { hold: true });
  await expect(page.locator('#tabs[data-dragging]')).toHaveCount(1);
  await undo('tabs');
  await page.mouse.up();
  await drag(page, '#row [data-name="a"]', -60, 0, { hold: true });
  await expect(page.locator('#row [data-lifted]')).toHaveCount(1);
  await undo('row');
  await page.mouse.up();

  // Nothing is left, and nothing comes back on any of the frames a spring would have run on: half a second of them
  // at sixty a second, and more time than that on a slow machine, whose frames each step a spring further.
  expect(await leftovers()).toEqual({ marks: 0, made: 0, moved: 0 });
  const after = await page.evaluate(async () => {
    let most = 0;
    for (let frame = 0; frame < 30; frame++) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      const marks = document.querySelectorAll('[data-dragging], [data-dragged], [data-lifted], [data-drop-into]');
      const made = document.querySelectorAll('.cz-tree-ghost, .cz-tree-drop');
      const moved = [...document.querySelectorAll<HTMLElement>('[data-name]')].filter((one) => one.style.translate);
      most = Math.max(most, marks.length + made.length + moved.length);
    }
    return most;
  });
  expect(after).toBe(0);
  expect(await order(page, 'tree')).toEqual(['src', 'b.ts', 'c.ts']);
});

test('a tree dragged inside a modal dialog draws its ghost in the top layer, at the pointer', async ({
  page,
}, info) => {
  await open(page, info, { dir: 'ltr' });
  await page.evaluate(() => {
    const host = document.createElement('dialog');
    host.id = 'tree-host';
    document.body.append(host);
    host.append(document.getElementById('tree') as HTMLElement);
    host.showModal();
  });
  const row = page.locator('#tree [data-name="b.ts"] > .cz-tree-row');
  const box = await row.boundingBox();
  if (!box) throw new Error('no row');
  await drag(page, '#tree [data-name="b.ts"] > .cz-tree-row', 30, 20, { hold: true });
  const ghost = page.locator('.cz-tree-ghost');
  await expect(ghost).toHaveCount(1);
  expect(await ghost.evaluate((element) => element.matches(':popover-open'))).toBe(true);
  await holdsStill(ghost);
  const at = await ghost.boundingBox();
  if (!at) throw new Error('no ghost');
  // It trails the pointer 14 px after it and 10 px above, in the window's coordinates.
  expect(Math.abs(at.x - (box.x + box.width / 2 + 30 + 14))).toBeLessThan(2);
  expect(Math.abs(at.y - (box.y + box.height / 2 + 20 - 10))).toBeLessThan(2);
  await page.mouse.up();
});

test('a rename left for another field keeps focus there, not on the tree', async ({ page }, info) => {
  await open(page, info, { dir: 'ltr' });
  await page.evaluate(() =>
    document.body.insertAdjacentHTML('beforeend', '<input id="elsewhere" aria-label="Search">'),
  );
  await page.locator('#tree [data-name="b.ts"] > .cz-tree-row').click();
  await page.keyboard.press('F2');
  await expect(page.locator('#tree .cz-tree-rename')).toBeFocused();
  await page.locator('#elsewhere').click();
  await expect(page.locator('#tree .cz-tree-rename')).toHaveCount(0);
  await expect(page.locator('#elsewhere')).toBeFocused();
});

test('Escape and Enter in a rename end it and close nothing around the tree', async ({ page }, info) => {
  await open(page, info, { dir: 'ltr' });
  await page.evaluate(() => {
    const host = document.createElement('dialog');
    host.id = 'rename-host';
    const form = document.createElement('form');
    form.method = 'dialog';
    host.append(form);
    document.body.append(host);
    form.append(document.getElementById('tree') as HTMLElement);
    host.showModal();
  });
  const hostOpen = () => page.evaluate(() => (document.getElementById('rename-host') as HTMLDialogElement).open);
  await page.locator('#tree [data-name="b.ts"] > .cz-tree-row').click();
  await page.keyboard.press('F2');
  await expect(page.locator('#tree .cz-tree-rename')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#tree .cz-tree-rename')).toHaveCount(0);
  expect(await hostOpen()).toBe(true);
  await page.keyboard.press('F2');
  // A file's name is selected without its extension, so one letter renames it.
  await page.keyboard.type('d');
  await page.keyboard.press('Enter');
  await expect(page.locator('#tree .cz-tree-rename')).toHaveCount(0);
  await expect(page.locator('#tree [data-name="b.ts"] .cz-tree-label')).toHaveText('d.ts');
  expect(await hostOpen()).toBe(true);
});

test('a sortable item moved by the keys keeps its own inline translate once it lands', async ({ page }, info) => {
  await open(page, info, { dir: 'ltr', calm: false });
  const own = () =>
    page.evaluate(() =>
      document.querySelector<HTMLElement>('#row [data-name="b"]')?.style.getPropertyValue('translate'),
    );
  await page.evaluate(() => {
    document.querySelector<HTMLElement>('#row [data-name="b"]')?.style.setProperty('translate', '0px 1px');
  });
  await page.locator('#row [data-name="a"]').click();
  await page.keyboard.press('Alt+ArrowRight');
  await expect.poll(() => order(page, 'row')).toEqual(['b', 'a', 'c', 'd']);
  await holdsStill(page.locator('#row [data-name="b"]'));
  await holdsStill(page.locator('#row [data-name="a"]'));
  expect(await own()).toBe('0px 1px');
  await page.evaluate(() => (window as unknown as Lists).czUndo.row?.());
  expect(await own()).toBe('0px 1px');
});

test('a sortable list with nothing chosen has one Tab stop, also as items come and go', async ({ page }, info) => {
  await open(page, info, { dir: 'ltr' });
  const stops = (): Promise<string[]> =>
    page.locator('#row [tabindex="0"]').evaluateAll((all) => all.map((one) => (one as HTMLElement).dataset.name ?? ''));
  expect(await stops()).toEqual(['a']);
  await page.evaluate(() =>
    document
      .getElementById('row')
      ?.insertAdjacentHTML('afterbegin', '<div role="option" aria-label="new" data-name="new">new</div>'),
  );
  await expect(page.locator('#row [data-name="new"]')).toHaveAttribute('tabindex', '-1');
  expect(await stops()).toEqual(['a']);
  await page.locator('#row [data-name="a"]').evaluate((item) => item.remove());
  await expect.poll(stops).toEqual(['new']);
});

test('tree: a name with a space or a capital can be typed, and a range whose start is gone begins where it is asked for', async ({
  page,
}, info) => {
  await open(page, info, { dir: 'ltr' });
  await page.evaluate(() => {
    const { czLists } = window as unknown as Lists;
    const leaf = (name: string): string =>
      `<li class="cz-tree-item" role="treeitem" data-name="${name}"><span class="cz-tree-row"><span class="cz-tree-label">${name}</span></span></li>`;
    document.body.insertAdjacentHTML(
      'beforeend',
      `<ul class="cz-tree" id="many" role="tree" aria-label="Notes" aria-multiselectable="true" style="inline-size: 320px">
        <li class="cz-tree-item" role="treeitem" aria-expanded="true" data-name="old"><span class="cz-tree-row"><span class="cz-tree-label">old</span></span><ul role="group">${leaf('first')}</ul></li>
        ${leaf('my notes')}${leaf('my plan')}${leaf('zebra')}
      </ul>`,
    );
    czLists.tree(document.getElementById('many') as HTMLElement);
  });
  const item = (name: string) => page.locator(`#many [data-name="${name}"]`);
  const chosen = (): Promise<string[]> =>
    page
      .locator('#many [aria-selected="true"]')
      .evaluateAll((all) => all.map((one) => (one as HTMLElement).dataset.name ?? ''));
  await item('zebra').locator('.cz-tree-row').click();
  // A capital is typed with Shift, which extends nothing here, and a space in a word chooses nothing.
  await page.keyboard.press('Shift+M');
  await expect(item('my notes')).toBeFocused();
  expect(await chosen()).toEqual(['my notes']);
  await page.keyboard.type('y p');
  await expect(item('my plan')).toBeFocused();
  expect(await chosen()).toEqual(['my plan']);
  // The item a range would start from has left the page.
  await item('first').locator('.cz-tree-row').click();
  await item('first').evaluate((one) => one.remove());
  for (const name of ['my plan', 'zebra']) {
    await item(name)
      .locator('.cz-tree-row')
      .click({ modifiers: ['Shift'] });
  }
  expect(await chosen()).toEqual(['my plan', 'zebra']);
});
