import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { overflowStart, toolbarKey } from '../src/components/toolbar-core.ts';

describe('toolbar keys', () => {
  test('Right and Left move along the controls, wrapping round; Home and End go to the ends', () => {
    assert.equal(toolbarKey('ArrowRight', { index: 2, count: 3 }), 0);
    assert.equal(toolbarKey('ArrowLeft', { index: 0, count: 3 }), 2);
    assert.equal(toolbarKey('Home', { index: 2, count: 3 }), 0);
    assert.equal(toolbarKey('End', { index: 0, count: 3 }), 2);
  });

  test('on a right-to-left page the sideways arrows swap', () => {
    assert.equal(toolbarKey('ArrowLeft', { index: 0, count: 3, rtl: true }), 1);
    assert.equal(toolbarKey('ArrowRight', { index: 0, count: 3, rtl: true }), 2);
  });

  test('up and down are left alone, as is any key in a text field', () => {
    assert.equal(toolbarKey('ArrowDown', { index: 0, count: 3 }), null);
    assert.equal(toolbarKey('ArrowRight', { index: 1, count: 3, typing: true }), null);
    assert.equal(toolbarKey('Home', { index: 1, count: 3, typing: true }), null);
  });

  test('an arrow with Alt or Command is left to the browser', () => {
    assert.equal(toolbarKey({ key: 'ArrowLeft', altKey: true }, { index: 1, count: 3 }), null);
    assert.equal(toolbarKey({ key: 'ArrowRight', metaKey: true }, { index: 1, count: 3 }), null);
  });

  test('a control that is not one of the stops does not rove', () => {
    assert.equal(toolbarKey('ArrowRight', { index: -1, count: 3 }), null);
  });
});

describe('toolbar overflow', () => {
  test('everything that ends past the room moves, from the first item that does on', () => {
    assert.equal(overflowStart([30, 60, 90, 120], 100, [false, false, false, false]), 3);
    assert.equal(overflowStart([30, 60, 90, 80], 70, [false, false, false, false]), 2);
  });

  test('a separator never ends the row', () => {
    assert.equal(overflowStart([30, 60, 64, 94], 80, [false, false, true, false]), 2);
  });

  test('nothing moves when everything fits the room', () => {
    assert.equal(overflowStart([30, 60], 100, [false, false]), 2);
  });
});
