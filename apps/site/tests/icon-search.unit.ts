import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inSet, matchesIcon, nameRank, queryWords, searchTerms, tally } from '../src/icon-search.ts';

// The search the icon gallery, its first paint and the icon docs share: one vocabulary and one way to count.
// Keywords come as the field carries them: already split into words.
const ICONS = [
  { keywords: 'lock 2 padlock secure', group: 'security' },
  { keywords: 'clock time hour', group: 'time' },
  { keywords: 'blocks build lego', group: 'shapes' },
  { keywords: 'lock open unlock', group: 'security' },
];

test('a query reads as its words, without the item prefix an add command names', () => {
  assert.deepEqual(queryWords('  Icon-Lock-Open '), ['lock', 'open']);
  assert.deepEqual(queryWords('lock icon-2'), ['lock', 'icon', '2']);
  assert.deepEqual(queryWords(''), []);
  assert.deepEqual(searchTerms('Zoom in, 2×'), ['zoom', 'in', '2']);
});

test('a word finds an icon only at the start of one of its words', () => {
  assert.equal(matchesIcon('clock time', ['lock']), false);
  assert.equal(matchesIcon('lock open unlock', ['open']), true);
  assert.equal(matchesIcon('lock open unlock', ['unl', 'lo']), true);
  assert.equal(matchesIcon('anything', []), true);
});

test('the set keeps what the words find in the chosen category', () => {
  const lock = ['lock'];
  assert.deepEqual(
    ICONS.map((icon) => inSet(icon, lock, 'all')),
    [true, false, false, true],
  );
  assert.deepEqual(
    ICONS.map((icon) => inSet(icon, lock, 'time')),
    [false, false, false, false],
  );
  assert.deepEqual(
    ICONS.map((icon) => inSet(icon, [], 'shapes')),
    [false, false, true, false],
  );
});

test('the counts follow the words in every category, whichever is chosen', () => {
  assert.deepEqual(Object.fromEntries(tally(ICONS, ['lock'])), { all: 2, security: 2 });
  assert.deepEqual(Object.fromEntries(tally(ICONS, [])), { all: 4, security: 2, time: 1, shapes: 1 });
  assert.deepEqual(Object.fromEntries(tally(ICONS, ['nothing'])), { all: 0 });
});

test('an exact name ranks first, then a name it starts, then the rest', () => {
  assert.equal(nameRank(['lock', 'lock 2'], ['lock']), 0);
  assert.equal(nameRank(['lock open'], ['lock']), 1);
  assert.equal(nameRank(['padlock'], ['lock']), 2);
  assert.equal(nameRank(['lock open'], ['lock', 'open']), 0);
});
