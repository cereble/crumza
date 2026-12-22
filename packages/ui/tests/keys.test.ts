import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { isShortcut, typesText } from '../src/lib/keys.ts';

describe('typesText', () => {
  test('a letter, a digit, a mark and a space type; a named key does not', () => {
    for (const key of ['a', 'Z', '7', '=', ' ', 'д']) assert.equal(typesText({ key }), true, key);
    for (const key of ['Enter', 'ArrowDown', 'F2', 'Dead', '']) assert.equal(typesText({ key }), false, key);
  });

  test('Control, Command and Alt with a letter are shortcuts', () => {
    assert.equal(typesText({ key: 'c', ctrlKey: true }), false);
    assert.equal(typesText({ key: 'c', metaKey: true }), false);
    assert.equal(typesText({ key: 'f', altKey: true }), false);
    assert.equal(typesText({ key: ' ', altKey: true }), false);
    assert.equal(typesText({ key: 'k', altKey: true, ctrlKey: true }), false);
  });

  test('characters that need Option on a Mac or AltGr elsewhere type', () => {
    assert.equal(typesText({ key: '@', altKey: true }), true, 'Option on a German Mac');
    assert.equal(typesText({ key: 'ą', altKey: true }), true, 'Option on a Polish Mac');
    assert.equal(typesText({ key: '€', altKey: true, ctrlKey: true }), true, 'AltGr on Windows');
    assert.equal(typesText({ key: '@', altKey: true, metaKey: true }), false, 'Command makes it a shortcut');
  });
});

describe('isShortcut', () => {
  test('Control or Command with the key, in either case, and nothing else held', () => {
    assert.equal(isShortcut({ key: 'k', ctrlKey: true }, 'k'), true);
    assert.equal(isShortcut({ key: 'K', metaKey: true }, 'k'), true, 'with Caps Lock on');
    assert.equal(isShortcut({ key: 'k' }, 'k'), false);
    assert.equal(isShortcut({ key: 'K', ctrlKey: true, shiftKey: true }, 'k'), false, 'another shortcut');
    assert.equal(isShortcut({ key: 'k', ctrlKey: true, altKey: true }, 'k'), false);
  });

  test('a layout with Latin letters goes by the letter, never by where the key is', () => {
    // On AZERTY the key marked A stands where Q is on QWERTY.
    assert.equal(isShortcut({ key: 'a', code: 'KeyQ', ctrlKey: true }, 'q'), false);
    assert.equal(isShortcut({ key: 'q', code: 'KeyA', ctrlKey: true }, 'q'), true);
  });

  test('a layout with other letters goes by where the key is', () => {
    assert.equal(isShortcut({ key: 'л', code: 'KeyK', ctrlKey: true }, 'k'), true, 'Russian');
    assert.equal(isShortcut({ key: 'κ', code: 'KeyK', metaKey: true }, 'k'), true, 'Greek');
    assert.equal(isShortcut({ key: 'д', code: 'KeyL', ctrlKey: true }, 'k'), false);
  });

  test('a mark that needs Shift to be typed still answers', () => {
    assert.equal(isShortcut({ key: '/', code: 'Digit7', ctrlKey: true, shiftKey: true }, '/'), true);
  });
});
