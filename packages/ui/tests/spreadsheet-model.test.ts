import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  CYCLE,
  ERROR,
  editText,
  formatValue,
  impliedFormat,
  readPaste,
  readRaw,
  Sheet,
  toRaw,
} from '../src/components/spreadsheet-model.ts';

// The spreadsheet's model: what a cell holds, what it works out to and how it shows, apart from the page, so the
// numbers can be pinned without a browser.

const names = (cells: readonly { r: number; c: number }[]): string[] =>
  cells.map(({ r, c }) => `${String.fromCharCode(65 + c)}${r + 1}`);

describe('values', () => {
  test('formulas work out over ranges and cell names, and a broken one says so', () => {
    const sheet = new Sheet([
      ['2', '3', '=SUM(A1:B1)'],
      ['4', 'words', '=AVERAGE(A1:A2)*2'],
      ['=MAX(A1:B2)-MIN(A1:B2)', '=COUNT(A1:B2)', '=A1+'],
    ]);
    assert.equal(sheet.value({ r: 0, c: 2 }), 5);
    assert.equal(sheet.value({ r: 1, c: 2 }), 6);
    assert.equal(sheet.value({ r: 2, c: 0 }), 2, 'words count for nothing in a range');
    assert.equal(sheet.value({ r: 2, c: 1 }), 3);
    assert.equal(sheet.value({ r: 2, c: 2 }), ERROR);
  });

  test('an edit works out again only what depends on it', () => {
    const sheet = new Sheet([
      ['1', '=A1*2', '=B1+1'],
      ['5', '=A2*2', '7'],
    ]);
    assert.equal(sheet.value({ r: 0, c: 2 }), 3);
    assert.deepEqual(names(sheet.set({ r: 0, c: 0 }, '10')), ['A1', 'B1', 'C1']);
    assert.equal(sheet.value({ r: 0, c: 2 }), 21);
    // A cell nothing reads changes alone, and a write that leaves a value as it was changes nothing.
    assert.deepEqual(names(sheet.set({ r: 1, c: 2 }, '8')), ['C2']);
    assert.deepEqual(names(sheet.set({ r: 1, c: 0 }, '5')), []);
    // A formula that starts reading another cell follows it from then on.
    sheet.set({ r: 1, c: 2 }, '=A1+A2');
    assert.deepEqual(names(sheet.set({ r: 1, c: 0 }, '6')), ['A2', 'B2', 'C2']);
    assert.equal(sheet.value({ r: 1, c: 2 }), 16);
  });

  test('cells that refer to each other show #CYCLE, and so does what reads them, until the loop is broken', () => {
    const sheet = new Sheet([['=B1', '=A1', '=A1+1', '=D1']]);
    assert.equal(sheet.value({ r: 0, c: 0 }), CYCLE);
    assert.equal(sheet.value({ r: 0, c: 1 }), CYCLE);
    assert.equal(sheet.value({ r: 0, c: 2 }), CYCLE);
    assert.equal(sheet.value({ r: 0, c: 3 }), CYCLE, 'a cell that names itself');
    sheet.set({ r: 0, c: 1 }, '4');
    assert.equal(sheet.value({ r: 0, c: 0 }), 4);
    assert.equal(sheet.value({ r: 0, c: 2 }), 5);
  });

  test('a running total 2,000 rows long works out again in a few milliseconds an edit', () => {
    const rows = Array.from({ length: 2000 }, (_, r) => [String(r + 1), r === 0 ? '=A1' : `=B${r}+A${r + 1}`]);
    const sheet = new Sheet(rows);
    assert.equal(sheet.value({ r: 1999, c: 1 }), (2000 * 2001) / 2);
    const runs = 20;
    const start = performance.now();
    for (let i = 0; i < runs; i++) sheet.set({ r: 0, c: 0 }, String(i + 2));
    const each = (performance.now() - start) / runs;
    assert.equal(sheet.value({ r: 1999, c: 1 }), (2000 * 2001) / 2 + runs);
    assert.ok(each < 25, `an edit at the top took ${each.toFixed(1)} ms`);
    // An edit at the foot reaches only the total beside it.
    assert.deepEqual(names(sheet.set({ r: 1999, c: 0 }, '1')), ['A2000', 'B2000']);
  });
});

describe('input', () => {
  test('a percent is a hundredth, and shows as a percent', () => {
    assert.equal(readRaw('50%'), 0.5);
    assert.equal(readRaw('12.5 %'), 0.125);
    assert.equal(impliedFormat('50%'), 'percent');
    assert.equal(impliedFormat('0.5'), undefined);
    assert.equal(formatValue(readRaw('50%'), { format: 'percent', locale: 'en' }), '50%');
  });

  test('what is stored keeps numbers, words and dates apart', () => {
    assert.equal(readRaw('$4,200'), 4200);
    assert.equal(readRaw('−5'), -5);
    assert.equal(readRaw('2026-11-02'), '2026-11-02');
    assert.equal(readRaw('INV-1042'), 'INV-1042');
    assert.equal(readRaw(''), '');
  });

  test('typed and pasted words are read in the page’s language, and edited in it again', () => {
    assert.equal(toRaw('1.234,5', 'de'), '1234.5');
    assert.equal(toRaw('1,234.5', 'en'), '1234.5');
    assert.equal(toRaw('50 %', 'fr'), '50%');
    assert.equal(toRaw('=SUM(A1:A3)', 'de'), '=SUM(A1:A3)');
    assert.equal(toRaw('Northwind Studio', 'de'), 'Northwind Studio');
    assert.equal(toRaw('2026-11-02', 'en'), '2026-11-02');
    assert.equal(editText('1234.5', 'de'), '1234,5');
    assert.equal(editText('Total', 'de'), 'Total');
    // What a cell shows, copied and pasted back, is the same number.
    const shown = formatValue(1234.5, { format: 'money', currency: 'EUR', locale: 'de' });
    assert.equal(readRaw(toRaw(shown, 'de')), 1234.5);
  });

  test('a pasted block keeps its rows and cells, and the newline a spreadsheet ends it with adds no row', () => {
    assert.deepEqual(readPaste('1\t2\r\n3\t4\r\n'), [
      ['1', '2'],
      ['3', '4'],
    ]);
    assert.deepEqual(readPaste('only'), [['only']]);
    assert.deepEqual(readPaste('a\n\n'), [['a'], ['']]);
  });
});

describe('formatting', () => {
  test('numbers show in the page’s language through Intl', () => {
    assert.equal(formatValue(1234.5, { locale: 'en' }), '1,234.5');
    assert.equal(formatValue(1234.5, { locale: 'de' }), '1.234,5');
    assert.equal(formatValue(4200, { format: 'money', locale: 'en' }), '$4,200.00');
    assert.equal(
      formatValue(4200, { format: 'money', currency: 'EUR', locale: 'de' }).replace(/\s/g, ' '),
      '4.200,00 €',
    );
    assert.equal(formatValue(0.4567, { format: 'percent', locale: 'en' }), '45.7%');
    assert.equal(formatValue('Paid', { format: 'money', locale: 'en' }), 'Paid');
    assert.equal(formatValue(CYCLE, { locale: 'en' }), CYCLE);
  });
});
