import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { nextDirection, type SortCell, sortRows } from '../src/components/table-sort.ts';

// The table sorts the same way in plain HTML and in React because both hand their cells to one pure module: numbers
// read as the page writes them, words in the page's own order, and empty cells after the rest in either direction.
const cells = (...texts: string[]): SortCell[] => texts.map((text) => ({ text }));
const texts = (rows: readonly SortCell[]): string[] => rows.map((row) => row.text);
const sort = (rows: readonly SortCell[], options: Parameters<typeof sortRows>[2]): string[] =>
  texts(sortRows(rows, (row) => row, options));

describe('table sorting', () => {
  test('reads numbers with their group and decimal marks, currency and a true minus sign', () => {
    const rows = cells('$1,240.00', '$860.50', '−5', '$3,100.00', '$95.00');
    assert.deepEqual(sort(rows, { numeric: true, direction: 'ascending', locale: 'en' }), [
      '−5',
      '$95.00',
      '$860.50',
      '$1,240.00',
      '$3,100.00',
    ]);
  });

  test('a minus before the digits, after a currency sign or as a true minus, and brackets, make a number negative', () => {
    const rows = cells('-$1,200.00', '$5.00', '-$3.00', '$0.00', '$-5', '−3', '($40.00)', '( 7 )');
    assert.deepEqual(sort(rows, { numeric: true, direction: 'ascending', locale: 'en-US' }), [
      '-$1,200.00',
      '($40.00)',
      '( 7 )',
      '$-5',
      '-$3.00',
      '−3',
      '$0.00',
      '$5.00',
    ]);
  });

  test('reads numbers the way the page writes them: 1.234,56 is more than 99,5 on a German page', () => {
    const rows = cells('1.234,56', '99,5', '-3,25');
    assert.deepEqual(sort(rows, { numeric: true, direction: 'ascending', locale: 'de' }), [
      '-3,25',
      '99,5',
      '1.234,56',
    ]);
  });

  test('puts blank cells last in both directions, and never reads them as zero', () => {
    const rows = cells('12', '', '-4', '  ', 'n/a', '0');
    assert.deepEqual(sort(rows, { numeric: true, direction: 'ascending', locale: 'en' }), [
      '-4',
      '0',
      '12',
      '',
      '  ',
      'n/a',
    ]);
    assert.deepEqual(sort(rows, { numeric: true, direction: 'descending', locale: 'en' }), [
      '12',
      '0',
      '-4',
      '',
      '  ',
      'n/a',
    ]);
    assert.deepEqual(sort(cells('Mira', '', 'Asha'), { direction: 'descending', locale: 'en' }), ['Mira', 'Asha', '']);
  });

  test("compares words in the page's language, with numbers inside them in order", () => {
    assert.deepEqual(sort(cells('Item 10', 'Item 9', 'item 1'), { direction: 'ascending', locale: 'en' }), [
      'item 1',
      'Item 9',
      'Item 10',
    ]);
    // Swedish puts å, ä and ö after z; English files them with a.
    assert.deepEqual(sort(cells('Öberg', 'Zetterlund', 'Andersson'), { direction: 'ascending', locale: 'sv' }), [
      'Andersson',
      'Zetterlund',
      'Öberg',
    ]);
    assert.deepEqual(sort(cells('Öberg', 'Zetterlund', 'Andersson'), { direction: 'ascending', locale: 'en' }), [
      'Andersson',
      'Öberg',
      'Zetterlund',
    ]);
  });

  test('a data-value is a key written for machines: a plain number whatever the page language', () => {
    const rows: SortCell[] = [
      { text: '1.240,00 €', value: '1240' },
      { text: '860,50 €', value: '860.5' },
      { text: 'Gratis', value: '0' },
    ];
    assert.deepEqual(sort(rows, { numeric: true, direction: 'ascending', locale: 'de' }), [
      'Gratis',
      '860,50 €',
      '1.240,00 €',
    ]);
    const dates: SortCell[] = [
      { text: 'March 1', value: '2026-03-01' },
      { text: 'January 12', value: '2026-01-12' },
    ];
    assert.deepEqual(sort(dates, { direction: 'ascending' }), ['January 12', 'March 1']);
  });

  test('keeps rows that compare equal in the order they had', () => {
    const rows: SortCell[] = [
      { text: 'b', value: '1' },
      { text: 'a', value: '1' },
      { text: 'c', value: '0' },
    ];
    assert.deepEqual(sort(rows, { numeric: true, direction: 'descending' }), ['b', 'a', 'c']);
  });

  test('a sort button turns ascending into descending, and anything else into ascending', () => {
    assert.equal(nextDirection(null), 'ascending');
    assert.equal(nextDirection('none'), 'ascending');
    assert.equal(nextDirection('ascending'), 'descending');
    assert.equal(nextDirection('descending'), 'ascending');
  });
});
