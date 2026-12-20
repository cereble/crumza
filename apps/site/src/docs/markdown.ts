/**
 * The docs as Markdown, for coding agents. One renderer, from the same data as the pages: the CLI's build writes each
 * item's docs into its registry item, where `npx crumza view` and the MCP server print them, and the site's build puts
 * them in llms-full.txt. Plain Node runs it: it reads the docs data, the icons' own files and the kit's sources.
 */
import { url } from '../site.ts';
import { htmlName, reactName } from './icons/assets.ts';
import { iconExamples } from './icons/examples.ts';
import { ICON_ACCESSIBILITY, ICON_HTML, ICON_PROPERTIES, ICON_PROPS, iconNotes } from './icons/shared.ts';
import { addItems, kit } from './kit.ts';
import { exportsMarkdown, importPaths, modulesOf, stringConstant } from './reference.ts';
import { dedent } from './render.ts';
import { coreMarkdown } from './tokens.ts';
import type { ComponentDoc, Example, Guide, IconDoc, Prop } from './types.ts';

const ENTITIES: Readonly<Record<string, string>> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const decode = (text: string): string =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (!name.startsWith('#')) return ENTITIES[name.toLowerCase()] ?? whole;
    const point = /^#x/i.test(name) ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
    return String.fromCodePoint(point);
  });

/** Text without its tags, entities decoded. */
const plain = (html: string): string => decode(html.replace(/<[^>]+>/g, ''));

/**
 * Decoded text made safe for Markdown: a `<` that was `&lt;` in the HTML must stay text, never become a tag or an
 * autolink such as `<ada@example.com>`, and an `&` must not start an entity again.
 */
const text = (html: string): string =>
  decode(html)
    .replace(/\\/g, '\\\\')
    .replace(/</g, '\\<')
    .replace(/&(?=#?\w+;)/g, '\\&');

/** Code as a Markdown span, fenced by more backticks than it holds in a row. */
const span = (code: string): string => {
  const ticks = '`'.repeat(Math.max(0, ...[...code.matchAll(/`+/g)].map((run) => run[0].length)) + 1);
  const pad = code.startsWith('`') || code.endsWith('`') ? ' ' : '';
  return `${ticks}${pad}${code}${pad}${ticks}`;
};

// <code> spans and links; any other tag is dropped and keeps its text.
const TAG = /<code>([\s\S]*?)<\/code>|<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>|<[^>]+>/g;

/** The docs data's inline HTML as Markdown: code in backticks, links absolute, other tags dropped, text escaped. */
export function inline(html: string): string {
  let out = '';
  let at = 0;
  for (const match of html.matchAll(TAG)) {
    const [whole, code, href, label] = match;
    out += text(html.slice(at, match.index));
    if (code !== undefined) out += span(plain(code));
    else if (href !== undefined) out += `[${inline(label ?? '')}](${url(decode(href))})`;
    at = match.index + whole.length;
  }
  return (out + text(html.slice(at))).replace(/\s+/g, ' ').trim();
}

/** A fenced code block, its fence longer than any run of backticks inside. */
const fence = (code: string, lang: string): string => {
  const ticks = '`'.repeat(Math.max(2, ...[...code.matchAll(/`{3,}/g)].map((run) => run[0].length)) + 1);
  return `${ticks}${lang}\n${code}\n${ticks}`;
};

const cell = (value: string): string => value.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|');
const row = (cells: readonly string[]): string => `| ${cells.map(cell).join(' | ')} |`;
const table = (head: readonly string[], rows: readonly (readonly string[])[]): string =>
  [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n');

const list = (items: readonly string[]): string => items.map((item) => `- ${inline(item)}`).join('\n');

/** Names in a sentence: "a", "a and b", "a, b and c". */
const series = (names: readonly string[]): string =>
  names.length < 2 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;

/** The React props beside their HTML attributes. A column shows only when some prop fills it. */
function propsTable(props: readonly Prop[]): string {
  const columns: [string, (prop: Prop) => string][] = [['Prop', (prop) => span(plain(prop.name))]];
  if (props.some((prop) => prop.html)) columns.push(['In HTML', (prop) => (prop.html ? span(plain(prop.html)) : '')]);
  columns.push(['Values', (prop) => inline(prop.values)]);
  if (props.some((prop) => prop.fallback)) {
    columns.push(['Default', (prop) => (prop.fallback ? span(plain(prop.fallback)) : '')]);
  }
  if (props.some((prop) => prop.description)) columns.push(['Description', (prop) => inline(prop.description ?? '')]);
  return table(
    columns.map(([head]) => head),
    props.map((prop) => columns.map(([, value]) => value(prop))),
  );
}

/** A section with its heading, or nothing when it is empty. */
const section = (title: string, body: string): string[] => (body ? [`## ${title}`, body] : []);

/** An example under its title, the lead one Basic, with its code in HTML and in React. */
const exampleMarkdown = (example: Example, i: number): string[] => [
  `### ${example.title ? plain(example.title) : i === 0 ? 'Basic' : `Example ${i + 1}`}`,
  ...(example.description ? [inline(example.description)] : []),
  fence(dedent(example.code ?? example.html), 'html'),
  fence(dedent(example.react), 'tsx'),
];

/**
 * The command that adds what a page's examples use, so every example works after it: the page's own items, then any
 * other item an example's classes or imports need that those do not bring.
 */
export function addLine(named: readonly string[], examples: readonly Example[]): string {
  return `npx crumza add ${addItems(named, examples).join(' ')}`;
}

/** Whether a page's items wire themselves in plain HTML, through `enhance()`. */
const hasBehaviour = (names: readonly string[]): boolean =>
  names.some((name) =>
    (kit().items.get(name)?.files ?? []).some(
      (file) => file.framework === 'html' && /export const behavior\b/.test(kit().source(file.path)),
    ),
  );

/** The line every plain HTML page with a behaviour needs, first in the page's plain HTML section. */
const ENHANCE =
  "Call <code>enhance()</code> once when the page starts: <code>import { enhance } from './crumza/enhance.js'; enhance();</code>. It wires every part on the page, and parts added later. The CLI writes <code>enhance.js</code> into your Crumza folder (<code>enhance.ts</code> in a TypeScript project, imported as <code>./crumza/enhance</code> through a bundler); the path is relative to your script, and <code>npx crumza init</code> prints the line for your entry file.";

/**
 * One component's docs: its name and summary, the command that adds it, every example in HTML and React, its props
 * beside their HTML attributes, its events and functions in plain HTML, then its keys, accessibility, notes and
 * common mistakes.
 */
export function componentMarkdown(doc: ComponentDoc): string {
  const named = doc.items ?? [doc.slug];
  const html = doc.html ?? [];
  return [
    `# ${doc.name}`,
    inline(doc.summary),
    fence(addLine(named, doc.examples), 'sh'),
    ...section('Examples', doc.examples.flatMap(exampleMarkdown).join('\n\n')),
    ...section('Props', doc.props?.length ? propsTable(doc.props) : ''),
    ...section('In plain HTML', list(hasBehaviour(named) ? [ENHANCE, ...html] : html)),
    ...section(
      'Keyboard',
      doc.keyboard?.length
        ? table(
            ['Key', 'What it does'],
            doc.keyboard.map(([keys, action]) => [plain(keys), inline(action)]),
          )
        : '',
    ),
    ...section('Accessibility', list(doc.accessibility ?? [])),
    ...section('Notes', (doc.notes ?? []).map(inline).join('\n\n')),
    ...section('Common mistakes', list(doc.mistakes ?? [])),
    `Live examples: ${url(`/docs/components/${doc.slug}/`)}`,
  ].join('\n\n');
}

/**
 * The docs of the `icon` item, which every animated icon brings: how to add an icon, use it in React and in plain HTML,
 * its props and the properties it reads. Shown with the bell, in a button.
 */
export function iconMarkdown(icons: readonly IconDoc[]): string {
  const sample = icons.find((doc) => doc.slug === 'bell') ?? icons[0];
  if (!sample) return '';
  const designs = icons.reduce((sum, doc) => sum + doc.designs.length, 0);
  const names = sample.designs.map((design) => span(reactName(sample, design)));
  const example = iconExamples(sample).find((each) => each.title === 'In a button');
  return [
    '# Animated icons',
    `${designs} animated icons, each plain SVG moved by CSS in line and solid styles, for React and plain HTML. Each of the ${icons.length} icons is an item with all its designs, such as \`icon-${sample.slug}\`, and brings this one, \`icon\`, with what every icon shares: the drawing, the two styles, and \`play()\` for plain HTML.`,
    fence(addLine([`icon-${sample.slug}`], example ? [example] : []), 'sh'),
    `\`npx crumza list --kind icons\` lists them all, and \`npx crumza add --icons\` adds every one. In React, each design is a component from the icon's file, such as ${series(names)} from \`./crumza/icons/${sample.slug}\`. In plain HTML, the markup is the whole icon: with its stylesheet it plays on a hover or in a loop, with no script.`,
    ...section('Examples', example ? exampleMarkdown(example, 0).join('\n\n') : ''),
    ...section('Props', propsTable(ICON_PROPS)),
    ...section(
      'Custom properties',
      table(
        ['Property', 'What it does', 'Default'],
        ICON_PROPERTIES.map(([name, what, fallback]) => [span(name), inline(what), inline(fallback)]),
      ),
    ),
    ...section(
      'In plain HTML',
      list([
        `Each design's markup is a string in the icon's file, such as ${series(sample.designs.map((design) => `<code>${htmlName(sample, design)}</code>`))} in <code>icons/${sample.slug}</code>: copy it into the page, or put it there from a script.`,
        ...ICON_HTML,
      ]),
    ),
    ...section('Accessibility', list(ICON_ACCESSIBILITY)),
    `Every icon, live: ${url('/docs/icons/')}`,
  ].join('\n\n');
}

/** An icon item's docs: its React components, where the docs every icon shares are, and its notes. */
const iconLine = (doc: IconDoc): string =>
  [
    `${series(doc.designs.map((design) => span(reactName(doc, design))))} in React, and the markup ${series(doc.designs.map((design) => span(htmlName(doc, design))))} for plain HTML, from \`./crumza/icons/${doc.slug}\`. How to use an icon: \`npx crumza view icon\`.`,
    ...iconNotes(doc).map(inline),
  ].join('\n\n');

/** Where a library's frameworks differ, the words for one file. */
const FOR: Readonly<Record<string, string>> = { react: 'React projects only.', html: 'Plain HTML projects only.' };

/** What each library item is for, beyond its one-line description: when to reach for it. */
const LIBRARY_NOTES: Readonly<Record<string, readonly string[]>> = {
  motion: [
    'The springs and moves the components run, for your own parts too. Every move lands at once under reduced motion (the system setting or `data-motion="reduce"`) and after a key press.',
  ],
  theme: [
    "Light and dark mode and the corner style for the whole page, remembered across visits. Put `themeScript` in an inline `<script>` in the page's `<head>`, before the stylesheets, so the remembered mode is set before the first paint and the page never flashes the wrong theme. In React, render it with `dangerouslySetInnerHTML` and put `suppressHydrationWarning` on `<html>`, whose attributes the script changes. In plain HTML, paste it as it is:",
    fence(`<script>${stringConstant('lib/theme.ts', 'themeScript') ?? ''}</script>`, 'html'),
  ],
  brand: [
    'The brand recipe as a script: the same colours the stylesheet works out in the browser from `--cz-brand-*`, as numbers, for a canvas, a chart, a check of a brand guideline, or anything that is not a web page. A page does not need it: set `--cz-brand-primary` in `theme.css`.',
  ],
  dom: [
    'What the behaviours share: events, anchoring, placement and scrolling helpers. In plain HTML projects it also holds `lib/enhance`, which the `enhance()` the CLI writes into your Crumza folder calls; call that `enhance()`, not `enhanceWith()`.',
  ],
  react: [
    "The hooks and helpers the React components share, for your own components too. `lib/cx` holds `cx` alone, with no hook, so a component that only draws markup can import it without `'use client'`.",
  ],
};

/** A library item's docs: what it is for, how to import it, and every export, read from its source. */
export function libraryMarkdown(name: string): string {
  const item = kit().items.get(name);
  if (!item) return '';
  const modules = modulesOf(item);
  const parts = [
    `# ${item.title ?? name}`,
    item.description ?? '',
    fence(`npx crumza add ${name}`, 'sh'),
    ...(LIBRARY_NOTES[name] ?? []),
  ];
  for (const module of modules) {
    const { bundled, plain: file } = importPaths(module.path);
    const sample = /\/index\.tsx?$/.test(module.path) ? bundled.split('/').slice(-2).join('/') : bundled.slice(9);
    parts.push(
      `## \`${sample}\``,
      [
        module.framework ? FOR[module.framework] : '',
        `Import from \`${bundled}\` with a bundler or TypeScript, or from \`${file}\` in a plain HTML page that loads scripts as modules without a bundler.`,
      ]
        .filter(Boolean)
        .join(' '),
      exportsMarkdown(module.path),
    );
  }
  return parts.filter(Boolean).join('\n\n');
}

// Blocks of the guides' HTML, read into a small tree so each kind of block becomes its Markdown.

interface HtmlNode {
  readonly tag: string;
  readonly attrs: string;
  readonly children: (HtmlNode | string)[];
  /** The HTML inside the element, as written. */
  inner: string;
}

const VOID = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

/** A forgiving HTML reader: enough for the docs' own markup, which the site's build already renders. */
function parse(html: string): HtmlNode {
  const root: HtmlNode = { tag: '', attrs: '', children: [], inner: html };
  const stack: { node: HtmlNode; start: number }[] = [{ node: root, start: 0 }];
  const top = (): { node: HtmlNode; start: number } => stack[stack.length - 1] as { node: HtmlNode; start: number };
  const pattern = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|[^<]+|</g;
  for (const match of html.matchAll(pattern)) {
    const [whole, closing, tag, attrs] = match;
    if (whole.startsWith('<!--')) continue;
    if (tag === undefined) {
      top().node.children.push(whole);
      continue;
    }
    const name = tag.toLowerCase();
    if (closing) {
      const at = stack.findLastIndex((entry) => entry.node.tag === name);
      if (at <= 0) continue;
      while (stack.length > at) {
        const entry = stack.pop() as { node: HtmlNode; start: number };
        entry.node.inner = html.slice(entry.start, match.index);
      }
      continue;
    }
    const node: HtmlNode = { tag: name, attrs: attrs ?? '', children: [], inner: '' };
    top().node.children.push(node);
    if (!VOID.has(name) && !(attrs ?? '').trimEnd().endsWith('/')) {
      stack.push({ node, start: match.index + whole.length });
    }
  }
  return root;
}

const attr = (node: HtmlNode, name: string): string | undefined =>
  new RegExp(`\\s${name}(?:="([^"]*)")?(?=\\s|/|$)`).exec(node.attrs)?.[1] ??
  (new RegExp(`\\s${name}(?=[\\s/=]|$)`).test(node.attrs) ? '' : undefined);
const hasClass = (node: HtmlNode, name: string): boolean => (attr(node, 'class') ?? '').split(/\s+/).includes(name);
const elements = (node: HtmlNode, tag: string): HtmlNode[] =>
  node.children.flatMap((child) =>
    typeof child === 'string' ? [] : child.tag === tag ? [child] : elements(child, tag),
  );

// Parts of the pages that are for people with a pointer: live demos' controls, copy buttons, framework switches.
const SKIP = new Set(['button', 'input', 'select', 'textarea', 'svg', 'label', 'script', 'style', 'template', 'img']);

/**
 * The guides' block HTML as Markdown blocks. Loose text counts only at the top of a section: inside other elements it
 * is a live demo's, such as a sample card's names.
 */
function blocks(node: HtmlNode, nested = false): string[] {
  const out: string[] = [];
  for (const child of node.children) {
    if (typeof child === 'string') {
      if (child.trim() && !nested) out.push(inline(child));
      continue;
    }
    if (SKIP.has(child.tag)) continue;
    // A command shows once, in npm's words; the other package managers' panels are the same lines.
    if (attr(child, 'data-pm') !== undefined && attr(child, 'data-pm') !== 'npm') continue;
    switch (child.tag) {
      case 'pre':
        out.push(fence(dedent(plain(child.inner)), attr(child, 'data-lang') ?? ''));
        break;
      case 'p':
        if (hasClass(child, 'docs-code-label')) out.push(`${span(plain(child.inner))}:`);
        else if (plain(child.inner).trim()) out.push(inline(child.inner));
        break;
      case 'ul':
      case 'ol':
        out.push(
          elements(child, 'li')
            .map((item, i) => `${child.tag === 'ol' ? `${i + 1}.` : '-'} ${inline(item.inner)}`)
            .join('\n'),
        );
        break;
      case 'table': {
        const head = elements(child, 'th').map((each) => inline(each.inner));
        const rows = elements(child, 'tr')
          .map((tr) => elements(tr, 'td').map((each) => inline(each.inner)))
          .filter((cells) => cells.length > 0);
        out.push(table(head.length > 0 ? head : (rows[0] ?? []).map(() => ''), rows));
        break;
      }
      case 'h2':
      case 'h3':
      case 'h4':
        out.push(`### ${inline(child.inner)}`);
        break;
      default:
        if (hasClass(child, 'docs-note')) {
          out.push(
            blocks(child, true)
              .join('\n\n')
              .split('\n')
              .map((line) => (line ? `> ${line}` : '>'))
              .join('\n'),
          );
        } else out.push(...blocks(child, true));
    }
  }
  return out.filter(Boolean);
}

/** HTML blocks, as the guides write them, in Markdown. */
export const htmlMarkdown = (html: string): string => blocks(parse(html)).join('\n\n');

/** A guide in Markdown: its title, its summary and each section under its own heading. */
export function guideMarkdown(guide: Guide): string {
  return [
    `# ${guide.title}`,
    inline(guide.summary),
    ...guide.sections.flatMap((each) => section(plain(each.title), htmlMarkdown(each.body))),
    `On the site: ${url(guide.slug === 'introduction' ? '/docs/' : `/docs/${guide.slug}/`)}`,
  ].join('\n\n');
}

/** A guide's item, for the registry build: `npx crumza view guide-theming` prints its docs. */
export interface GuideItem {
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly docs: string;
}

/** Every guide as an item of type `guide`, named `guide-<slug>`, holding its docs and no files. */
export function guideItems(guides: readonly Guide[]): GuideItem[] {
  return guides.map((guide) => ({
    name: `guide-${guide.slug}`,
    title: guide.title,
    description: plain(guide.summary),
    docs: guideMarkdown(guide),
  }));
}

/**
 * Other names agents reach for: each component page's slug that is not an item (`text-field` for `field`), and each
 * guide's bare slug where no item has that name (`theming` for `guide-theming`).
 */
export function itemAliases(components: readonly ComponentDoc[], guides: readonly Guide[]): Record<string, string> {
  const names = new Set([...kit().items.keys(), ...guides.map((guide) => `guide-${guide.slug}`)]);
  const aliases: Record<string, string> = {};
  for (const doc of components) {
    const [first] = doc.items ?? [doc.slug];
    if (!names.has(doc.slug) && first && names.has(first)) aliases[doc.slug] = first;
  }
  for (const guide of guides) {
    if (!names.has(guide.slug) && !(guide.slug in aliases)) aliases[guide.slug] = `guide-${guide.slug}`;
  }
  return aliases;
}

/** The library items, each with its reference written from its source. */
const LIBRARIES = ['motion', 'theme', 'brand', 'dom', 'react'] as const;

/**
 * Each registry item's docs, by name. A component page documents the items it names, and an item two pages share gets
 * both; the libraries and the core get references written from their sources; the `icon` item gets the docs every
 * icon shares, and each icon a line that points there.
 */
export function itemDocs(components: readonly ComponentDoc[], icons: readonly IconDoc[]): Map<string, string> {
  const docs = new Map<string, string>();
  for (const doc of components) {
    const markdown = componentMarkdown(doc);
    for (const item of doc.items ?? [doc.slug]) {
      const before = docs.get(item);
      docs.set(item, before ? `${before}\n\n${markdown}` : markdown);
    }
  }
  for (const name of LIBRARIES) if (kit().items.has(name)) docs.set(name, libraryMarkdown(name));
  if (kit().items.has('core')) docs.set('core', coreMarkdown());
  if (icons.length > 0) docs.set('icon', iconMarkdown(icons));
  for (const doc of icons) docs.set(`icon-${doc.slug}`, iconLine(doc));
  return docs;
}
