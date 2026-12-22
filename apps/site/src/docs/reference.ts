/**
 * Reference docs written from the kit's own source at build time, so they cannot drift from it: each library item's
 * exports with their signatures and the first sentence of their comments, and the core's tokens from its stylesheets.
 * Plain Node only: it reads files.
 */
import { dirname, posix } from 'node:path';
import { type KitItem, kit } from './kit.ts';

export type ExportKind = 'function' | 'class' | 'value' | 'interface' | 'type';

export interface ExportDoc {
  readonly name: string;
  readonly kind: ExportKind;
  /** The declaration in one line, without its body: `glide(host: HTMLElement, options: GlideOptions): Glide`. */
  readonly signature: string;
  /** The first sentence of its doc comment, or an empty string. */
  readonly summary: string;
  /** An interface's members, each in one line. */
  readonly members?: readonly string[];
}

const QUOTES = new Set(["'", '"', '`']);

/** The index just past a comment that starts at `i`, or `i` when none does. */
function skipComment(src: string, i: number): number {
  if (src[i] !== '/') return i;
  if (src[i + 1] === '*') return src.indexOf('*/', i + 2) + 2 || src.length;
  if (src[i + 1] === '/') return src.indexOf('\n', i) + 1 || src.length;
  return i;
}

/** The index just past a string that starts at `i`. */
function skipString(src: string, i: number): number {
  const quote = src[i];
  for (let j = i + 1; j < src.length; j++) {
    if (src[j] === '\\') j++;
    else if (src[j] === quote) return j + 1;
  }
  return src.length;
}

/** The index just past the bracket that closes the one at `i`, strings and arrows skipped. */
function skipBalanced(src: string, i: number): number {
  const open = src[i] as string;
  const close = ({ '(': ')', '[': ']', '{': '}', '<': '>' } as Record<string, string>)[open];
  let depth = 0;
  for (let j = i; j < src.length; j++) {
    const c = src[j] as string;
    if (skipComment(src, j) > j) {
      j = skipComment(src, j) - 1;
      continue;
    }
    if (QUOTES.has(c)) {
      j = skipString(src, j) - 1;
      continue;
    }
    if (c === '=' && src[j + 1] === '>') {
      j++;
      continue;
    }
    if (c === open) depth++;
    else if (c === close && --depth === 0) return j + 1;
  }
  return src.length;
}

/**
 * Reads a type from `i` up to the first of `stops` at depth 0. A `{` stops it only after a whole type, so an object
 * type stays in and a function body ends it.
 */
function readType(src: string, i: number, stops: readonly string[]): number {
  let depth = 0;
  let last = ':';
  for (let j = i; j < src.length; j++) {
    const c = src[j] as string;
    if (skipComment(src, j) > j) {
      j = skipComment(src, j) - 1;
      continue;
    }
    if (QUOTES.has(c)) {
      j = skipString(src, j) - 1;
      last = 'x';
      continue;
    }
    if (c === '=' && src[j + 1] === '>') {
      if (depth === 0 && stops.includes('=>')) return j;
      j++;
      last = '=';
      continue;
    }
    if (c === '{') {
      if (depth === 0 && stops.includes('{') && /[\w)\]>}'"`?]/.test(last)) return j;
      depth++;
    } else if (c === '(' || c === '[' || c === '<') depth++;
    else if (c === ')' || c === ']' || c === '>' || c === '}') {
      if (depth === 0) return j;
      depth--;
    } else if (depth === 0 && stops.includes(c)) return j;
    if (!/\s/.test(c)) last = c;
  }
  return src.length;
}

const oneLine = (text: string): string =>
  text
    .replace(/\/\/[^\n]*\n/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/([([{<]) /g, '$1')
    .replace(/ ([)\]}>])/g, '$1')
    .replace(/,([)\]}>])/g, '$1')
    .replace(/\breadonly /g, '')
    .trim();

/** The doc comment that ends right before `at`, as one line of text without its tags. */
function docComment(src: string, at: number): string {
  const before = src.slice(0, at).trimEnd();
  if (!before.endsWith('*/')) return '';
  const start = before.lastIndexOf('/**');
  if (start < 0) return '';
  return before
    .slice(start + 3, -2)
    .split('\n')
    .map((line) => line.replace(/^\s*\* ?/, ''))
    .filter((line) => !line.startsWith('@'))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The first sentence: up to a full stop that ends the text or comes before a capital or a backtick. */
export function firstSentence(text: string): string {
  const match = /^(.+?[.!?])(?=\s+[A-Z`(]|\s*$)/.exec(text);
  return (match?.[1] ?? text).trim();
}

/** The declaration that starts at `at`, just past `export ` when it has one. */
function declaration(src: string, at: number, docAt: number): ExportDoc | undefined {
  const rest = src.slice(at);
  const summary = firstSentence(docComment(src, docAt));
  let match = /^(async\s+)?function\s*\*?\s*(\w+)/.exec(rest);
  if (match) {
    const name = match[2] as string;
    let i = at + match[0].length;
    const start = i;
    if (src[i] === '<') i = skipBalanced(src, i);
    i = skipBalanced(src, src.indexOf('(', i));
    const end = /^\s*:/.test(src.slice(i)) ? readType(src, src.indexOf(':', i) + 1, ['{', ';']) : i;
    return { name, kind: 'function', signature: oneLine(`${name}${src.slice(start, end)}`), summary };
  }
  match = /^(?:abstract\s+)?class\s+(\w+)/.exec(rest);
  if (match) {
    const name = match[1] as string;
    const body = src.indexOf('{', at + match[0].length);
    const ctor = /\bconstructor\s*\(/.exec(src.slice(body, skipBalanced(src, body)));
    const params = ctor ? src.slice(body + ctor.index + ctor[0].length - 1) : '()';
    const signature = `new ${name}${oneLine(params.slice(0, skipBalanced(params, 0)))}`;
    return { name, kind: 'class', signature, summary };
  }
  match = /^interface\s+(\w+)/.exec(rest);
  if (match) {
    const name = match[1] as string;
    const open = src.indexOf('{', at + match[0].length);
    const head = oneLine(src.slice(at, open));
    const body = src
      .slice(open + 1, skipBalanced(src, open) - 1)
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/[^\n]*/g, '');
    const members: string[] = [];
    let from = 0;
    for (let i = 0; i <= body.length; i++) {
      const c = body[i];
      if (c !== undefined && QUOTES.has(c)) i = skipString(body, i) - 1;
      else if (c === '(' || c === '[' || c === '{' || c === '<') i = skipBalanced(body, i) - 1;
      else if (c === ';' || c === undefined) {
        const member = oneLine(body.slice(from, i));
        if (member) members.push(member);
        from = i + 1;
      }
    }
    return { name, kind: 'interface', signature: head, summary, members };
  }
  match = /^type\s+(\w+)\s*/.exec(rest);
  if (match) {
    const name = match[1] as string;
    let i = at + match[0].length;
    if (src[i] === '<') i = skipBalanced(src, i);
    const eq = src.indexOf('=', i);
    const end = readType(src, eq + 1, [';']);
    return { name, kind: 'type', signature: oneLine(src.slice(at, end)), summary };
  }
  match = /^(?:const|let)\s+(\w+)\s*/.exec(rest);
  if (match) {
    const name = match[1] as string;
    let i = at + match[0].length;
    let annotation = '';
    if (src[i] === ':') {
      const end = readType(src, i + 1, ['=']);
      annotation = oneLine(src.slice(i + 1, end));
      i = end;
    }
    i = src.indexOf('=', i) + 1;
    const value = src.slice(i).replace(/^\s*(async\s+)?/, '');
    const offset = src.length - value.length;
    if (!annotation && /^(<[^>]*>\s*)?\(/.test(value)) {
      // An arrow function: its parameters and return type.
      let j = offset;
      if (src[j] === '<') j = skipBalanced(src, j);
      j = skipBalanced(src, src.indexOf('(', j));
      const end = /^\s*:/.test(src.slice(j)) ? readType(src, src.indexOf(':', j) + 1, ['=>']) : j;
      return { name, kind: 'function', signature: oneLine(`${name}${src.slice(offset, end)}`), summary };
    }
    if (annotation.includes('=>') && /^\(/.test(annotation)) {
      return { name, kind: 'function', signature: `${name}: ${annotation}`, summary };
    }
    const literal = /^(['"`][^'"`\n]{0,60}['"`]|-?\d[\d.]*|true|false)\s*[;\n]/.exec(value)?.[1];
    const signature = annotation ? `${name}: ${annotation}` : literal ? `${name} = ${literal}` : name;
    return { name, kind: 'value', signature, summary };
  }
  return undefined;
}

/**
 * The text of a string constant as the module builds it: a quoted string, or a template whose only substitutions
 * are other string constants of the same file. Undefined when it is anything else.
 */
export function stringConstant(path: string, name: string): string | undefined {
  const src = kit().source(path);
  const match = new RegExp(`\\bconst\\s+${name}\\b[^=]*=\\s*`).exec(src);
  if (!match) return undefined;
  const at = match.index + match[0].length;
  const quote = src[at];
  if (quote === undefined || !QUOTES.has(quote)) return undefined;
  const body = src.slice(at + 1, skipString(src, at) - 1);
  if (quote !== '`') return body.replace(/\\(.)/g, '$1');
  let ok = true;
  const text = body.replace(/\$\{(\w+)\}/g, (_, inner: string) => {
    const value = stringConstant(path, inner);
    if (value === undefined) ok = false;
    return value ?? '';
  });
  return ok && !text.includes('${') ? text : undefined;
}

/**
 * What a stylesheet of the kit gives a property first, in words: `width: 288px` reads "288 px" and `--cz-loop: 1.4s`
 * "1.4 seconds". Pages that state a size or a time take it from here, so they follow the stylesheet.
 */
export function styleValue(path: string, property: string): string {
  const value = new RegExp(`(?:^|[\\s;{])${property}:\\s*([^;]+);`).exec(kit().source(path))?.[1]?.trim();
  if (!value) throw new Error(`${path} gives ${property} no value.`);
  return value.replace(/^([\d.]+)(px|ms|s)$/, (_, number: string, unit: string) =>
    unit === 's' ? `${number} seconds` : `${number} ${unit}`,
  );
}

/** A name declared in a file, exported or not. */
export function declared(path: string, name: string): ExportDoc | undefined {
  const src = kit().source(path);
  const pattern = new RegExp(
    `^(export\\s+)?((?:declare\\s+)?(?:async\\s+function|function|abstract\\s+class|class|interface|type|const|let)\\s+${name}\\b)`,
    'm',
  );
  const match = pattern.exec(src);
  if (!match) return undefined;
  return declaration(src, match.index + (match[1]?.length ?? 0), match.index);
}

const resolve = (from: string, specifier: string): string => posix.join(dirname(from), specifier);

/** Everything a module exports, in source order, with re-exports followed to their declarations. */
export function exportsOf(path: string): ExportDoc[] {
  const src = kit().source(path);
  const out: ExportDoc[] = [];
  const add = (doc: ExportDoc | undefined, as?: string): void => {
    if (doc && !out.some((each) => each.name === (as ?? doc.name))) {
      out.push(as && as !== doc.name ? { ...doc, name: as, signature: doc.signature.replace(doc.name, as) } : doc);
    }
  };
  for (const match of src.matchAll(/^export\s+(?:declare\s+)?(?!default\b)/gm)) {
    const at = match.index + match[0].length;
    const rest = src.slice(at);
    const star = /^\*\s+from\s+['"]([^'"]+)['"]/.exec(rest);
    if (star) {
      for (const doc of exportsOf(resolve(path, star[1] as string))) add(doc);
      continue;
    }
    const list = /^(?:type\s+)?\{([^}]*)\}(?:\s*from\s*['"]([^'"]+)['"])?/.exec(rest);
    if (list) {
      const from = list[2] ? resolve(path, list[2]) : path;
      for (const entry of (list[1] ?? '').split(',')) {
        const [name, as] = entry
          .replace(/^\s*type\s+/, '')
          .split(/\s+as\s+/)
          .map((part) => part.trim());
        if (name) add(declared(from, name), as);
      }
      continue;
    }
    add(declaration(src, at, match.index));
  }
  return out;
}

const KINDS: readonly (readonly [ExportKind, string])[] = [
  ['function', 'Functions'],
  ['class', 'Classes'],
  ['value', 'Values'],
];

const code = (text: string): string => {
  const ticks = '`'.repeat(Math.max(0, ...[...text.matchAll(/`+/g)].map((run) => run[0].length)) + 1);
  const pad = text.startsWith('`') || text.endsWith('`') ? ' ' : '';
  return `${ticks}${pad}${text}${pad}${ticks}`;
};
const cell = (text: string): string => text.replace(/\|/g, '\\|');

/** A module's exports as Markdown: functions, classes and values in tables, then its types. */
export function exportsMarkdown(path: string): string {
  const docs = exportsOf(path);
  const parts: string[] = [];
  for (const [kind, title] of KINDS) {
    const rows = docs.filter((doc) => doc.kind === kind);
    if (rows.length === 0) continue;
    parts.push(
      `### ${title}`,
      [
        `| ${kind === 'value' ? 'Value' : 'Signature'} | What it does |`,
        '| --- | --- |',
        ...rows.map((doc) => `| ${cell(code(doc.signature))} | ${cell(doc.summary)} |`),
      ].join('\n'),
    );
  }
  const types = docs.filter((doc) => doc.kind === 'interface' || doc.kind === 'type');
  if (types.length > 0) {
    parts.push(
      '### Types',
      types
        .map((doc) => {
          const shape =
            doc.kind === 'interface'
              ? (doc.members ?? []).map(code).join(', ') || code(doc.signature)
              : code(doc.signature.length > 160 ? `type ${doc.name}` : doc.signature);
          const what = doc.kind === 'interface' ? `Members: ${shape}.` : shape;
          return `- ${code(doc.name)}: ${doc.summary ? `${doc.summary} ` : ''}${what}`;
        })
        .join('\n'),
    );
  }
  return parts.join('\n\n');
}

/** The modules a library item offers: its index when it has one, else each of its code files. */
export function modulesOf(item: KitItem): { path: string; framework?: string | undefined }[] {
  const code = item.files.filter((file) => /\.tsx?$/.test(file.path));
  const index = code.find((file) => /\/index\.tsx?$/.test(file.path));
  return index ? [index] : code;
}

/** How a module is imported: extensionless with a bundler, with its .js file in a plain page. */
export function importPaths(path: string): { bundled: string; plain: string } {
  const bare = path.replace(/\.tsx?$/, '');
  return {
    bundled: `./crumza/${bare.replace(/\/index$/, '')}`,
    plain: `./crumza/${bare}.js`,
  };
}
