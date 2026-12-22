import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { uniqueId } from '../src/lib/motion/env.ts';
import { LayerStack } from '../src/lib/overlays.ts';
import { roveIndex } from '../src/lib/roving.ts';

describe('uniqueId', () => {
  test('two copies of the kit never hand out the same id', async () => {
    // A second copy of the module, as a second bundle on the page would load it.
    const copy = new URL('../src/lib/motion/env.ts?second-copy', import.meta.url).href;
    const other = (await import(copy)) as { uniqueId: typeof uniqueId };
    const mine = new Set(Array.from({ length: 50 }, () => uniqueId('cz-tip')));
    const theirs = Array.from({ length: 50 }, () => other.uniqueId('cz-tip'));
    assert.equal(mine.size, 50);
    assert.deepEqual(
      theirs.filter((id) => mine.has(id)),
      [],
    );
    assert.match([...mine][0] ?? '', /^cz-tip-[a-z0-9]{6}-\d+$/);
  });

  test('never hands out an id the document already has', () => {
    const [, tag, count] = /^cz-x-(\w+)-(\d+)$/.exec(uniqueId('cz-x')) ?? [];
    const at = (step: number): string => `cz-x-${tag}-${Number(count) + step}`;
    // The next two ids this copy would give are taken by markup from the server.
    const taken = new Set([at(1), at(2)]);
    const global = globalThis as { document?: unknown };
    global.document = { getElementById: (id: string) => (taken.has(id) ? {} : null) };
    try {
      assert.equal(uniqueId('cz-x'), at(3));
    } finally {
      delete global.document;
    }
  });
});

describe('the overlay stack', () => {
  const open = new Set<string>();
  const stack = (): LayerStack<string> => {
    open.clear();
    return new LayerStack<string>((item) => open.has(item));
  };
  const opens = (layers: LayerStack<string>, item: string, kind: 'modal' | 'popover' | 'claim'): void => {
    open.add(item);
    layers.open(item, kind, () => open.delete(item));
  };

  test('keeps modals in the order they opened, not page order, and drops closed ones', () => {
    const layers = stack();
    opens(layers, 'settings', 'modal');
    opens(layers, 'confirm', 'modal');
    // A second report of an open modal keeps its place.
    layers.open('settings', 'modal');
    assert.deepEqual(layers.modals(), ['settings', 'confirm']);
    open.delete('confirm');
    assert.deepEqual(layers.modals(), ['settings']);
  });

  test('gives Escape to the top claim, and to nobody when a dialog or popover is on top', () => {
    const layers = stack();
    opens(layers, 'dialog', 'modal');
    assert.equal(layers.escape(), undefined);
    opens(layers, 'tip', 'claim');
    assert.equal(layers.escape()?.item, 'tip');
    opens(layers, 'menu', 'popover');
    assert.equal(layers.escape(), undefined);
    open.delete('menu');
    assert.equal(layers.escape()?.item, 'tip');
    layers.escape()?.close?.();
    assert.equal(layers.escape(), undefined);
  });

  test('names a popover over a modal, which the page closes alone on Escape', () => {
    const layers = stack();
    opens(layers, 'menu', 'popover');
    assert.equal(layers.popoverOverModal(), undefined, 'no modal under it');
    open.delete('menu');
    opens(layers, 'dialog', 'modal');
    assert.equal(layers.popoverOverModal(), undefined, 'a modal on top');
    opens(layers, 'menu', 'popover');
    assert.equal(layers.popoverOverModal(), 'menu');
    opens(layers, 'tip', 'claim');
    assert.equal(layers.popoverOverModal(), undefined, 'a claim on top answers instead');
  });

  test('two claims on one element are released one at a time', () => {
    const layers = stack();
    open.add('card');
    const first = layers.open('card', 'claim');
    layers.open('card', 'claim');
    first();
    assert.equal(layers.escape()?.item, 'card', 'the second claim still holds');
    first();
    assert.equal(layers.escape()?.item, 'card', 'a release twice takes nothing more');
  });

  test('a claim made again comes to the top, over a dialog opened since', () => {
    const layers = stack();
    opens(layers, 'card', 'claim');
    opens(layers, 'dialog', 'modal');
    assert.equal(layers.escape(), undefined);
    opens(layers, 'card', 'claim');
    assert.equal(layers.escape()?.item, 'card');
  });
});

describe('roving', () => {
  test('a row wraps, and mirrors on a right-to-left page', () => {
    assert.equal(roveIndex('ArrowRight', 0, 4), 1);
    assert.equal(roveIndex('ArrowRight', 3, 4), 0);
    assert.equal(roveIndex('ArrowLeft', 0, 4), 3);
    assert.equal(roveIndex('ArrowRight', 1, 4, { rtl: true }), 0);
    assert.equal(roveIndex('ArrowLeft', 1, 4, { rtl: true }), 2);
    assert.equal(roveIndex('ArrowDown', 1, 4), null);
    assert.equal(roveIndex('End', 1, 4), 3);
    assert.equal(roveIndex('Home', 2, 4), 0);
    assert.equal(roveIndex('ArrowRight', 3, 4, { wrap: false }), 3);
  });

  test('a column takes up and down only; both takes all four', () => {
    assert.equal(roveIndex('ArrowDown', 1, 4, { orientation: 'vertical' }), 2);
    assert.equal(roveIndex('ArrowUp', 0, 4, { orientation: 'vertical' }), 3);
    assert.equal(roveIndex('ArrowRight', 1, 4, { orientation: 'vertical' }), null);
    assert.equal(roveIndex('ArrowRight', 1, 4, { orientation: 'both' }), 2);
    assert.equal(roveIndex('ArrowUp', 1, 4, { orientation: 'both', rtl: true }), 0);
  });

  test("with Alt, Control or Command the arrows are the browser's or the page's, such as Alt+Left for Back", () => {
    assert.equal(roveIndex({ key: 'ArrowLeft', altKey: true }, 1, 4), null);
    assert.equal(roveIndex({ key: 'ArrowLeft', metaKey: true }, 1, 4), null);
    assert.equal(roveIndex({ key: 'ArrowDown', ctrlKey: true }, 1, 4, { orientation: 'vertical' }), null);
    assert.equal(roveIndex({ key: 'Home', altKey: true }, 1, 4), null, 'the browser opens its home page');
  });

  test('from no item, forward goes to the first and back to the last', () => {
    assert.equal(roveIndex('ArrowRight', -1, 4), 0);
    assert.equal(roveIndex('ArrowLeft', -1, 4), 3);
    assert.equal(roveIndex('ArrowRight', -1, 0), null);
  });

  test('a grid moves along its row and down its column, and Home and End keep to the row', () => {
    // Three columns, seven cells: the last row holds one.
    const grid = { orientation: 'grid', columns: 3 } as const;
    assert.equal(roveIndex('ArrowRight', 1, 7, grid), 2);
    assert.equal(roveIndex('ArrowRight', 2, 7, grid), 2);
    assert.equal(roveIndex('ArrowLeft', 2, 7, { ...grid, rtl: true }), 2);
    assert.equal(roveIndex('ArrowDown', 1, 7, grid), 4);
    assert.equal(roveIndex('ArrowDown', 4, 7, grid), 4);
    assert.equal(roveIndex('ArrowDown', 3, 7, grid), 6);
    assert.equal(roveIndex('ArrowUp', 1, 7, grid), 1);
    assert.equal(roveIndex('Home', 4, 7, grid), 3);
    assert.equal(roveIndex('End', 3, 7, grid), 5);
    assert.equal(roveIndex('End', 6, 7, grid), 6);
    assert.equal(roveIndex({ key: 'End', ctrlKey: true }, 0, 7, grid), 6);
    assert.equal(roveIndex({ key: 'Home', metaKey: true }, 5, 7, grid), 0);
    // With wrap, a grid comes round the same row or column.
    assert.equal(roveIndex('ArrowRight', 2, 7, { ...grid, wrap: true }), 0);
    assert.equal(roveIndex('ArrowUp', 1, 7, { ...grid, wrap: true }), 4);
    assert.equal(roveIndex('ArrowDown', 4, 7, { ...grid, wrap: true }), 1);
  });
});
