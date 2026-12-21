import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  type MenuKeyContext,
  menubarKey,
  menubarSideways,
  menuKey,
  NO_SEARCH,
  type Search,
} from '../src/components/menu-core.ts';

const LABELS = ['New file', 'Open', 'Date modified', 'Delete', 'Print'];

const context = (overrides: Partial<MenuKeyContext> = {}): MenuKeyContext => ({
  index: 0,
  labels: LABELS,
  submenu: false,
  nested: false,
  rtl: false,
  search: NO_SEARCH,
  ...overrides,
});

const press = (key: string, timeStamp = 1000) => ({ key, timeStamp });

describe('menu keys', () => {
  test('the arrows move down and up the rows, wrapping round; Home and End go to the ends', () => {
    assert.deepEqual(menuKey(press('ArrowDown'), context({ index: 4 })).step, { kind: 'move', index: 0 });
    assert.deepEqual(menuKey(press('ArrowUp'), context({ index: 0 })).step, { kind: 'move', index: 4 });
    assert.deepEqual(menuKey(press('End'), context()).step, { kind: 'move', index: 4 });
    assert.deepEqual(menuKey(press('Home'), context({ index: 3 })).step, { kind: 'move', index: 0 });
  });

  test('from the menu itself, Down goes to the first row and Up to the last', () => {
    assert.deepEqual(menuKey(press('ArrowDown'), context({ index: -1 })).step, { kind: 'move', index: 0 });
    assert.deepEqual(menuKey(press('ArrowUp'), context({ index: -1 })).step, { kind: 'move', index: 4 });
  });

  test('the arrow toward the end of text, Enter or Space open a submenu; the arrow back closes one', () => {
    for (const key of ['ArrowRight', 'Enter', ' ']) {
      assert.deepEqual(menuKey(press(key), context({ submenu: true })).step, { kind: 'open' }, key);
    }
    assert.equal(menuKey(press('ArrowRight'), context()).step, null, 'no submenu to open');
    assert.deepEqual(menuKey(press('ArrowLeft'), context({ nested: true })).step, { kind: 'back' });
    assert.equal(menuKey(press('ArrowLeft'), context()).step, null, 'the top menu leaves Left to a menu bar');
  });

  test('on a right-to-left page the sideways arrows swap; up and down do not', () => {
    const rtl = { rtl: true };
    assert.deepEqual(menuKey(press('ArrowLeft'), context({ ...rtl, submenu: true })).step, { kind: 'open' });
    assert.equal(menuKey(press('ArrowRight'), context({ ...rtl, submenu: true })).step, null);
    assert.deepEqual(menuKey(press('ArrowRight'), context({ ...rtl, nested: true })).step, { kind: 'back' });
    assert.deepEqual(menuKey(press('ArrowDown'), context({ ...rtl, index: 1 })).step, { kind: 'move', index: 2 });
  });

  test('Tab leaves the menu', () => {
    assert.deepEqual(menuKey(press('Tab'), context()).step, { kind: 'leave' });
  });

  test('typing moves to the next row that starts with the letters, and a pause starts the word again', () => {
    let search: Search = NO_SEARCH;
    const type = (key: string, at: number, index: number) => {
      const out = menuKey({ key, timeStamp: at }, context({ index, search }));
      search = out.search;
      return out.step;
    };
    assert.deepEqual(type('d', 1000, 0), { kind: 'move', index: 2 });
    assert.deepEqual(type('a', 1100, 2), { kind: 'move', index: 2 }, 'da still matches Date modified');
    assert.deepEqual(type('d', 2000, 2), { kind: 'move', index: 3 }, 'after a pause, d moves on to Delete');
    assert.deepEqual(type('e', 2100, 3), { kind: 'move', index: 3 }, 'de stays on Delete');
    assert.deepEqual(type('p', 3000, 3), { kind: 'move', index: 4 }, 'after a pause, p is a new word');
    assert.equal(type('z', 4000, 4), null, 'no row starts with z');
  });

  test('a single letter typed again moves on to the next row with it', () => {
    const out = menuKey(press('d'), context({ index: 2 }));
    assert.deepEqual(out.step, { kind: 'move', index: 3 });
  });

  test('Space typed while a search is under way joins the word and never chooses the row', () => {
    const typed: Search = { word: 'date', at: 1000 };
    const space = menuKey({ key: ' ', timeStamp: 1200 }, context({ index: 2, search: typed }));
    assert.deepEqual(space.step, { kind: 'move', index: 2 }, 'the word "date " still matches Date modified');
    const m = menuKey({ key: 'm', timeStamp: 1300 }, context({ index: 2, search: space.search }));
    assert.deepEqual(m.step, { kind: 'move', index: 2 });
    assert.equal(m.search.word, 'date m');
    // Space that matches nothing is still held, so it does not press the focused row.
    const stray = menuKey({ key: ' ', timeStamp: 1200 }, context({ index: 1, search: { word: 'o', at: 1000 } }));
    assert.deepEqual(stray.step, { kind: 'hold' });
    // Even on a row with a submenu, Space mid-search belongs to the search.
    const sub = menuKey({ key: ' ', timeStamp: 1200 }, context({ submenu: true, search: { word: 'new', at: 1000 } }));
    assert.deepEqual(sub.step, { kind: 'move', index: 0 });
  });

  test('Space with no search under way is left to the row, which a button chooses by itself', () => {
    assert.equal(menuKey(press(' '), context()).step, null);
    assert.equal(menuKey({ key: ' ', timeStamp: 5000 }, context({ search: { word: 'd', at: 1000 } })).step, null);
  });

  test('keys with Control, Command or Alt are not typing', () => {
    assert.equal(menuKey({ key: 'd', timeStamp: 1, ctrlKey: true }, context()).step, null);
    assert.equal(menuKey({ key: 'd', timeStamp: 1, metaKey: true }, context()).step, null);
    assert.equal(menuKey({ key: 'd', timeStamp: 1, altKey: true }, context()).step, null);
  });

  test('any other key ends a search', () => {
    const typed = menuKey(press('d'), context()).search;
    assert.equal(menuKey(press('ArrowDown', 1100), context({ search: typed })).search.word, '');
  });
});

describe('menu bar keys', () => {
  test('the sideways arrows move along the bar, wrapping; Home and End go to the ends', () => {
    assert.deepEqual(menubarKey('ArrowRight', 5, 6, false), { kind: 'move', index: 0 });
    assert.deepEqual(menubarKey('ArrowLeft', 0, 6, false), { kind: 'move', index: 5 });
    assert.deepEqual(menubarKey('End', 1, 6, false), { kind: 'move', index: 5 });
    assert.deepEqual(menubarKey('Home', 4, 6, false), { kind: 'move', index: 0 });
  });

  test('on a right-to-left page Left moves forward', () => {
    assert.deepEqual(menubarKey('ArrowLeft', 1, 6, true), { kind: 'move', index: 2 });
    assert.deepEqual(menubarKey('ArrowRight', 1, 6, true), { kind: 'move', index: 0 });
  });

  test('Down, Enter or Space open a menu on its first row; Up opens it on its last', () => {
    for (const key of ['ArrowDown', 'Enter', ' ']) {
      assert.deepEqual(menubarKey(key, 0, 6, false), { kind: 'open', focus: 'first' }, key);
    }
    assert.deepEqual(menubarKey('ArrowUp', 0, 6, false), { kind: 'open', focus: 'last' });
    assert.equal(menubarKey('a', 0, 6, false), null);
  });

  test('inside an open menu only the sideways arrows move to the next menu, mirrored right to left', () => {
    assert.equal(menubarSideways('ArrowRight', 2, 6, false), 3);
    assert.equal(menubarSideways('ArrowRight', 2, 6, true), 1);
    assert.equal(menubarSideways('Home', 2, 6, false), null);
    assert.equal(menubarSideways('ArrowDown', 2, 6, false), null);
  });
});
