import { readFileSync } from 'node:fs';
import { desktopPart, desktopParts } from '../desktop-parts.ts';
import { GITHUB, url } from '../site.ts';
import { catalog } from './catalog.ts';
import { COMPONENT_GROUPS, COMPONENTS } from './components/index.ts';
import { GUIDES } from './guides/index.ts';
import { iconPages } from './icons/pages.ts';
import { componentHref, docsPage, guideHref } from './layout.ts';
import { componentMarkdown, guideMarkdown, inline } from './markdown.ts';
import { code, example, keyboardTable, list, propsTable, slugify } from './render.ts';
import type { ComponentDoc, Guide } from './types.ts';

/** A docs page ready for the site's layout: where it goes, its head, and its body. */
export interface DocsPage {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly (readonly [string, string])[];
  readonly body: string;
  /** Sources whose last commit dates the page, for the sitemap. */
  readonly sources: readonly string[];
  /** Stylesheets the page loads beyond the site's own. */
  readonly styles?: readonly string[];
  /** The page as Markdown, for coding agents: the build writes it beside the page as index.md. */
  readonly markdown?: string;
}

const strip = (html: string): string =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

function guidePage(guide: Guide): DocsPage {
  const path = guideHref(guide.slug);
  const toc = guide.sections.map((section) => [slugify(section.title), section.title] as const);
  const content = guide.sections
    .map(
      (section, i) =>
        `<section class="docs-section"><h2 class="docs-h2" id="${toc[i]?.[0]}">${section.title}</h2>\n${section.body}</section>`,
    )
    .join('\n');
  const crumbs =
    guide.slug === 'introduction'
      ? [['Docs', '/docs/'] as const]
      : [['Docs', '/docs/'] as const, [guide.title, path] as const];
  return {
    path,
    title: guide.slug === 'introduction' ? 'Docs' : guide.title,
    description: strip(guide.summary),
    crumbs,
    body: docsPage({ path, title: guide.title, summary: guide.summary, content, toc }),
    sources: [`apps/site/src/docs/guides/${guide.slug}.ts`],
    markdown: guideMarkdown(guide),
  };
}

// The registry, for the files each item brings, so a page can link to its source.
const registry = JSON.parse(
  readFileSync(new URL('../../../../packages/ui/registry.json', import.meta.url), 'utf8'),
) as { items: { name: string; files: (string | { path: string })[] }[] };

const filesOf = (items: readonly string[]): string[] =>
  items.flatMap(
    (name) =>
      registry.items
        .find((item) => item.name === name)
        ?.files.map((file) => (typeof file === 'string' ? file : file.path)) ?? [],
  );

/** What plain HTML needs beyond the markup: enhance(), a script of its own, or nothing at all. */
function htmlNeeds(items: readonly string[]): string {
  const scripts = filesOf(items).filter((path) => path.endsWith('.ts'));
  if (scripts.length === 0) return 'In plain HTML it is CSS alone: the markup needs no script.';
  const wired = scripts.some((path) =>
    /^export const behavior\b/m.test(
      readFileSync(new URL(`../../../../packages/ui/src/${path}`, import.meta.url), 'utf8'),
    ),
  );
  return wired
    ? 'In plain HTML, <code>enhance()</code> wires it.'
    : 'In plain HTML its script is yours to call: see In plain HTML below.';
}

/** Links to the component's own files in the repository. */
function sources(items: readonly string[]): string {
  const own = filesOf(items).filter((path) => path.startsWith('components/'));
  if (own.length === 0) return '';
  return `<p>The files this page installs, on GitHub: ${own
    .map((path) => `<a href="${GITHUB}/blob/main/packages/ui/src/${path}">${path.replace('components/', '')}</a>`)
    .join(', ')}.</p>`;
}

function componentPage(doc: ComponentDoc): DocsPage {
  const path = componentHref(doc.slug);
  const [lead, ...rest] = doc.examples;
  const items = doc.items ?? [doc.slug];
  const sections: [string, string, string][] = [];
  const add = (title: string, body: string): void => {
    sections.push([slugify(title), title, body]);
  };
  // A desktop part has no React component of its own: its behaviour serves both, and the playground shows it at work.
  const desktop = desktopPart(doc.slug);
  const brings = desktop
    ? `the stylesheet and its behaviour. ${htmlNeeds(items)} In React, <code>useBehavior</code> wires the same behaviour to the element you render. See it at work in the <a href="${desktop.href}">desktop playground</a>.`
    : `the stylesheet, and the React component or the plain HTML files. ${htmlNeeds(items)}`;
  add(
    'Installation',
    `${code(`npx crumza add ${items.join(' ')}`, 'sh')}
<p>The CLI copies ${items.length > 1 ? 'them' : 'it'} into your Crumza folder with everything ${items.length > 1 ? 'they need' : 'it needs'}: ${brings}</p>`,
  );
  if (rest.length > 0) {
    add(
      'Examples',
      rest.map((item) => example(item, item.title ? `example-${slugify(item.title)}` : undefined)).join('\n'),
    );
  }
  if (doc.props && doc.props.length > 0) {
    add(
      'API reference',
      `<p>Props for the React component, beside the attribute that does the same in plain HTML.</p>\n${propsTable(doc.props)}`,
    );
  }
  if (doc.html && doc.html.length > 0) add('In plain HTML', list(doc.html));
  if (doc.keyboard && doc.keyboard.length > 0) add('Keyboard', keyboardTable(doc.keyboard));
  if (doc.accessibility && doc.accessibility.length > 0) add('Accessibility', list(doc.accessibility));
  if (doc.notes && doc.notes.length > 0) add('Notes', doc.notes.map((paragraph) => `<p>${paragraph}</p>`).join('\n'));
  const source = sources(items);
  if (source) add('Source', source);
  const toc = sections.map(([id, title]) => [id, title] as const);
  const content = [
    lead ? `<div class="docs-lead">${example(lead, undefined, '/docs/components/')}</div>` : '',
    ...sections.map(
      ([id, title, body]) =>
        `<section class="docs-section"><h2 class="docs-h2" id="${id}">${title}</h2>\n${body}</section>`,
    ),
  ].join('\n');
  const crumbs = [
    ['Docs', '/docs/'],
    ['Components', '/docs/components/'],
    [doc.name, path],
  ] as const;
  return {
    path,
    title: `${doc.name} component for React and HTML`,
    description: strip(doc.summary),
    crumbs,
    body: docsPage({ path, title: doc.name, summary: doc.summary, content, toc }),
    sources: [`apps/site/src/docs/components/${doc.slug}.ts`],
    markdown: componentMarkdown(doc),
  };
}

/** All components, group by group, each with its one-line summary. */
function indexPage(): DocsPage {
  const path = '/docs/components/';
  const crumbs = [
    ['Docs', '/docs/'],
    ['Components', path],
  ] as const;
  const summary = 'Explore components for React and plain HTML and try desktop controls in five interactive apps.';
  return {
    path,
    title: 'Components',
    description: summary,
    crumbs,
    body: catalog(),
    sources: ['apps/site/src/docs/catalog.ts', 'apps/site/src/docs/components/index.ts'],
    // Every component by group, each linked to its own Markdown copy, then which of them are desktop parts.
    markdown: [
      '# Components',
      summary,
      ...COMPONENT_GROUPS.flatMap((group) => [
        `## ${group}`,
        COMPONENTS.filter((doc) => doc.group === group)
          .map((doc) => `- [${doc.name}](${url(`${componentHref(doc.slug)}index.md`)}): ${inline(doc.summary)}`)
          .join('\n'),
      ]),
      '## Desktop parts',
      'These are plain HTML with a behaviour, listed in their groups above too. `enhance()` wires them in plain HTML, and `useBehavior` in React. Each is at work in the desktop playground.',
      desktopParts
        .map(
          (part) =>
            `- [${part.name}](${url(`${componentHref(part.slug)}index.md`)}), in the [playground](${url(part.href)}): ${inline(part.summary)}`,
        )
        .join('\n'),
    ].join('\n\n'),
  };
}

export function docsPages(): DocsPage[] {
  return [...GUIDES.map(guidePage), indexPage(), ...COMPONENTS.map(componentPage), ...iconPages()];
}
