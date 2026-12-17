/**
 * The docs as Markdown, for coding agents. One renderer, from the same data as the pages: the CLI's build writes each
 * component's docs into its registry item, where `npx crumza view` prints them, and the site's build puts them all in
 * llms-full.txt. Plain Node runs it: it reads nothing but the docs data and the icons' own files.
 */
import { url } from '../site.ts';
import { htmlName, reactName } from './icons/assets.ts';
import { iconExamples } from './icons/examples.ts';
import { ICON_ACCESSIBILITY, ICON_HTML, ICON_PROPERTIES, ICON_PROPS } from './icons/shared.ts';
import { dedent } from './render.ts';
import type { ComponentDoc, Example, IconDoc, Prop } from './types.ts';

const ENTITIES: Readonly<Record<string, string>> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const decode = (text: string): string =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (!name.startsWith('#')) return ENTITIES[name.toLowerCase()] ?? whole;
    const point = /^#x/i.test(name) ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
    return String.fromCodePoint(point);
  });

/** Text without its tags, entities decoded. */
const plain = (html: string): string => decode(html.replace(/<[^>]+>/g, ''));

/** Code as a Markdown span, fenced by more backticks than it holds in a row. */
const span = (code: string): string => {
  const ticks = '`'.repeat(Math.max(0, ...[...code.matchAll(/`+/g)].map((run) => run[0].length)) + 1);
  const pad = code.startsWith('`') || code.endsWith('`') ? ' ' : '';
  return `${ticks}${pad}${code}${pad}${ticks}`;
};

// <code> spans and links; any other tag is dropped and keeps its text.
const TAG = /<code>([\s\S]*?)<\/code>|<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>|<[^>]+>/g;

/** The docs data's inline HTML as Markdown: code in backticks, links absolute, other tags dropped, entities decoded. */
export function inline(html: string): string {
  let out = '';
  let at = 0;
  for (const match of html.matchAll(TAG)) {
    const [whole, code, href, label] = match;
    out += decode(html.slice(at, match.index));
    if (code !== undefined) out += span(plain(code));
    else if (href !== undefined) out += `[${inline(label ?? '')}](${url(decode(href))})`;
    at = match.index + whole.length;
  }
  return out + decode(html.slice(at));
}

/** A fenced code block, its fence longer than any run of backticks inside. */
const fence = (code: string, lang: string): string => {
  const ticks = '`'.repeat(Math.max(2, ...[...code.matchAll(/`{3,}/g)].map((run) => run[0].length)) + 1);
  return `${ticks}${lang}\n${code}\n${ticks}`;
};

const cell = (text: string): string => text.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|');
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

// Keys, accessibility and notes come along while they stay short, so the registry stays a sane size.
const SHORT = 2500;

/** A section with its heading, or nothing when it is empty, or long when it should be short. */
const section = (title: string, body: string, short = false): string[] =>
  body && !(short && body.length > SHORT) ? [`## ${title}`, body] : [];

/** An example's code, in HTML and in React. */
const exampleMarkdown = (example: Example): string[] => [
  ...(example.description ? [inline(example.description)] : []),
  fence(dedent(example.html), 'html'),
  fence(dedent(example.react), 'tsx'),
];

/**
 * One component's docs: its name and summary, the command that adds it, the lead example in HTML and React, its props
 * beside their HTML attributes, its events and functions in plain HTML, then its keys, accessibility and notes.
 */
export function componentMarkdown(doc: ComponentDoc): string {
  const [lead] = doc.examples;
  return [
    `# ${doc.name}`,
    inline(doc.summary),
    fence(`npx crumza add ${(doc.items ?? [doc.slug]).join(' ')}`, 'sh'),
    ...section('Example', lead ? exampleMarkdown(lead).join('\n\n') : ''),
    ...section('Props', doc.props?.length ? propsTable(doc.props) : ''),
    ...section('In plain HTML', list(doc.html ?? [])),
    ...section(
      'Keyboard',
      doc.keyboard?.length
        ? table(
            ['Key', 'What it does'],
            doc.keyboard.map(([keys, action]) => [plain(keys), inline(action)]),
          )
        : '',
      true,
    ),
    ...section('Accessibility', list(doc.accessibility ?? []), true),
    ...section('Notes', (doc.notes ?? []).map(inline).join('\n\n'), true),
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
    `${designs} animated icons, each plain SVG moved by CSS in a line and a fill style, for React and plain HTML. Each of the ${icons.length} icons is an item with all its designs, such as \`icon-${sample.slug}\`, and brings this one, \`icon\`, with what every icon shares: the drawing, the two styles, and \`play()\` for plain HTML.`,
    fence(`npx crumza add icon-${sample.slug}`, 'sh'),
    `\`npx crumza list\` shows them all under Icons. In React, each design is a component from the icon's file, such as ${series(names)} from \`icons/${sample.slug}\`. In plain HTML, the markup is the whole icon: with its stylesheet it plays on a hover or in a loop, with no script.`,
    ...section('Example', example ? exampleMarkdown(example).join('\n\n') : ''),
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

/** An icon item's one line: its React components, and where the docs every icon shares are. */
const iconLine = (doc: IconDoc): string =>
  `${series(doc.designs.map((design) => span(reactName(doc, design))))} in React. How to use an icon: \`npx crumza view icon\`.`;

/**
 * Each registry item's docs, by name. A component page documents the items it names, and an item two pages share gets
 * both; the `icon` item gets the docs every icon shares, and each icon a line that points there.
 */
export function itemDocs(components: readonly ComponentDoc[], icons: readonly IconDoc[]): Map<string, string> {
  const docs = new Map<string, string>();
  for (const doc of components) {
    const text = componentMarkdown(doc);
    for (const item of doc.items ?? [doc.slug]) {
      const before = docs.get(item);
      docs.set(item, before ? `${before}\n\n${text}` : text);
    }
  }
  if (icons.length > 0) docs.set('icon', iconMarkdown(icons));
  for (const doc of icons) docs.set(`icon-${doc.slug}`, iconLine(doc));
  return docs;
}
