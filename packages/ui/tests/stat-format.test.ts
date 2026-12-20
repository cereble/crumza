import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { formatStat, placesOf } from '../src/components/stat-format.ts';

// A stat writes its number the same way in plain HTML and React, on the server and in the browser: with the page's
// own group and decimal marks once the page's language is known, and plainly, the same everywhere, before then.
describe('stat formatting', () => {
  test("writes the number in the page's language, with its prefix and suffix", () => {
    assert.equal(formatStat(48210, { prefix: '$', locale: 'en' }), '$48,210');
    assert.equal(formatStat(48210, { prefix: '$', locale: 'de' }), '$48.210');
    assert.equal(formatStat(2.4, { places: 1, suffix: '%', locale: 'en' }), '2.4%');
    assert.equal(formatStat(2.4, { places: 1, suffix: '%', locale: 'de' }), '2,4%');
  });

  test('counts in whole steps of its places, so the digits never jump in width', () => {
    assert.equal(formatStat(1283.6, { locale: 'en' }), '1,284');
    assert.equal(formatStat(0, { places: 2, locale: 'en' }), '0.00');
  });

  test('with no language yet, writes the number plainly, the same on the server and in every browser', () => {
    assert.equal(formatStat(48210, { prefix: '$', locale: null }), '$48210');
    assert.equal(formatStat(2.4, { places: 1, suffix: '%', locale: null }), '2.4%');
  });

  test('never writes -0 or NaN: a value that rounds to zero is zero, and one that is not a number writes nothing', () => {
    for (const locale of ['en', null] as const) {
      assert.equal(formatStat(-0.3, { locale }), '0');
      assert.equal(formatStat(-0, { locale }), '0');
      assert.equal(formatStat(-0.04, { places: 1, locale }), '0.0');
      assert.equal(formatStat(-0.05, { places: 1, locale }), '-0.1');
      assert.equal(formatStat(-0.6, { prefix: '$', locale }), '$-1');
      for (const value of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
        assert.equal(formatStat(value, { prefix: '$', suffix: '%', locale }), '');
      }
    }
  });

  test('a language Intl does not know falls back instead of throwing', () => {
    assert.doesNotThrow(() => formatStat(5, { locale: 'not a language' }));
    assert.match(formatStat(5, { locale: 'not a language' }), /^5$/);
  });

  test('decimal places run from 0 to 20; anything else reads as whole numbers', () => {
    assert.equal(placesOf(1), 1);
    assert.equal(placesOf(1.7), 1);
    assert.equal(placesOf(25), 20);
    assert.equal(placesOf(-2), 0);
    assert.equal(placesOf(Number.NaN), 0);
  });
});
