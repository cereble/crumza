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
  selectDetail,
  toRaw,
  writeCopy,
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

  test('a running total 2,000 rows long works out again in one pass an edit', () => {
    const rows = Array.from({ length: 2000 }, (_, r) => [String(r + 1), r === 0 ? '=A1' : `=B${r}+A${r + 1}`]);
    const sheet = new Sheet(rows);
    assert.equal(sheet.value({ r: 1999, c: 1 }), (2000 * 2001) / 2);
    const runs = 20;
    const start = performance.now();
    for (let i = 0; i < runs; i++) sheet.set({ r: 0, c: 0 }, String(i + 2));
    const each = (performance.now() - start) / runs;
    assert.equal(sheet.value({ r: 1999, c: 1 }), (2000 * 2001) / 2 + runs);
    // One pass takes a few milliseconds. A pass for every row takes seconds, however fast the machine.
    assert.ok(each < 500, `an edit at the top took ${each.toFixed(1)} ms`);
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

  test('a quoted cell keeps its line breaks, tabs and quotes, as spreadsheets copy them', () => {
    assert.deepEqual(readPaste('"a\nb"\tc\n'), [['a\nb', 'c']]);
    assert.deepEqual(readPaste('"a\tb"\tc\r\nd\t"say ""hi"""\r\n'), [
      ['a\tb', 'c'],
      ['d', 'say "hi"'],
    ]);
    assert.deepEqual(readPaste('""\tx'), [['', 'x']]);
    // A quote that never closes, or one that is only part of the words, is a quote mark like any other.
    assert.deepEqual(readPaste('"a\tb\nc'), [['"a', 'b'], ['c']]);
    assert.deepEqual(readPaste('"hi" there\t5" screen'), [['"hi" there', '5" screen']]);
  });

  test('a copied block pastes back the same, whatever its cells hold', () => {
    assert.equal(
      writeCopy([
        ['1', 'two words'],
        ['', '3'],
      ]),
      '1\ttwo words\n\t3',
    );
    const blocks = [
      [['only']],
      [
        ['a\nb', 'c\td'],
        ['say "hi"', '"quoted"'],
      ],
      [['a'], ['']],
      [
        ['', ''],
        ['', ''],
      ],
    ];
    for (const block of blocks) assert.deepEqual(readPaste(writeCopy(block)), block);
  });
});

// Every form a stored number may take, and the languages whose marks and digits differ most.
const RAWS = [
  '+5.5',
  '1.5e3',
  '1,234.5',
  '$1,200',
  '50%',
  '-0.5%',
  '-42.25',
  '\u22123',
  '.5',
  '0.0000001',
  '1e-7',
  '123456789012345678901234567890',
  '1234.5',
];
const LOCALES = ['en', 'de', 'fr', 'ar-EG', 'hi-IN'];

describe('editing in the page’s language', () => {
  test('a stored number opens with the page’s decimal mark and no grouping, and reads back as itself', () => {
    for (const locale of LOCALES) {
      const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
      const group = parts.find((part) => part.type === 'group')?.value ?? ',';
      const decimal = parts.find((part) => part.type === 'decimal')?.value ?? '.';
      for (const raw of RAWS) {
        const shown = editText(raw, locale);
        const back = toRaw(shown, locale);
        const where = `${raw} in ${locale}: edited as ${shown}, read back as ${back}`;
        assert.equal(readRaw(back), readRaw(raw), where);
        assert.equal(impliedFormat(back), impliedFormat(raw), where);
        assert.ok(!shown.includes(group) && !shown.includes('$'), where);
        if (/\.\d/.test(raw)) assert.ok(shown.includes(decimal), where);
      }
    }
    // A number stored as code writes one comes back exactly as it was stored.
    for (const locale of LOCALES) {
      for (const raw of ['1234.5', '-42.25', '50%', '1.5e3', '.5', '0.0000001', '123456789012345678901234567890']) {
        assert.equal(toRaw(editText(raw, locale), locale), raw, `${raw} in ${locale}`);
      }
    }
    assert.equal(editText('+5.5', 'de'), '5,5');
    assert.equal(editText('$1,200', 'de'), '1200');
    assert.equal(editText('-0.5%', 'fr'), '-0,5%');
  });

  test('what a cell shows reads back as its number, in any script’s digits and marks', () => {
    for (const locale of [...LOCALES, 'fa', 'hi-IN-u-nu-deva', 'de-CH']) {
      for (const value of [1234.5, -1234.5, 0.25, 1234567, -0.004, 42]) {
        const shown = formatValue(value, { locale });
        assert.equal(readRaw(toRaw(shown, locale)), value, `${value} shown as ${shown} in ${locale}`);
      }
      const percent = formatValue(0.5, { format: 'percent', locale });
      assert.equal(toRaw(percent, locale), '50%', `${percent} in ${locale}`);
    }
    assert.equal(toRaw('١٬٢٣٤٫٥', 'ar-EG'), '1234.5');
    assert.equal(toRaw('१२३', 'hi-IN'), '123');
    // Words keep their own digits.
    assert.equal(toRaw('الفصل ٣', 'ar-EG'), 'الفصل ٣');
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

describe('what a selection carries', () => {
  const sheet = new Sheet([
    ['Name', 'Hours', 'Rate'],
    ['Mira', '12', '90'],
    ['Ola', '8.5', '=B3*2'],
    ['Total', '=SUM(B2:B3)', ''],
  ]);

  test('values are the cells row by row, each what it works out to: a number, or its words', () => {
    const detail = selectDetail(sheet, { r: 0, c: 0 }, { r: 3, c: 1 });
    assert.equal(detail.ref, 'B4');
    assert.equal(detail.range, 'A1:B4');
    assert.deepEqual(detail.values, [
      ['Name', 'Hours'],
      ['Mira', 12],
      ['Ola', 8.5],
      ['Total', 20.5],
    ]);
    // Dragged up and back, the rows still read top to bottom and left to right.
    assert.deepEqual(selectDetail(sheet, { r: 2, c: 2 }, { r: 1, c: 1 }).values, [
      [12, 90],
      [8.5, 17],
    ]);
    assert.deepEqual(selectDetail(sheet, { r: 1, c: 2 }, { r: 1, c: 2 }).values, [[90]]);
  });

  test('the rows are worked out once, when first read, and never when nobody reads them', () => {
    let reads = 0;
    const counted = new Proxy(sheet, {
      get(target, key) {
        if (key === 'value') reads++;
        const found = Reflect.get(target, key, target);
        return typeof found === 'function' ? found.bind(target) : found;
      },
    });
    const detail = selectDetail(counted, { r: 0, c: 0 }, { r: 3, c: 2 });
    assert.equal(reads, 0);
    assert.equal(detail.values.length, 4);
    const after = reads;
    assert.equal(detail.values, detail.values);
    assert.equal(reads, after);
  });
});
