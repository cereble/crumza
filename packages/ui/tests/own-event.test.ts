import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { SyntheticEvent } from 'react';
import { ownEvent } from '../src/lib/react.ts';

// React hands close, cancel and toggle events to the handlers of every element around the one they came from, though
// they do not bubble in the page. A dialog's handlers must hear only the dialog's own.
const event = (target: object, currentTarget: object): SyntheticEvent =>
  ({ target, currentTarget }) as unknown as SyntheticEvent;

test('a wrapped handler hears its own element and nothing from inside it', () => {
  const outer = {};
  const inner = {};
  const heard: SyntheticEvent[] = [];
  const handler = ownEvent((each: SyntheticEvent) => heard.push(each));
  handler?.(event(inner, outer));
  assert.equal(heard.length, 0);
  const own = event(outer, outer);
  handler?.(own);
  assert.deepEqual(heard, [own]);
});

test('no handler stays no handler, so the element gets no listener it does not need', () => {
  assert.equal(ownEvent(undefined), undefined);
});
