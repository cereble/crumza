import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { formatNumber, sum } from '../src/components/scrub.ts';

describe('a typed sum', () => {
  test('works out numbers, the four operations and brackets', () => {
    for (const [text, value] of [
      ['240/2', 120],
      ['(12 + 4) * 3', 48],
      ['-8', -8],
      ['5--3', 8],
      ['2 × 3 ÷ 4', 1.5],
      ['1.5e3 + 1', 1501],
    ] as const) {
      assert.equal(sum(text), value, text);
    }
  });

  test('a number half typed, with its point first or last, is still that number', () => {
    assert.equal(sum('5.'), 5);
    assert.equal(sum('.5'), 0.5);
    assert.equal(sum('5. * 2'), 10);
  });

  test('refuses what it cannot read', () => {
    for (const text of ['', '.', '12px', '4 +', '(3', '1..2', '1/0', 'alert(1)']) assert.equal(sum(text), null, text);
  });

  test('a comma is a decimal mark, except between thousands where the language writes them so', () => {
    assert.equal(sum('1,5'), 1.5);
    assert.equal(sum('1,5', 'en'), 1.5);
    assert.equal(sum('1,000', 'en'), 1000);
    assert.equal(sum('12,345.5 + 1', 'en'), 12346.5);
    assert.equal(sum('1,00,000', 'en-IN'), 100_000);
    assert.equal(sum('0,125', 'en'), 0.125, 'no number is grouped after a zero');
    assert.equal(sum('1,000', 'de'), 1, 'German writes one with three decimals this way');
  });
});

test('a value is written with as many decimals as its step, and no trailing zeros', () => {
  assert.equal(formatNumber(2.5, 0.25), '2.5');
  assert.equal(formatNumber(1.239, 0.01), '1.24');
  assert.equal(formatNumber(3, 1), '3');
});
