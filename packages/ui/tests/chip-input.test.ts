import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { addValues, isEmail, splitDraft, splitValues } from '../src/components/chip-list.ts';

describe('chip input: splitting what is typed or pasted', () => {
  test('splits on commas, semicolons, spaces and new lines, and takes the address out of a named one', () => {
    assert.deepEqual(
      splitValues('Ada Park <ada@example.com>, sam@example.org; lee@example.net\nmo@example.com\tjo@example.com'),
      ['ada@example.com', 'sam@example.org', 'lee@example.net', 'mo@example.com', 'jo@example.com'],
    );
  });

  test('keeps a quoted name with a comma in it whole', () => {
    assert.deepEqual(splitValues('"Park, Ada" <ada@example.com>, sam@example.org'), [
      'ada@example.com',
      'sam@example.org',
    ]);
  });

  test('splits only on the separators given; new lines and tabs always split', () => {
    assert.deepEqual(splitValues('New York, Pune;Lisbon\nTokyo', [',', 'Enter']), ['New York', 'Pune;Lisbon', 'Tokyo']);
  });

  test('gives nothing for separators and blanks alone', () => {
    assert.deepEqual(splitValues(' ,; \n '), []);
  });

  test('makes chips of what is typed before the last separator and keeps the rest typing', () => {
    assert.deepEqual(splitDraft('ada@example.com,'), { done: 'ada@example.com', rest: '' });
    assert.deepEqual(splitDraft('ada@example.com sam'), { done: 'ada@example.com', rest: 'sam' });
    assert.deepEqual(splitDraft('ada@example.com;'), { done: 'ada@example.com', rest: '' });
    assert.deepEqual(splitDraft('ada@exam'), { done: '', rest: 'ada@exam' });
    assert.deepEqual(splitDraft('New York', [',', 'Enter']), { done: '', rest: 'New York' });
  });
});

describe('chip input: each value once', () => {
  test('adds new values after the old ones, in order, comparing without case', () => {
    assert.deepEqual(addValues(['ada@example.com'], ['SAM@example.org', 'Ada@Example.com', 'sam@EXAMPLE.org']), [
      'ada@example.com',
      'SAM@example.org',
    ]);
  });

  test('hands back the same list when nothing is new, so no change is reported', () => {
    const values = ['ada@example.com'];
    assert.equal(addValues(values, ['ADA@example.com']), values);
    assert.equal(addValues(values, []), values);
  });
});

describe('chip input: the email check', () => {
  test('takes addresses and refuses what is not one', () => {
    for (const good of ['ada@example.com', 'a.b+c@mail.example.co.uk', 'Ada@Example.COM'])
      assert.ok(isEmail(good), good);
    for (const bad of [
      'sam@',
      'ada',
      'ada@example',
      'ada@@example.com',
      'ada@.example.com',
      'ada@example..com',
      'a b@x.com',
    ])
      assert.ok(!isEmail(bad), bad);
  });
});
