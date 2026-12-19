/**
 * What the docs know about the kit itself, read from `packages/ui` at build time: each registry item's files, the
 * items it needs, which item draws each `cz-` class and which item holds each module an example imports. The docs use
 * it to write each page's add line from what the page's examples really use, and the drift checks use it to compare
 * the pages with the code. Plain Node only: it reads files.
 */
import { readFileSync } from 'node:fs';
import { dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The kit's source folder, laid out as it lands in a project. */
export const UI_SRC: string = fileURLToPath(new URL('../../../../packages/ui/src/', import.meta.url));
const MANIFEST = fileURLToPath(new URL('../../../../packages/ui/registry.json', import.meta.url));

export type Framework = 'react' | 'html';

export interface KitFile {
  /** Where it lands in the project's crumza folder, as in the manifest: `components/button.tsx`. */
  readonly path: string;
  /** Installed only in projects on this framework; every project when absent. */
  readonly framework?: Framework | undefined;
}

export interface KitItem {
  readonly name: string;
  readonly type: string;
  readonly title?: string | undefined;
  readonly description?: string | undefined;
  readonly files: readonly KitFile[];
  /** The items it needs: those the manifest names and those its code imports from. */
  readonly needs: readonly string[];
}

interface ManifestItem {
  readonly name: string;
  readonly type: string;
  readonly title?: string;
  readonly description?: string;
  readonly registryDependencies?: readonly string[];
  readonly files: readonly (string | { readonly path: string; readonly framework?: Framework })[];
}

export interface Kit {
  readonly items: ReadonlyMap<string, KitItem>;
  /** A file's source, by its path in the kit. */
  source(path: string): string;
  /** The item that holds a file. */
  ownerOf(path: string): string | undefined;
  /** The items, with every item they need, and the items those need. */
  closure(names: Iterable<string>): Set<string>;
  /** The item a `cz-` class belongs to, or undefined when no stylesheet draws it. */
  classItem(name: string): string | undefined;
  /** The item a module belongs to, from a specifier inside the crumza folder: `components/button`, `lib/motion`. */
  moduleItem(specifier: string): string | undefined;
}

const CODE = /\.(ts|tsx)$/;
// Static imports and re-exports, side-effect imports and dynamic imports, with the specifier in group 3.
const IMPORT = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])([^'"\n]+)\2/g;

let cached: Kit | undefined;

/** The kit, read once. */
export function kit(): Kit {
  cached ??= readKit();
  return cached;
}

function readKit(): Kit {
  const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8')) as { items: readonly ManifestItem[] };
  const sources = new Map<string, string>();
  const source = (path: string): string => {
    let text = sources.get(path);
    if (text === undefined) {
      text = readFileSync(`${UI_SRC}${path}`, 'utf8');
      sources.set(path, text);
    }
    return text;
  };
  const owner = new Map<string, string>();
  const files = new Map<string, KitFile[]>();
  for (const item of manifest.items) {
    const list = item.files.map((file) => (typeof file === 'string' ? { path: file } : file));
    files.set(item.name, list);
    for (const file of list) owner.set(file.path, item.name);
  }

  // A module as an import names it, without an extension, or a folder with its index.
  const resolveModule = (path: string): string | undefined =>
    [path, `${path}.ts`, `${path}.tsx`, `${path}/index.ts`, `${path}/index.tsx`].find((each) => owner.has(each));

  const items = new Map<string, KitItem>();
  for (const item of manifest.items) {
    const needs = new Set(item.registryDependencies ?? []);
    for (const file of files.get(item.name) ?? []) {
      if (!CODE.test(file.path)) continue;
      for (const match of source(file.path).matchAll(IMPORT)) {
        const specifier = match[3] ?? '';
        if (!specifier.startsWith('.')) continue;
        const target = resolveModule(posix.join(dirname(file.path), specifier));
        const name = target ? owner.get(target) : undefined;
        if (name && name !== item.name) needs.add(name);
      }
    }
    items.set(item.name, {
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      files: files.get(item.name) ?? [],
      needs: [...needs].sort(),
    });
  }

  // Which items' stylesheets name each class. A stylesheet also names classes of the parts it sits beside, so the
  // owner is picked below.
  const named = new Map<string, Set<string>>();
  for (const [name, list] of files) {
    for (const file of list) {
      if (!file.path.endsWith('.css')) continue;
      const css = source(file.path).replace(/\/\*[\s\S]*?\*\//g, '');
      for (const match of css.matchAll(/\.(cz-[a-z0-9-]+)/g)) {
        const cls = match[1] ?? '';
        const set = named.get(cls) ?? new Set<string>();
        set.add(name);
        named.set(cls, set);
      }
    }
  }
  // Classes no stylesheet draws, which a behaviour finds its parts by, such as cz-option-label: the item whose code
  // names them.
  const hooked = new Map<string, Set<string>>();
  for (const [name, list] of files) {
    for (const file of list) {
      if (!CODE.test(file.path)) continue;
      for (const match of source(file.path).matchAll(/\b(cz-[a-z0-9-]+)/g)) {
        const cls = match[1] ?? '';
        const set = hooked.get(cls) ?? new Set<string>();
        set.add(name);
        hooked.set(cls, set);
      }
    }
  }
  const owners = new Map<string, string | undefined>();
  const classItem = (cls: string): string | undefined => {
    if (!owners.has(cls)) owners.set(cls, pickOwner(cls));
    return owners.get(cls);
  };
  const pickOwner = (cls: string): string | undefined => {
    const candidates = named.get(cls) ?? hooked.get(cls);
    if (!candidates) return undefined;
    if (candidates.has('core')) return 'core';
    // The item the class is named after, the longest name first: cz-chip-input is chip-input's, not chip's.
    const byName = [...candidates]
      .filter((name) => cls === `cz-${name}` || cls.startsWith(`cz-${name}-`))
      .sort((a, b) => b.length - a.length)[0];
    if (byName) return byName;
    if (candidates.size === 1) return [...candidates][0];
    // Several stylesheets draw it and none is named for it: the one the others build on, if any.
    const list = [...candidates];
    return list.find((name) => list.every((other) => other === name || closure([other]).has(name))) ?? list.sort()[0];
  };

  const closure = (names: Iterable<string>): Set<string> => {
    const seen = new Set<string>();
    const stack = [...names];
    while (stack.length > 0) {
      const name = stack.pop() as string;
      if (seen.has(name)) continue;
      seen.add(name);
      stack.push(...(items.get(name)?.needs ?? []));
    }
    return seen;
  };

  return {
    items,
    source,
    ownerOf: (path) => owner.get(path),
    closure,
    classItem,
    moduleItem: (specifier) => {
      const path = resolveModule(specifier.replace(/\.(js|jsx|ts|tsx)$/, ''));
      return path ? owner.get(path) : undefined;
    },
  };
}

/** What one example uses: the `cz-` classes in its markup and the crumza modules it imports. */
export interface Uses {
  readonly classes: readonly string[];
  readonly modules: readonly string[];
}

/** The classes and crumza modules an example's HTML and React use. */
export function uses(html: string, react: string): Uses {
  const classes = new Set<string>();
  for (const match of `${html}\n${react}`.matchAll(
    /\bclass(?:Name)?=(?:"([^"]*)"|'([^']*)'|\{['"`]([^'"`]*)['"`]\})/g,
  )) {
    for (const name of (match[1] ?? match[2] ?? match[3] ?? '').split(/\s+/)) {
      if (name.startsWith('cz-')) classes.add(name);
    }
  }
  const modules = new Set<string>();
  for (const match of `${html}\n${react}`.matchAll(/['"]\.\/crumza\/([^'"]+)['"]/g)) modules.add(match[1] ?? '');
  return { classes: [...classes], modules: [...modules] };
}

/** The items an example needs, in the order it first uses them, and what in it no item has. */
export function needs(html: string, react: string): { items: string[]; unknown: string[] } {
  const { classes, modules } = uses(html, react);
  const { classItem, moduleItem } = kit();
  const items: string[] = [];
  const unknown: string[] = [];
  for (const specifier of modules) {
    // enhance.js and the theme files the CLI writes at the crumza folder's root come with every project.
    if (/^(enhance|crumza|theme)(\.(js|ts|css))?$/.test(specifier)) continue;
    const item = moduleItem(specifier);
    if (item) items.push(item);
    else unknown.push(`./crumza/${specifier}`);
  }
  for (const cls of classes) {
    const item = classItem(cls);
    if (item) items.push(item);
    else unknown.push(`.${cls}`);
  }
  return { items: [...new Set(items)], unknown };
}

/**
 * The items one `npx crumza add` needs so every example works: the ones the page names, then any other item an
 * example uses that those do not bring, leaving out what another of them brings already.
 */
export function addItems(
  named: readonly string[],
  examples: readonly { readonly html: string; readonly code?: string | undefined; readonly react: string }[],
): string[] {
  const { closure } = kit();
  const wanted = [...named];
  for (const example of examples) {
    const html = example.code ? `${example.html}\n${example.code}` : example.html;
    for (const item of needs(html, example.react).items) if (!wanted.includes(item)) wanted.push(item);
  }
  // A named item always stays; an extra goes when the others bring it.
  return wanted.filter(
    (item, i) =>
      i < named.length ||
      !closure(wanted.filter((other, j) => j !== i && (j < named.length || !closure([item]).has(other)))).has(item),
  );
}
