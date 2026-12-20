import { expect, type Page, test } from '@playwright/test';
import { build } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import { openPage } from './page.ts';

// The React helpers in lib/react.ts, each in a small tree of its own (hooks-harness.tsx) mounted with the app's React
// on the check page: a merged inline ref, two sets in one event, an element that renders late, a form that is missing.

const bundle = await build({
  entryPoints: [new URL('hooks-harness.tsx', import.meta.url).pathname],
  bundle: true,
  write: false,
  format: 'iife',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"development"' },
  target: esbuildTargets(),
  logLevel: 'warning',
});
const script = bundle.outputFiles[0]?.text ?? '';

declare global {
  interface Window {
    reactCases: Record<string, () => Promise<unknown>>;
  }
}

let errors: string[] = [];

async function run(page: Page, name: string): Promise<unknown> {
  errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await openPage(page);
  await page.addScriptTag({ content: script });
  return page.evaluate((key) => window.reactCases[key]?.(), name);
}

test.afterEach(() => expect(errors).toEqual([]));

test('useMergedRef: an inline callback ref is detached and attached again on each commit, with no render loop', async ({
  page,
}) => {
  expect(await run(page, 'mergedRefInline')).toEqual({
    rendersOnUpdate: 1,
    calls: ['node', 'null', 'node'],
    errors: [],
  });
});

test('useControllable: two sets in one event see each other', async ({ page }) => {
  expect(await run(page, 'controllableTwoSets')).toEqual({ open: 'false', changes: [true, false] });
  expect(await run(page, 'controllableSameTwice')).toEqual({ value: 'b', changes: ['b'] });
});

test('useBehavior: an element that renders after mount is wired, and wired again when it is replaced', async ({
  page,
}) => {
  expect(await run(page, 'behaviorLateElement')).toEqual({
    shown: ['attach late-1'],
    replaced: ['undo late-1', 'attach late-2'],
    unmounted: 'undo late-2',
  });
});

test('useBehavior: one behaviour with a selector wires only an element it matches, and warns once', async ({
  page,
}) => {
  expect(await run(page, 'behaviorSelector')).toEqual({ log: [], warnings: 1 });
});

test('useFormReset: a control that names a missing form answers no form', async ({ page }) => {
  expect(await run(page, 'formResetMissingForm')).toEqual({ resets: 0 });
});
