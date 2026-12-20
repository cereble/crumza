import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { type Behavior, enhanceWith } from '../src/lib/enhance.ts';

// A page small enough to hold in a test: each part is an element with one class, and a selector list matches any.
interface Part {
  readonly nodeType: 1;
  readonly name: string;
  matches(selector: string): boolean;
  querySelectorAll(selector: string): Part[];
}
const part = (name: string): Part => ({
  nodeType: 1,
  name,
  matches: (selector) => selector.split(',').some((one) => one.trim() === `.${name}`),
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
