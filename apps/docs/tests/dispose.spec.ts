import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { expect, type Page, type TestInfo, test } from '@playwright/test';
import { build } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import { watchConsole } from './page.ts';

// Every behaviour's disposer undoes everything it did: enhance() undoes a part that leaves the page and wires it again
// when it comes back, so a leftover attribute, style, class, element or listener piles up each time. Each behaviour
// here is attached to its parts on the docs page, then disposed, and the page must read exactly as before; then it is
// attached again, and must make the same page with no listener left over from the first time.

const kit = new URL('../src/crumza/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('../../../packages/ui/registry.json', import.meta.url), 'utf8')) as {
  items: { name: string; files?: (string | { path: string })[] }[];
};
const itemOf = new Map<string, string>();
for (const item of manifest.items) {
  for (const file of item.files ?? []) itemOf.set(typeof file === 'string' ? file : file.path, item.name);
}

// The behaviours the docs wire: the ones the CLI wrote into the generated enhance file.
const wired = [
  ...readFileSync(new URL('enhance.ts', kit), 'utf8').matchAll(
    /import \{ behavior as (\w+) \} from '\.\/components\/([\w-]+)'/g,
  ),
].map(([, id = '', file = '']) => ({ id, file, item: itemOf.get(`components/${file}.ts`) ?? file }));

// The tests below are written from that file, so a file the pattern cannot read would leave nothing to test and pass.
test('the list holds every behaviour the docs kit has', () => {
  const components = new URL('components/', kit);
  const behaviours = readdirSync(components).filter(
    (file) => file.endsWith('.ts') && readFileSync(new URL(file, components), 'utf8').includes('export const behavior'),
  );
  expect(behaviours.length).toBeGreaterThan(40);
  expect(wired.map(({ file }) => `${file}.ts`).sort()).toEqual(behaviours.sort());
});

// One script that hands the page every behaviour by item name, without wiring anything.
const bundle = await build({
  stdin: {
    contents: [
      ...wired.map(({ id, file }) => `import { behavior as ${id} } from './components/${file}';`),
      "import { trackInput, uniqueId } from './lib/motion/env';",
      'trackInput();',
      `const tag = /-([a-z0-9]+)-\\d+$/.exec(uniqueId('probe'))?.[1] ?? '';`,
      `Object.assign(window, { czKit: { tag, behaviors: { ${wired.map(({ id, item }) => `'${item}': ${id}`).join(', ')} } } });`,
    ].join('\n'),
    resolveDir: new URL('.', kit).pathname,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'iife',
  target: esbuildTargets(),
  logLevel: 'warning',
});
const script = bundle.outputFiles[0]?.text ?? '';

// The docs page as it is written, then the desktop playgrounds for the parts it does not hold, each with its own script
// left out, so nothing is wired, and its files still found.
const docs = new URL('../', import.meta.url);
const PAGES = [
  'index.html',
  ...['desktop', 'design', 'sheets', 'docs-app', 'slides'].map((app) => `dist/${app}.html`),
].map((path) => {
  const at = new URL(path, docs);
  return readFileSync(at, 'utf8')
    .replace('<head>', `<head>\n<base href="${new URL('.', at).href}">`)
    .replace(/<script src="[\w/-]+\.js"><\/script>/, '');
});

test.beforeEach(async ({ page: tab }) => {
  // Motion lands at once, so what a behaviour leaves is compared, not a frame of it in flight.
  await tab.emulateMedia({ reducedMotion: 'reduce' });
  // Counts the listeners alive in the page: added, and not yet removed or aborted. Ones that run once are left out.
  await tab.addInitScript(() => {
    const proto = EventTarget.prototype;
    const add = proto.addEventListener;
    const remove = proto.removeEventListener;
    const live = new WeakMap<EventTarget, Map<string, Set<unknown>>>();
    let count = 0;
    const keyOf = (type: string, options?: boolean | AddEventListenerOptions | EventListenerOptions): string =>
      `${type} ${typeof options === 'boolean' ? options : Boolean(options?.capture)}`;
    const drop = (target: EventTarget, key: string, listener: unknown): void => {
      if (live.get(target)?.get(key)?.delete(listener)) count -= 1;
    };
    proto.addEventListener = function (this: EventTarget, type, listener, options) {
      add.call(this, type, listener, options);
      const settings = typeof options === 'object' ? options : undefined;
      if (!listener || settings?.once || settings?.signal?.aborted) return;
      const key = keyOf(type, options);
      const byKey = live.get(this) ?? new Map<string, Set<unknown>>();
      live.set(this, byKey);
      const set = byKey.get(key) ?? new Set<unknown>();
      byKey.set(key, set);
      if (set.has(listener)) return;
      set.add(listener);
      count += 1;
      settings?.signal && add.call(settings.signal, 'abort', () => drop(this, key, listener), { once: true });
    };
    proto.removeEventListener = function (this: EventTarget, type, listener, options) {
      remove.call(this, type, listener, options);
      if (listener) drop(this, keyOf(type, options), listener);
    };
    Object.defineProperty(window, 'czListeners', { value: () => count });
  });
});

/** Opens the first page that holds parts of `item`, with every behaviour handed to it and none wired. */
async function open(tab: Page, item: string, info: TestInfo): Promise<number> {
  for (const [i, html] of PAGES.entries()) {
    const file = info.outputPath(`page-${i}.html`);
    writeFileSync(file, html);
    await tab.goto(`file://${file}`, { waitUntil: 'load' });
    await tab.addScriptTag({ content: script });
    const parts = await tab.evaluate((name) => {
      const { czKit } = window as unknown as { czKit: { behaviors: Record<string, { selector?: string }[]> } };
      return [czKit.behaviors[name] ?? []]
        .flat()
        .reduce(
          (sum, { selector }) => sum + (selector === undefined ? 1 : document.querySelectorAll(selector).length),
          0,
        );
    }, item);
    if (parts > 0) return parts;
  }
  return 0;
}

interface Outcome {
  readonly parts: number;
  readonly restored: string | null;
  readonly repeated: string | null;
  readonly leftover: number;
}

for (const { item } of wired) {
  test(`${item}: dispose restores the page, and attaching again wires once`, async ({ page: tab }, info) => {
    watchConsole(tab);
    test.skip((await open(tab, item, info)) === 0, 'on none of the pages');
    const outcome = await tab.evaluate(async (name): Promise<Outcome> => {
      interface Wiring {
        readonly selector?: string;
        attach(element: HTMLElement): () => void;
      }
      const { czKit, czListeners } = window as unknown as {
        czKit: { tag: string; behaviors: Record<string, Wiring | Wiring[]> };
        czListeners: () => number;
      };
      const behaviors = [czKit.behaviors[name] ?? []].flat();
      const targets = behaviors.flatMap((behavior) =>
        behavior.selector === undefined
          ? [{ behavior, element: document.documentElement }]
          : [...document.querySelectorAll<HTMLElement>(behavior.selector)].map((element) => ({ behavior, element })),
      );
      // Until the page holds still: nothing on it changes and nothing animates for ten frames in a row. That covers
      // what a part does a moment after it attaches or goes, and takes as long as a busy machine needs.
      const settle = async (): Promise<void> => {
        let changed = false;
        const watch = new MutationObserver(() => {
          changed = true;
        });
        watch.observe(document.documentElement, {
          subtree: true,
          childList: true,
          attributes: true,
          characterData: true,
        });
        let quiet = 0;
        for (let frame = 0; frame < 600 && quiet < 10; frame++) {
          await new Promise((resolve) => requestAnimationFrame(resolve));
          const moving = document
            .getAnimations()
            .some((one) => one.playState === 'running' && one.effect?.getComputedTiming().endTime !== Infinity);
          quiet = changed || moving ? 0 : quiet + 1;
          changed = false;
        }
        watch.disconnect();
      };
      // The page as a string: attributes in order, a style's or class's parts sorted, empty ones as none.
      const read = (): string => {
        const out: string[] = [];
        const walk = (node: Node): void => {
          if (node.nodeType === Node.TEXT_NODE) out.push((node as Text).data);
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          const element = node as Element;
          const attributes = [...element.attributes]
            .map(({ name: key, value }) => {
              if (key === 'style')
                return [
                  key,
                  value
                    .split(';')
                    .map((part) => part.trim())
                    .filter(Boolean)
                    .sort()
                    .join('; '),
                ];
              if (key === 'class') return [key, value.split(/\s+/).filter(Boolean).sort().join(' ')];
              return [key, value];
            })
            .filter(([key, value]) => !((key === 'style' || key === 'class') && value === ''))
            .sort(([a = ''], [b = '']) => (a < b ? -1 : 1));
          out.push(`<${element.localName}${attributes.map(([key, value]) => ` ${key}="${value}"`).join('')}>`);
          if (element.localName !== 'script') for (const child of element.childNodes) walk(child);
          out.push(`</${element.localName}>`);
        };
        walk(document.documentElement);
        return out.join('');
      };
      // The first place two readings part, with some of what comes before and after.
      const differ = (a: string, b: string): string | null => {
        if (a === b) return null;
        let at = 0;
        while (a[at] === b[at]) at += 1;
        const from = Math.max(0, at - 160);
        return `expected …${a.slice(from, at + 160)}…\nbut got  …${b.slice(from, at + 160)}…`;
      };
      const attach = (): (() => void)[] => targets.map(({ behavior, element }) => behavior.attach(element));
      const dispose = (undo: (() => void)[]): void => {
        for (const step of undo.reverse()) step();
      };
      // Ids this copy of the kit hands out are counted, so a second attach gives new numbers: read them as one.
      const ids = new RegExp(`-${czKit.tag}-\\d+`, 'g');

      const before = read();
      const first = attach();
      await settle();
      const once = read().replace(ids, '-#');
      dispose(first);
      await settle();
      const restored = differ(before, read());
      // Measured after one round, so what a library sets up once for the whole page is not counted as left over.
      const listening = czListeners();
      const second = attach();
      await settle();
      const repeated = differ(once, read().replace(ids, '-#'));
      dispose(second);
      await settle();
      return { parts: targets.length, restored, repeated, leftover: czListeners() - listening };
    }, item);
    expect(outcome.restored, 'the page after attach and dispose').toBeNull();
    expect(outcome.repeated, 'the page after a second attach').toBeNull();
    expect(outcome.leftover, 'listeners left from the first attach').toBe(0);
  });
}

test('toolbar: disposed before the page’s fonts have loaded, it lays nothing out when they do', async ({
  page: tab,
}, info) => {
  watchConsole(tab);
  expect(await open(tab, 'toolbar', info)).toBeGreaterThan(0);
  const overflowed = await tab.evaluate(async () => {
    const { czKit } = window as unknown as {
      czKit: { behaviors: Record<string, { attach(element: HTMLElement): () => void }> };
    };
    // Fonts still loading: the toolbar waits on this promise to measure its row again.
    let loaded = (): void => {};
    const ready = new Promise<FontFaceSet>((resolve) => {
      loaded = () => resolve(document.fonts);
    });
    Object.defineProperty(document.fonts, 'ready', { configurable: true, get: () => ready });
    document.body.insertAdjacentHTML(
      'beforeend',
      `<div class="cz-toolbar" id="early-bar" aria-label="Narrow" data-overflow data-label-more="More" style="inline-size: 120px">${[
        'One',
        'Two',
        'Three',
        'Four',
        'Five',
      ]
        .map((name) => `<button type="button" class="cz-button" data-variant="ghost">${name}</button>`)
        .join('')}</div>`,
    );
    const bar = document.getElementById('early-bar') as HTMLElement;
    const behavior = czKit.behaviors.toolbar;
    if (!behavior) return -1;
    const undo = behavior.attach(bar);
    undo();
    loaded();
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return bar.querySelectorAll('[data-overflowed]').length;
  });
  expect(overflowed).toBe(0);
});
