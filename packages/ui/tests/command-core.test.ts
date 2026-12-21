import assert from 'node:assert/strict';
import { test } from 'node:test';
import { holdsWords, searchWords } from '../src/components/command-core.ts';

test('a search finds an item by any of its words, in any order and case', () => {
  const invoices = 'Invoices billing payments';
  assert.equal(holdsWords(invoices, searchWords('PAY inv')), true);
  assert.equal(holdsWords(invoices, searchWords('  billing  ')), true);
  assert.equal(holdsWords(invoices, searchWords('invoices members')), false);
});

test('an empty search holds every item', () => {
  assert.deepEqual(searchWords('   '), []);
  assert.equal(holdsWords('Members', searchWords('')), true);
});
