import assert from 'node:assert/strict';
import { test } from 'node:test';
import { keys } from '../src/components/kbd.ts';

test('a key event without a key, as autofill sends, presses nothing and throws nothing', async () => {
  const asked: string[] = [];
  const errors: unknown[] = [];
  const global = globalThis as { window?: EventTarget; CSS?: { escape(text: string): string } };
  global.window = new EventTarget();
  global.CSS = { escape: (text) => text };
  const root = {
    querySelectorAll: (selector: string) => {
      asked.push(selector);
      return [];
    },
  } as unknown as HTMLElement;
  const caught = (error: unknown): void => void errors.push(error);
  process.on('uncaughtException', caught);
  const dispose = keys(root);
  try {
    global.window.dispatchEvent(new Event('keydown'));
    global.window.dispatchEvent(new Event('keyup'));
    await new Promise((resolve) => setImmediate(resolve));
  } finally {
    dispose();
    process.off('uncaughtException', caught);
    delete global.window;
    delete global.CSS;
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(
    asked.filter((selector) => selector.includes('data-key')),
    [],
  );
});
