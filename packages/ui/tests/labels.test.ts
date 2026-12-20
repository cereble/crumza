import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parseSync } from '@babel/core';

// No English in the kit's code (C6): the words a person reads or hears come from the page, as data-label-* attributes
// read with label() or a React `labels` prop, so every page speaks its own language. This finds English string
// literals where they reach people: aria-label, title, placeholder, aria-valuetext and text content, set by script or
// written in JSX, and the English fallbacks behind a label (`dataset.searchLabel ?? 'Search'`, `label = 'Clear'`).

interface Node {
  readonly type: string;
  readonly loc?: { readonly start: { readonly line: number } };
  readonly [key: string]: unknown;
}

const src = new URL('../src/components/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('../registry.json', import.meta.url), 'utf8')) as {
  items: { name: string; files?: (string | { path: string })[] }[];
};
const pending = JSON.parse(readFileSync(new URL('./pending.json', import.meta.url), 'utf8')) as { labels: string[] };

const itemOf = new Map<string, string>();
for (const item of manifest.items) {
  for (const file of item.files ?? []) itemOf.set(typeof file === 'string' ? file : file.path, item.name);
}

const SINK_ATTRIBUTES = new Set(['aria-label', 'title', 'placeholder', 'aria-valuetext']);
const SINK_PROPERTIES = new Set(['ariaLabel', 'title', 'placeholder', 'ariaValueText', 'textContent', 'innerText']);
// Strings that name things rather than say them: attribute names asked for, selectors, values compared against.
const NAMING_CALLS = new Set([
  'getAttribute',
  'hasAttribute',
  'closest',
  'querySelector',
  'querySelectorAll',
  'matches',
]);
const LABEL = /label$/i;
const isEnglish = (text: string): boolean => /[A-Za-z]{2,}/.test(text);

const isNode = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && typeof (value as Node).type === 'string';

/** Calls `visit` on every node under `node`, with its parent. */
function walk(node: Node, visit: (node: Node, parent: Node | null) => void, parent: Node | null = null): void {
  visit(node, parent);
  for (const [key, value] of Object.entries(node)) {
    if (key === 'loc' || key === 'leadingComments' || key === 'trailingComments') continue;
    for (const child of Array.isArray(value) ? value : [value]) if (isNode(child)) walk(child, visit, node);
  }
}

/** The name at the end of an identifier or member expression: `label`, `dataset.searchLabel`. */
function nameOf(node: unknown): string | undefined {
  if (!isNode(node)) return undefined;
  if (node.type === 'Identifier') return node.name as string;
  if (node.type === 'MemberExpression' || node.type === 'OptionalMemberExpression') {
    const property = node.property as Node;
    return node.computed ? (property.value as string | undefined) : (property.name as string);
  }
  if (node.type === 'StringLiteral') return node.value as string;
  return undefined;
}

/** English strings an expression can yield: its string literals and template text, not the ones that name things. */
function english(expression: Node): string[] {
  const found: string[] = [];
  walk(expression, (node, parent) => {
    if (node.type === 'StringLiteral') {
      if (parent?.type === 'MemberExpression' || parent?.type === 'OptionalMemberExpression') return;
      if (parent?.type === 'BinaryExpression' || parent?.type === 'ObjectProperty') return;
      if (parent?.type === 'CallExpression' && NAMING_CALLS.has(nameOf(parent.callee) ?? '')) return;
      if (isEnglish(node.value as string)) found.push(JSON.stringify(node.value));
    } else if (node.type === 'TemplateLiteral') {
      const text = (node.quasis as Node[]).map((quasi) => (quasi.value as { cooked: string }).cooked).join('…');
      if (isEnglish(text)) found.push(`\`${text}\``);
    }
  });
  return found;
}

/** The expression a sink receives at `node`, if `node` is one: a JSX attribute, setAttribute, or an assignment. */
function sinkValue(node: Node): Node | undefined {
  switch (node.type) {
    case 'JSXAttribute':
      return SINK_ATTRIBUTES.has((node.name as Node).name as string) && isNode(node.value) ? node.value : undefined;
    case 'CallExpression':
    case 'OptionalCallExpression': {
      const [first, second] = node.arguments as Node[];
      const asks = first?.type === 'StringLiteral' && SINK_ATTRIBUTES.has(first.value as string);
      return nameOf(node.callee) === 'setAttribute' && asks ? second : undefined;
    }
    case 'AssignmentExpression':
      return SINK_PROPERTIES.has(nameOf(node.left) ?? '') ? (node.right as Node) : undefined;
    default:
      return undefined;
  }
}

const FUNCTIONS = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression']);

/**
 * The file's own functions that pass a parameter on to a sink, such as `count = (text) => { el.textContent = text }`,
 * with the place of that parameter; and the kit's announce(), which speaks its first.
 */
function speakers(ast: Node): Map<string, Set<number>> {
  const out = new Map<string, Set<number>>([['announce', new Set([0])]]);
  walk(ast, (node, parent) => {
    if (!FUNCTIONS.has(node.type)) return;
    const name =
      node.type === 'FunctionDeclaration'
        ? nameOf(node.id)
        : parent?.type === 'VariableDeclarator'
          ? nameOf(parent.id)
          : undefined;
    if (!name) return;
    const params = (node.params as Node[]).map((param) =>
      nameOf(param.type === 'AssignmentPattern' ? param.left : param),
    );
    walk(node.body as Node, (inner) => {
      const value = sinkValue(inner);
      if (!value) return;
      walk(value, (used) => {
        const at = used.type === 'Identifier' ? params.indexOf(used.name as string) : -1;
        if (at >= 0) out.set(name, (out.get(name) ?? new Set<number>()).add(at));
      });
    });
  });
  return out;
}

/** Every English string a file puts in front of people, each with its line. */
function offences(file: string, text: string): string[] {
  const ast = parseSync(text, {
    filename: file,
    babelrc: false,
    configFile: false,
    parserOpts: { plugins: ['jsx', 'typescript'] },
  }) as unknown as Node;
  const speaking = speakers(ast);
  const out = new Set<string>();
  const report = (node: Node, words: readonly string[]): void => {
    for (const word of words) out.add(`${file}:${node.loc?.start.line} ${word}`);
  };
  walk(ast, (node) => {
    const value = sinkValue(node);
    if (value) report(node, english(value));
    switch (node.type) {
      case 'JSXText':
        if (isEnglish(node.value as string)) report(node, [JSON.stringify((node.value as string).trim())]);
        break;
      case 'CallExpression':
      case 'OptionalCallExpression': {
        const args = node.arguments as Node[];
        for (const at of speaking.get(
          node.callee && (node.callee as Node).type === 'Identifier' ? (nameOf(node.callee) ?? '') : '',
        ) ?? []) {
          const arg = args[at];
          if (arg) report(node, english(arg));
        }
        break;
      }
      // English behind a label: `dataset.emptyLabel ?? 'No matches'`, and defaults such as `label = 'Clear'`.
      case 'LogicalExpression':
      case 'AssignmentPattern':
        if (LABEL.test(nameOf(node.left) ?? '')) report(node, english(node.right as Node));
        break;
    }
  });
  return [...out];
}

const found = new Map<string, string[]>();
for (const file of readdirSync(src).filter((name) => /\.tsx?$/.test(name))) {
  const name = itemOf.get(`components/${file}`) ?? file;
  const list = offences(file, readFileSync(new URL(file, src), 'utf8'));
  if (list.length > 0) found.set(name, [...(found.get(name) ?? []), ...list]);
}

test('no component puts English from its code in front of people, beyond the ones still on the pending list', () => {
  const fresh = [...found].filter(([name]) => !pending.labels.includes(name)).flatMap(([, list]) => list);
  assert.deepEqual(fresh, [], 'Read these from data-label-* with label(), or take them in a labels prop in React.');
});

test('the labels pending list names only components that still hold English', () => {
  const fixed = pending.labels.filter((name) => !found.has(name));
  assert.deepEqual(fixed, [], 'These are clean now: take them off the labels list in tests/pending.json.');
});
