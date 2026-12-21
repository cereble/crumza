import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { type Behavior, enhanceWith } from '../src/lib/enhance.ts';

// A page small enough to hold in a test: each part is an element with one class, and a selector list matches any.
// Parts are HTML elements as far as enhance() can tell; anything else, such as an SVG match, is passed over.
class FakeHTMLElement {}
Object.assign(globalThis, { HTMLElement: FakeHTMLElement });
interface Part {
  readonly nodeType: 1;
  readonly name: string;
  matches(selector: string): boolean;
  querySelectorAll(selector: string): Part[];
}
const part = (name: string, html = true): Part =>
  Object.assign(Object.create(html ? FakeHTMLElement.prototype : Object.prototype) as object, {
    nodeType: 1 as const,
    name,
    matches: (selector: string) => selector.split(',').some((one) => one.trim() === `.${name}`),
    querySelectorAll: () => [],
  });
const page = (parts: Part[]) => {
  const searches: string[] = [];
  const html = part('html');
  const root = {
    nodeType: 9,
    documentElement: html,
    searches,
    contains: () => true,
    querySelectorAll: (selector: string) => {
      searches.push(selector);
      return parts.filter((one) => one.matches(selector));
    },
  };
  return root as typeof root & ParentNode;
};

// Errors a behaviour throws are thrown again later on their own; here they are caught to look at.
let reported: unknown[] = [];
const realMicrotask = globalThis.queueMicrotask;
beforeEach(() => {
  reported = [];
  globalThis.queueMicrotask = (callback) => {
    try {
      callback();
    } catch (error) {
      reported.push(error);
    }
  };
});
afterEach(() => {
  globalThis.queueMicrotask = realMicrotask;
});

const log: string[] = [];
const behavior = (name: string, fail?: 'attach' | 'undo'): Behavior => ({
  selector: `.${name}`,
  attach: (element) => {
    if (fail === 'attach') throw new Error(`${name} attach`);
    log.push(`attach ${name} ${(element as unknown as Part).name}`);
    return () => {
      if (fail === 'undo') throw new Error(`${name} undo`);
      log.push(`undo ${name}`);
    };
  },
});

test('a behaviour that throws as it attaches is reported, and every other part is still wired and undone', () => {
  log.length = 0;
  const root = page([part('a'), part('b'), part('c')]);
  const undo = enhanceWith([behavior('a'), behavior('b', 'attach'), behavior('c')], root, { watch: false });
  assert.deepEqual(log, ['attach a a', 'attach c c']);
  assert.deepEqual(
    reported.map((error) => (error as Error).message),
    ['b attach'],
  );
  undo();
  assert.deepEqual(log.slice(2), ['undo c', 'undo a']);
});

test('an undo that throws is reported, and the parts wired before it are still undone', () => {
  log.length = 0;
  const root = page([part('a'), part('b'), part('c')]);
  const undo = enhanceWith([behavior('a'), behavior('b', 'undo'), behavior('c')], root, { watch: false });
  undo();
  assert.deepEqual(log.slice(3), ['undo c', 'undo a']);
  assert.deepEqual(
    reported.map((error) => (error as Error).message),
    ['b undo'],
  );
});

test('the page is searched once with every selector, and each behaviour still wires its parts in order', () => {
  log.length = 0;
  const root = page([part('a'), part('b'), part('a')]);
  const pageLevel: Behavior = {
    attach: (element) => {
      log.push(`attach page ${(element as unknown as Part).name}`);
      return () => {};
    },
  };
  enhanceWith([behavior('a'), pageLevel, behavior('b'), behavior('c')], root, { watch: false })();
  assert.deepEqual(root.searches, ['.a, .b, .c']);
  assert.deepEqual(log.slice(0, 4), ['attach a a', 'attach a a', 'attach page html', 'attach b b']);
});

test('two calls over the same markup wire it once, and it stays wired until the last of them is undone', () => {
  log.length = 0;
  const one = behavior('a');
  const root = page([part('a')]);
  const first = enhanceWith([one], root, { watch: false });
  const second = enhanceWith([one], root, { watch: false });
  assert.deepEqual(log, ['attach a a']);
  first();
  assert.deepEqual(log, ['attach a a'], 'the second call still holds it');
  second();
  assert.deepEqual(log, ['attach a a', 'undo a']);
  // Undone by both, a later call wires it afresh.
  enhanceWith([one], root, { watch: false })();
  assert.deepEqual(log.slice(2), ['attach a a', 'undo a']);
});

test('an element that is not HTML, such as an SVG match, is passed over', () => {
  log.length = 0;
  const root = page([part('a', false), part('a')]);
  enhanceWith([behavior('a')], root, { watch: false })();
  assert.deepEqual(log, ['attach a a', 'undo a']);
});
