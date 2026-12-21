import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  chooseAll,
  clearAll,
  first,
  flatten,
  last,
  matchAt,
  type SelectOption,
  settledOn,
  shownFor,
  step,
  toggle,
  typeahead,
  typedSoFar,
} from '../src/components/option-list.ts';

const option = (label: string, disabled = false): SelectOption => ({ value: label.toLowerCase(), label, disabled });
// Berlin and Lisbon cannot be chosen.
const cities = [
  option('Amsterdam'),
  option('Athens'),
  option('Berlin', true),
  option('Bern'),
  option('Lisbon', true),
  option('London'),
  option('New York'),
  option('Newcastle'),
];
const index = (label: string): number => cities.findIndex((city) => city.label === label);

describe('select: what a search shows', () => {
  test('matches anywhere in the label, ignoring case and the spaces around the text, and says where', () => {
    assert.equal(matchAt('New York', ' york '), 4);
    assert.equal(matchAt('New York', 'NEW'), 0);
    assert.equal(matchAt('New York', 'paris'), -1);
    assert.equal(matchAt('New York', '  '), -1);
  });

  test('shows every option while nothing is typed, and only the matches after', () => {
    assert.ok(shownFor(cities, ' ').every(Boolean));
    assert.deepEqual(
      cities.filter((_, i) => shownFor(cities, 'ber')[i]).map((city) => city.label),
      ['Berlin', 'Bern'],
    );
  });

  test('takes options out of their groups, in order', () => {
    const groups = flatten([
      option('Auto'),
      { label: 'Europe', options: [option('Berlin'), option('Paris')] },
      { label: 'Asia', options: [option('Tokyo')] },
    ]);
    assert.deepEqual(
      groups.map((city) => city.label),
      ['Auto', 'Berlin', 'Paris', 'Tokyo'],
    );
  });
});

describe('select: where the keys land', () => {
  test('steps over options that cannot be chosen and stops at either end', () => {
    assert.equal(step(cities, index('Athens'), 1), index('Bern'));
    assert.equal(step(cities, index('Bern'), -1), index('Athens'));
    assert.equal(step(cities, index('Newcastle'), 1), index('Newcastle'));
    assert.equal(step(cities, index('Amsterdam'), -1), index('Amsterdam'));
  });

  test('with nothing in hand, a step on lands on the first option and a step back on the last', () => {
    assert.equal(step(cities, -1, 1), index('Amsterdam'));
    assert.equal(step(cities, -1, -1), index('Newcastle'));
    assert.equal(first(cities), index('Amsterdam'));
    assert.equal(last(cities), index('Newcastle'));
  });

  test('a page jumps ten options, or to the end', () => {
    assert.equal(step(cities, index('Amsterdam'), 10), index('Newcastle'));
    assert.equal(step(cities, index('New York'), -10), index('Amsterdam'));
  });

  test('moves only through the options a search shows, also from one it hid', () => {
    const shown = shownFor(cities, 'on');
    assert.equal(first(cities, shown), index('London'));
    assert.equal(step(cities, index('Amsterdam'), 1, shown), index('London'));
    assert.equal(step(cities, index('Amsterdam'), -1, shown), index('London'));
    assert.equal(step(cities, index('Amsterdam'), 1, shownFor(cities, 'paris')), -1);
  });
});

describe('select: typing to an option', () => {
  test('a word goes to the first option it starts, from the one in hand, and stays while it still matches', () => {
    assert.equal(typeahead(cities, 'n', -1), index('New York'));
    assert.equal(typeahead(cities, 'new', index('New York')), index('New York'));
    assert.equal(typeahead(cities, 'newc', index('New York')), index('Newcastle'));
    assert.equal(typeahead(cities, 'new y', index('Newcastle')), index('New York'));
  });

  test('one letter over and over goes round the options it starts, skipping those that cannot be chosen', () => {
    assert.equal(typeahead(cities, 'b', -1), index('Bern'));
    assert.equal(typeahead(cities, 'a', index('Amsterdam')), index('Athens'));
    assert.equal(typeahead(cities, 'aa', index('Athens')), index('Amsterdam'));
    assert.equal(typeahead(cities, 'l', index('London')), index('London'));
  });

  test('lands nowhere when no option matches or the search hides it', () => {
    assert.equal(typeahead(cities, 'z', 0), -1);
    assert.equal(typeahead(cities, 'l', -1, shownFor(cities, 'york')), -1);
  });

  test('a pause starts the word again', () => {
    assert.equal(typedSoFar('ne', 'w', 120), 'new');
    assert.equal(typedSoFar('ne', 'w', 900), 'w');
  });
});

describe('multi select: choosing values', () => {
  test('a toggle adds a value after the others, or takes it off', () => {
    assert.deepEqual(toggle(['bern'], 'athens'), ['bern', 'athens']);
    assert.deepEqual(toggle(['bern', 'athens'], 'bern'), ['athens']);
  });

  test('select all adds the shown options that can be chosen, in the list order, after those already chosen', () => {
    assert.deepEqual(chooseAll(cities, ['london'], shownFor(cities, 'n')), [
      'london',
      'athens',
      'bern',
      'new york',
      'newcastle',
    ]);
  });

  test('clear takes off the shown values that can be taken off, and keeps the rest', () => {
    // Berlin cannot be changed, and a search for "new" hides Bern.
    assert.deepEqual(clearAll(cities, ['berlin', 'bern', 'new york'], shownFor(cities, 'new')), ['berlin', 'bern']);
    assert.deepEqual(clearAll(cities, ['berlin', 'bern', 'new york']), ['berlin']);
  });
});

describe('combobox: what the words settle on as the field is left', () => {
  const none = { value: '', label: '' };
  const bern = { value: 'bern', label: 'Bern' };

  test('words that are an option become it, in any case; any others give way to the choice in force', () => {
    assert.deepEqual(settledOn(cities, ' london ', bern), { value: 'london', label: 'London' });
    assert.deepEqual(settledOn(cities, 'lond', bern), bern);
    assert.deepEqual(settledOn(cities, 'lond', none), none);
    // One that cannot be chosen cannot be typed either.
    assert.deepEqual(settledOn(cities, 'Berlin', bern), bern);
  });

  test('of two options with the same words, the chosen one stays chosen', () => {
    const people = [
      { value: 'a1', label: 'Alex Kim' },
      { value: 'a2', label: 'Alex Kim' },
    ];
    assert.deepEqual(settledOn(people, 'Alex Kim', { value: 'a2', label: 'Alex Kim' }), people[1]);
  });

  test('an emptied field has no value, unless its option has not come yet', () => {
    assert.deepEqual(settledOn(cities, '  ', bern), none);
    assert.deepEqual(settledOn([], '', { value: 'bern', label: '' }), { value: 'bern', label: '' });
  });

  test('a choice whose option left the list keeps its words', () => {
    assert.deepEqual(settledOn([option('Oslo')], 'ber', bern), bern);
  });
});
