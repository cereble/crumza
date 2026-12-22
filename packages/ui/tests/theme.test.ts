import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

// Just enough of a browser for the page's mode: its root, its storage, and a system that is dark. Set before the
// module loads, since the motion library reads `window` once.
const root = { dataset: {} as Record<string, string | undefined>, closest: () => null };
const stored = new Map<string, string>();
Object.assign(globalThis, {
  window: globalThis,
  document: { documentElement: root },
  matchMedia: (query: string) => ({ matches: query.includes('dark') }),
  requestAnimationFrame: (callback: FrameRequestCallback) => setTimeout(() => callback(performance.now())),
});
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => stored.get(key) ?? null,
    setItem: (key: string, value: string) => stored.set(key, value),
    removeItem: (key: string) => stored.delete(key),
  },
});
const { currentMode, setMode, themeScript } = await import('../src/lib/theme.ts');

beforeEach(() => {
  stored.clear();
  root.dataset = {};
});

test('a mode is set on the page and remembered for the next visit', async () => {
  assert.equal(currentMode(), 'dark');
  await setMode('light', { instant: true });
  assert.equal(currentMode(), 'light');
  // The next visit starts with a bare page and the head script.
  root.dataset = {};
  new Function(themeScript)();
  assert.equal(currentMode(), 'light');
});

test("the system's mode comes back, and the next visit follows the system too", async () => {
  await setMode('light', { instant: true });
  await setMode('system', { instant: true });
  assert.equal(root.dataset.mode, undefined);
  assert.equal(currentMode(), 'dark');
  new Function(themeScript)();
  assert.equal(root.dataset.mode, undefined);
});
