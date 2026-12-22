/**
 * Checks that the docs pages say what the code does: each page's props and their defaults against the React code, its
 * `data-*` attributes and events against the behaviours, its keyboard table against the key handlers, and its add line
 * against what its examples use. Each check returns its problems in words, none when the page is right. A unit test
 * runs them in CI, so a page cannot drift from its component unnoticed.
 */

import { addItems, kit, needs } from './kit.ts';
import { componentMarkdown } from './markdown.ts';
import { declared, type ExportDoc, exportsOf } from './reference.ts';
import { decode } from './render.ts';
import type { ComponentDoc } from './types.ts';

/** Attributes the core reads on any element, and the motion parts' own markers. */
const GLOBAL_ATTRIBUTES = new Set([
  'data-tone',
  'data-mode',
  'data-motion',
  'data-cz-density',
  'data-cz-corners',
  'data-cz-theme',
  'data-cz-glide-host',
  'data-cz-tip-host',
  'data-cz-persist',
  'data-cz-peers',
]);

/** Props every element takes in React, which a page may list without its component declaring them. */
const NATIVE_PROPS = new Set([
  'children',
  'className',
  'style',
  'id',
  'type',
  'name',
  'value',
  'defaultValue',
  'checked',
  'defaultChecked',
  'disabled',
  'required',
  'placeholder',
  'href',
  'role',
  'title',
  'inputMode',
  'autoComplete',
  'min',
  'max',
  'step',
  'ref',
  'open',
  'onClick',
  'onChange',
  'onClose',
  'onToggle',
  'onKeyDown',
]);

/** Keys a handler can compare with, and the words a keyboard table may use for each. */
const KEYS: Readonly<Record<string, RegExp>> = {
  Enter: /\benter\b/i,
  Escape: /\besc(ape)?\b/i,
  ArrowUp: /\b(up|arrow keys|arrows)\b/i,
  ArrowDown: /\b(down|arrow keys|arrows)\b/i,
  ArrowLeft: /\b(left|arrow keys|arrows)\b/i,
  ArrowRight: /\b(right|arrow keys|arrows)\b/i,
  Home: /\bhome\b/i,
  End: /\bend\b/i,
  PageUp: /\bpage ?up\b/i,
  PageDown: /\bpage ?down\b/i,
  Backspace: /\bbackspace\b/i,
  Delete: /\bdelete\b/i,
  F2: /\bF2\b/,
  F10: /\bF10\b/,
  ContextMenu: /(^|\n)\s*menu\b|\bmenu key\b|\bcontext ?menu\b/i,
  ' ': /\bspace\b/i,
};
// Keys the browser handles for a native control, so a table may name them though no handler does.
const NATIVE_KEYS = new Set(['Enter', ' ', 'Escape']);

const stripComments = (code: string): string =>
  code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');

// Every script of an item, and the plain HTML ones alone: behaviours and the modules they share with React.
const SCRIPTS = /\.tsx?$/;
const PLAIN = /\.ts$/;

/** The code of a page's own items, React and plain HTML unless `scripts` narrows it, comments taken out. */
function ownCode(names: readonly string[], scripts: RegExp = SCRIPTS): string {
  const { items, source } = kit();
  return names
    .flatMap((name) => items.get(name)?.files ?? [])
    .filter((file) => scripts.test(file.path))
    .map((file) => stripComments(source(file.path)))
    .join('\n');
}

/** The code and styles of a page's items and everything they bring. */
function closureText(names: readonly string[], scripts: RegExp = SCRIPTS): { code: string; css: string } {
  const { items, source, closure } = kit();
  const files = [...closure(names)].flatMap((name) => items.get(name)?.files ?? []);
  return {
    code: files
      .filter((file) => scripts.test(file.path))
      .map((file) => stripComments(source(file.path)))
      .join('\n'),
    css: files
      .filter((file) => file.path.endsWith('.css'))
      .map((file) => source(file.path))
      .join('\n'),
  };
}

/** Everything a page says in words, without its examples. */
const prose = (doc: ComponentDoc): string =>
  decode(
    [
      doc.summary,
      ...(doc.html ?? []),
      ...(doc.notes ?? []),
      ...(doc.accessibility ?? []),
      ...(doc.mistakes ?? []),
      ...(doc.keyboard ?? []).flat(),
      ...(doc.props ?? []).flatMap((prop) => [prop.name, prop.html ?? '', prop.values, prop.description ?? '']),
      ...doc.examples.map((example) => `${example.title ?? ''} ${example.description ?? ''}`),
    ].join('\n'),
  );

/** Everything a page says, its examples' code included. */
const everything = (doc: ComponentDoc): string =>
  `${prose(doc)}\n${doc.examples.map((example) => `${example.html}\n${example.code ?? ''}\n${example.react}`).join('\n')}`;

const named = (doc: ComponentDoc): readonly string[] => doc.items ?? [doc.slug];

/** The prop names a page's props table lists: "value (Tab, TabsPanel)" is value, "a, b" is a and b. */
function listedProps(doc: ComponentDoc): string[] {
  return (doc.props ?? []).flatMap((prop) =>
    prop.name
      .replace(/\s*\([^)]*\)/g, '')
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean),
  );
}

/** The members of an interface, with those of the interfaces it extends from its own file, or of an object type. */
function membersOf(path: string, doc: ExportDoc, seen = new Set<string>()): string[] {
  if (seen.has(doc.name)) return [];
  seen.add(doc.name);
  if (doc.kind === 'type') return [...doc.signature.matchAll(/[{;,]\s*([\w-]+)\??:/g)].map((match) => match[1] ?? '');
  if (doc.kind !== 'interface') return [];
  const own = (doc.members ?? []).map((member) => /^([\w-]+|'[^']+')\??\s*[:(<]/.exec(member)?.[1] ?? '');
  const bases = /\bextends\s+(.+)$/.exec(doc.signature)?.[1] ?? '';
  const inherited = [...bases.matchAll(/(?:^|,\s*)([A-Z]\w*)\b/g)].flatMap((match) => {
    const base = declared(path, match[1] ?? '');
    return base ? membersOf(path, base, seen) : [];
  });
  return [...own, ...inherited];
}

/** The names of the members of every interface and object type an item's React and shared code exports. */
function declaredProps(names: readonly string[], ownOnly = false): Map<string, Set<string>> {
  const { items } = kit();
  const out = new Map<string, Set<string>>();
  for (const name of names) {
    for (const file of items.get(name)?.files ?? []) {
      if (file.framework === 'html' || !/\.tsx?$/.test(file.path)) continue;
      for (const each of exportsOf(file.path)) {
        if (ownOnly && !(each.kind === 'interface' && /Props$/.test(each.name))) continue;
        const members = membersOf(file.path, each);
        const set = out.get(each.name) ?? new Set<string>();
        for (const member of members) if (member) set.add(member.replace(/'/g, ''));
        out.set(each.name, set);
      }
    }
  }
  return out;
}

/**
 * Props the table lists that no prop type declares, and props of the component's own type the table leaves out: the
 * Props type named after the page, or after an item no other page has, such as InputProps on the text field's page.
 */
export function checkProps(doc: ComponentDoc, pages: readonly string[] = [doc.slug]): string[] {
  const problems: string[] = [];
  const listed = listedProps(doc);
  if (listed.length === 0) return problems;
  // What a table may list is declared by the components the page brings. The kit's libraries declare options of their
  // own, such as the roving helper's orientation, and those are no component's props.
  const { items, closure: closureOf } = kit();
  const closure = [...closureOf(named(doc))].filter((name) => items.get(name)?.type !== 'lib');
  const known = new Set([...declaredProps(closure).values()].flatMap((set) => [...set]));
  for (const name of listed) {
    if (known.has(name) || NATIVE_PROPS.has(name) || /^(aria|data)-/.test(name)) continue;
    problems.push(`${doc.slug}: the props table lists ${name}, which no prop type declares.`);
  }
  // The page's main component: the Props type named after an item, such as ButtonProps for button.
  const pascal = (name: string): string =>
    name.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase());
  const main = new Set([
    `${pascal(doc.slug)}Props`,
    ...named(doc)
      .filter((item) => item === doc.slug || !pages.includes(item))
      .map((item) => `${pascal(item)}Props`),
  ]);
  for (const [type, members] of declaredProps(named(doc), true)) {
    if (!main.has(type)) continue;
    for (const member of members) {
      if (listed.includes(member) || NATIVE_PROPS.has(member)) continue;
      problems.push(`${doc.slug}: ${type}.${member} is missing from the props table.`);
    }
  }
  return problems;
}

/**
 * Defaults the props table gives that the code writes otherwise, where a component takes its props: `{ delay = 500 }`.
 * Only plain values are compared; a default the code works out is the page's to say in words.
 */
export function checkDefaults(doc: ComponentDoc): string[] {
  const code = ownCode(named(doc), /\.tsx$/);
  return (doc.props ?? []).flatMap(({ name, fallback }) => {
    const prop = /^\w+(?=$| \()/.exec(name)?.[0];
    if (!prop || fallback === undefined) return [];
    const written = [
      ...code.matchAll(new RegExp(`[{,]\\s*${prop}(?:: \\w+)? = ('[^']*'|[\\d.]+|true|false|null)`, 'g')),
    ].map((match) => (match[1] ?? '').replaceAll("'", ''));
    if (written.length === 0 || written.includes(decode(fallback))) return [];
    return [
      `${doc.slug}: the props table says ${prop} is ${fallback} by default, and the code ${written.join(' or ')}.`,
    ];
  });
}

const kebab = (name: string): string => `data-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;

/** The `data-*` attributes code reads and writes, in each of the ways it can. */
function attributesIn(code: string): { read: Set<string>; written: Set<string> } {
  const read = new Set<string>();
  const written = new Set<string>();
  for (const match of code.matchAll(/\.dataset\.(\w+)(\s*(?:=(?!=)|\?\?=|\|\|=))?/g)) {
    (match[2] ? written : read).add(kebab(match[1] ?? ''));
  }
  for (const match of code.matchAll(/delete\s+[\w.]+\.dataset\.(\w+)/g)) written.add(kebab(match[1] ?? ''));
  for (const match of code.matchAll(/'(\w+)' in [\w.]+\.dataset/g)) read.add(kebab(match[1] ?? ''));
  for (const match of code.matchAll(/(?:get|has)Attribute\(\s*['"`](data-[a-z-]+)/g)) read.add(match[1] ?? '');
  for (const match of code.matchAll(/(?:set|toggle|remove)Attribute\(\s*['"`](data-[a-z-]+)/g)) {
    written.add(match[1] ?? '');
  }
  // The kit's own helpers: `track().attr()` writes an attribute, and `label(root, 'name')` reads data-label-name.
  for (const match of code.matchAll(/\.attr\(\s*[\w.?]+\s*,\s*['"`](data-[a-z-]+)/g)) written.add(match[1] ?? '');
  for (const match of code.matchAll(/\blabel\(\s*[\w.]+\s*,\s*['"`]([a-z][a-z-]*)['"`]/g)) {
    read.add(`data-label-${match[1]}`);
  }
  for (const match of code.matchAll(/\[(data-[a-z-]+)/g)) read.add(match[1] ?? '');
  // In React, an attribute the component renders is its own doing.
  for (const match of code.matchAll(/\s(data-[a-z-]+)=[{"']/g)) written.add(match[1] ?? '');
  return { read, written };
}

/**
 * The `data-*` attributes a page's own code reads and nothing among its items writes: the options a page must
 * document. A state attribute another part sets, such as a chip's data-leaving, is not one. The plain HTML side is
 * also judged by itself: an attribute a behaviour reads and only a React component writes follows a prop in React, and
 * in plain HTML it is the author who writes it, so it is an option there too.
 */
function attributeInputs(names: readonly string[]): Set<string> {
  const { code } = closureText(names);
  const inputs = (own: string, closure: string): string[] => {
    const { written } = attributesIn(closure);
    return [...attributesIn(own).read].filter((name) => !written.has(name) && !GLOBAL_ATTRIBUTES.has(name));
  };
  const plain = { own: ownCode(names, PLAIN), closure: closureText(names, PLAIN).code };
  return new Set([...inputs(ownCode(names), code), ...inputs(plain.own, plain.closure)]);
}

/** Attributes a behaviour reads that the page never names, and attributes the page names that nothing reads. */
export function checkAttributes(doc: ComponentDoc): string[] {
  const problems: string[] = [];
  const said = everything(doc);
  const { code, css } = closureText(named(doc));
  for (const name of attributeInputs(named(doc))) {
    if (!said.includes(name)) problems.push(`${doc.slug}: the code reads ${name}, which the page never mentions.`);
  }
  const { read, written } = attributesIn(code);
  const used = new Set([...read, ...written, ...[...css.matchAll(/\[(data-[a-z-]+)/g)].map((match) => match[1])]);
  for (const name of new Set([...prose(doc).matchAll(/\bdata-[a-z][a-z-]*[a-z]/g)].map((match) => match[0]))) {
    if (GLOBAL_ATTRIBUTES.has(name) || used.has(name)) continue;
    problems.push(`${doc.slug}: the page names ${name}, which no code or style of its items reads.`);
  }
  return problems;
}

/** Events a behaviour fires that the page never names, and events the page names that nothing fires or hears. */
export function checkEvents(doc: ComponentDoc): string[] {
  const problems: string[] = [];
  const said = everything(doc);
  const fired = (code: string): Set<string> =>
    new Set(
      [
        ...code.matchAll(
          /(?:emit(?:<[^>]+>)?\(\s*[\w.]+\s*,\s*|new CustomEvent(?:<[^>]+>)?\(\s*)['"`](cz:[a-z-]+)['"`]/g,
        ),
      ].map((match) => match[1] ?? ''),
    );
  for (const event of fired(ownCode(named(doc)))) {
    if (!said.includes(event)) problems.push(`${doc.slug}: the code fires ${event}, which the page never mentions.`);
  }
  const { code } = closureText(named(doc));
  const heard = new Set(
    [...code.matchAll(/addEventListener\(\s*['"`](cz:[a-z-]+)['"`]/g)].map((match) => match[1] ?? ''),
  );
  const all = fired(code);
  for (const event of new Set([...prose(doc).matchAll(/\bcz:[a-z][a-z-]*/g)].map((match) => match[0]))) {
    if (!all.has(event) && !heard.has(event)) {
      problems.push(`${doc.slug}: the page names ${event}, which no code of its items fires or listens for.`);
    }
  }
  return problems;
}

/** The keys a page's own code compares an event's key with. */
function handledKeys(code: string): Set<string> {
  const keys = new Set<string>();
  for (const key of Object.keys(KEYS)) {
    const literal = key === ' ' ? "' '" : `'${key}'`;
    const property = key !== ' ' && new RegExp(`[{,]\\s*${key}\\s*:`).test(code);
    if (code.includes(literal) || code.includes(`"${key}"`) || property) keys.add(key);
  }
  // A space is often written as a comparison with ' ' only where keys are read; other spaces are join(' ') and the like.
  if (keys.has(' ') && !/key\s*===?\s*' '|case ' ':|\[' '|' ',|, ' '\]/.test(code)) keys.delete(' ');
  // Keys that reach a part through the kit's roving helper, which names none of them in the part's own code: Home and
  // End, and the arrows of each orientation the part asks for (left and right when it names none).
  if (/from\s+['"][^'"]*\/roving(?:\.ts)?['"]/.test(code)) {
    const named = [...code.matchAll(/orientation:[^,}\n]*/g)].flatMap((match) => [
      ...match[0].matchAll(/['"`](horizontal|vertical|both|grid)['"`]/g),
    ]);
    const ways = new Set(named.map((match) => match[1] ?? ''));
    if (ways.size === 0) ways.add('horizontal');
    keys.add('Home').add('End');
    for (const way of ways) {
      if (way !== 'vertical') keys.add('ArrowLeft').add('ArrowRight');
      if (way !== 'horizontal') keys.add('ArrowUp').add('ArrowDown');
    }
  }
  return keys;
}

/**
 * Keys a page's handlers answer that its keyboard table leaves out, and keys the table names that no handler answers.
 * Only for pages with a keyboard table.
 */
export function checkKeyboard(doc: ComponentDoc): string[] {
  const problems: string[] = [];
  if (!doc.keyboard?.length) return problems;
  const table = decode(doc.keyboard.map(([keys, action]) => `${keys} ${action}`).join('\n'));
  const keysColumn = decode(doc.keyboard.map(([keys]) => keys).join('\n'));
  const own = handledKeys(ownCode(named(doc)));
  // A key the items they bring handle counts too, as select's rows do for the multi-select; and a native range,
  // radio, number field or select moves on the arrows, Home, End and the page keys by itself.
  const handled = new Set([...own, ...handledKeys(closureText(named(doc)).code)]);
  const markup = doc.examples.map((example) => example.html).join('\n');
  if (/type="(range|radio|number)"|<select\b/.test(markup)) {
    for (const key of ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown']) {
      handled.add(key);
    }
  }
  for (const key of own) {
    const words = KEYS[key];
    if (words && !words.test(table)) {
      problems.push(
        `${doc.slug}: the code handles ${key === ' ' ? 'Space' : key}, which the keyboard table leaves out.`,
      );
    }
  }
  for (const [key, words] of Object.entries(KEYS)) {
    if (NATIVE_KEYS.has(key) || handled.has(key) || !words.test(keysColumn)) continue;
    // Arrow words stand for any arrow the code handles.
    if (key.startsWith('Arrow') && [...handled].some((each) => each.startsWith('Arrow')) && /arrow/i.test(keysColumn)) {
      continue;
    }
    if (key === 'Delete' || key === 'Backspace') continue;
    problems.push(`${doc.slug}: the keyboard table names ${key}, which no handler of its items answers.`);
  }
  return problems;
}

/** Examples that use something the page's add line does not install, or that no item has. */
export function checkAddLine(doc: ComponentDoc): string[] {
  const problems: string[] = [];
  const { items, closure } = kit();
  for (const item of named(doc)) {
    if (!items.has(item)) problems.push(`${doc.slug}: the page documents ${item}, which is not an item.`);
  }
  const line = /```sh\nnpx crumza add ([^\n]+)\n```/.exec(componentMarkdown(doc))?.[1];
  if (!line) return [...problems, `${doc.slug}: the docs have no add line.`];
  const installed = closure(line.split(' '));
  doc.examples.forEach((example, i) => {
    const html = example.code ? `${example.html}\n${example.code}` : example.html;
    const { items: used, unknown } = needs(html, example.react);
    const name = example.title ?? (i === 0 ? 'Basic' : `example ${i + 1}`);
    for (const item of used) {
      if (!installed.has(item)) problems.push(`${doc.slug}, ${name}: uses ${item}, which "add ${line}" leaves out.`);
    }
    for (const each of unknown) problems.push(`${doc.slug}, ${name}: uses ${each}, which no item has.`);
  });
  if (addItems(named(doc), doc.examples).join(' ') !== line) {
    problems.push(`${doc.slug}: the add line is not the one its examples need.`);
  }
  return problems;
}

/** Every check on every page. */
export function drift(docs: readonly ComponentDoc[]): string[] {
  const pages = docs.map((doc) => doc.slug);
  return docs.flatMap((doc) => [
    ...checkProps(doc, pages),
    ...checkDefaults(doc),
    ...checkAttributes(doc),
    ...checkEvents(doc),
    ...checkKeyboard(doc),
    ...checkAddLine(doc),
  ]);
}
