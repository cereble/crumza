import { desktopParts } from '../desktop-parts.ts';
import { COMPONENT_GROUPS, COMPONENTS } from './components/index.ts';
import { GUIDES } from './guides/index.ts';
import { ICON_GROUPS, ICONS, iconGroupLabel } from './icons/index.ts';
import { svg } from './icons.ts';
import { icon, wrappable } from './render.ts';

/** Every docs page in reading order: the guides, then the components group by group. */
export interface DocLink {
  readonly title: string;
  readonly href: string;
  readonly group: string;
  readonly summary: string;
  /** How its group is headed in the search, when another group there has the nav's own heading. */
  readonly searchGroup?: string;
}

export const guideHref = (slug: string): string => (slug === 'introduction' ? '/docs/' : `/docs/${slug}/`);
export const componentHref = (slug: string): string => `/docs/components/${slug}/`;
export const iconHref = (slug: string): string => `/docs/icons/${slug}/`;

/** The docs' own pages in reading order: the guides, then the components group by group. */
const DOC_LINKS: readonly DocLink[] = [
  ...GUIDES.map((guide) => ({
    title: guide.nav ?? guide.title,
    href: guideHref(guide.slug),
    group: 'Getting started',
    summary: guide.summary,
  })),
  {
    title: 'All components',
    href: '/docs/components/',
    group: 'Getting started',
    summary: 'Every component, by kind.',
  },
  {
    title: 'All icons',
    href: '/docs/icons/',
    group: 'Getting started',
    summary: 'Every animated icon, by kind.',
  },
  ...COMPONENT_GROUPS.flatMap((group) =>
    COMPONENTS.filter((doc) => doc.group === group).map((doc) => ({
      title: doc.name,
      href: componentHref(doc.slug),
      group,
      summary: doc.summary,
    })),
  ),
];

/** The icon pages, a section of their own: every icon, then each one group by group. */
const ICON_LINKS: readonly DocLink[] = [
  {
    title: 'All icons',
    href: '/docs/icons/',
    group: 'Icons',
    summary: 'Every animated icon, by kind.',
  },
  ...ICON_GROUPS.flatMap((group) =>
    ICONS.filter((doc) => doc.group === group).map((doc) => ({
      title: doc.name,
      href: iconHref(doc.slug),
      group,
      summary: doc.summary,
      searchGroup: iconGroupLabel(group),
    })),
  ),
];

/** Every page, for the search: the docs, the desktop parts in the playground, then the icons. */
export const LINKS: readonly DocLink[] = [
  ...DOC_LINKS,
  ...desktopParts.map((part) => ({ ...part, title: part.name })),
  ...ICON_LINKS,
];

const inIcons = (path: string): boolean => path.startsWith('/docs/icons/');

/** The pages a page sits among: an icon page among the icons, any other among the docs. */
const linksFor = (path: string): readonly DocLink[] => (inIcons(path) ? ICON_LINKS : DOC_LINKS);

const groupsOf = (
  links: readonly DocLink[],
  heading: (link: DocLink) => string = (link) => link.group,
): [string, DocLink[]][] => {
  const groups = new Map<string, DocLink[]>();
  for (const link of links) groups.set(heading(link), [...(groups.get(heading(link)) ?? []), link]);
  return [...groups];
};

/** The navigation of the page's section, the docs or the icons: in the side column, and moved into the phone's sheet. */
function navigation(path: string, label: string): string {
  return `<nav class="docs-nav" aria-label="${label}">
  ${groupsOf(linksFor(path))
    .map(
      ([group, links]) => `<div class="docs-nav-group">
    <p class="docs-nav-heading">${group}</p>
    ${links.map((link) => `<a class="docs-nav-link" href="${link.href}"${link.href === path ? ' aria-current="page"' : ''}>${link.title}</a>`).join('\n    ')}
  </div>`,
    )
    .join('\n  ')}
</nav>`;
}

export const searchButton = (extra = ''): string =>
  `<button type="button" class="cz-button docs-search-button${extra}" data-variant="soft" data-tone="neutral" aria-label="Search docs" commandfor="docs-search" command="show-modal">${icon('i-search')}<span>Search docs</span><span class="docs-search-keys"><kbd class="cz-kbd" data-key="Meta">⌘</kbd><kbd class="cz-kbd" data-key="k">K</kbd></span></button>`;

const ENTITIES: Readonly<Record<string, string>> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

// A page is found by its title and the first sentence of its summary, so a word every summary mentions in passing
// does not bury the page it is about.
const keywords = (link: DocLink): string =>
  (link.summary.replace(/<[^>]+>/g, '').split('. ')[0] ?? '').replace(
    /&(amp|lt|gt|quot|apos);/g,
    (_, name: string) => ENTITIES[name] ?? '',
  );

/** A page in the search: its title, where it is, and the words it is also found by. */
export interface SearchPage {
  readonly title: string;
  readonly href: string;
  readonly keywords: string;
}

/** The search's pages group by group, each group with the icon its pages show. */
export interface SearchIndex {
  readonly groups: readonly { readonly name: string; readonly icon: string; readonly pages: readonly SearchPage[] }[];
}

/**
 * Every page for the search, which /search.json serves: the search opened with ⌘K or Ctrl+K anywhere on the site
 * fetches it the first time, so no page carries the whole list (src/search.ts draws it).
 */
export function searchIndex(): SearchIndex {
  return {
    groups: groupsOf(LINKS, (link) => link.searchGroup ?? link.group).map(([name, links]) => {
      const icons = new Set(
        links.map((link) => (name === 'Getting started' ? 'i-book' : inIcons(link.href) ? 'i-shapes' : 'i-file')),
      );
      const [glyph] = icons;
      if (icons.size !== 1 || !glyph) throw new Error(`The search group ${name} mixes icons and other pages`);
      return {
        name,
        icon: glyph,
        pages: links.map((link) => ({ title: link.title, href: link.href, keywords: keywords(link) })),
      };
    }),
  };
}

/**
 * The search's empty palette, in a template so that nothing wires it and no page carries its list: src/search.ts
 * fills it from /search.json and puts it in the page the first time someone may want it.
 */
export function searchShell(): string {
  return `<template data-search="docs-search"><dialog class="cz-command docs-command" id="docs-search" aria-label="Search the docs">
  <div class="cz-command-search">
    ${icon('i-search')}
    <input type="text" placeholder="Search the docs" aria-label="Search the docs" autocomplete="off">
    <kbd class="cz-kbd">Esc</kbd>
  </div>
  <div class="cz-command-list" role="listbox" aria-label="Pages">
    <p class="cz-command-empty">No page matches.</p>
  </div>
</dialog></template>`;
}

export interface DocsPageOptions {
  readonly path: string;
  readonly title: string;
  readonly summary: string;
  readonly content: string;
  /** The page's sections, as id and title, for "On this page". */
  readonly toc: readonly (readonly [string, string])[];
}

/**
 * A docs page: the side navigation, the article with its title and lede, and the table of contents. No trail over the
 * title: the side navigation already says where the page is, and the trail lives in the head for search engines.
 */
export function docsPage(options: DocsPageOptions): string {
  const { path, title, summary, content, toc } = options;
  // Previous and next stay inside the section: the docs lead to the docs, the icons to the icons.
  const among = linksFor(path);
  const section = inIcons(path) ? 'Icons' : 'Docs';
  const at = among.findIndex((link) => link.href === path);
  const prev = at > 0 ? among[at - 1] : undefined;
  const next = at >= 0 ? among[at + 1] : undefined;
  const group = among[at]?.group;
  const pager = `<nav class="docs-pager" aria-label="Previous and next">
    ${prev ? `<a class="docs-pager-link" href="${prev.href}" rel="prev"><span class="docs-pager-label">${svg('chevron-left')}Previous</span><span>${prev.title}</span></a>` : '<span></span>'}
    ${next ? `<a class="docs-pager-link" data-next href="${next.href}" rel="next"><span class="docs-pager-label">Next${svg('chevron-right')}</span><span>${next.title}</span></a>` : '<span></span>'}
  </nav>`;
  // A component or an icon is filed under its section's index and its group; any other page under its group.
  const index = path.startsWith('/docs/components/')
    ? '<a href="/docs/components/">Components</a>'
    : inIcons(path) && path !== '/docs/icons/'
      ? '<a href="/docs/icons/">Icons</a>'
      : '';
  const trail = index ? `${index}${svg('chevron-right')}${group}` : (group ?? 'Getting started');

  // The side navigation is drawn once: on narrower screens the page's script moves it into the menu sheet, which
  // is empty until then. "Skip to content" lands on the article, past it.
  return `<div class="docs">
  <aside class="docs-side" data-cz-persist="side">
    ${navigation(path, section)}
  </aside>
  <article class="docs-article" id="content">
    <div class="docs-mobile-bar">
      <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="docs-menu" command="show-modal">${icon('i-sidebar')}Menu</button>
      <span>${group ?? section}</span>
    </div>
    <div class="docs-trail">${trail}</div>
    <h1 class="display docs-title">${title}</h1>
    <p class="docs-lede">${wrappable(summary)}</p>
    ${wrappable(content)}
    ${pager}
  </article>
  <aside class="docs-toc" aria-label="On this page">
    ${toc.length > 0 ? `<p class="docs-toc-heading">On this page</p>\n    ${toc.map(([id, label]) => `<a class="docs-toc-link" href="#${id}">${label}</a>`).join('\n    ')}` : ''}
  </aside>
</div>
<dialog class="cz-sheet docs-menu" id="docs-menu" aria-label="${section} menu">
  <span class="cz-sheet-grabber" aria-hidden="true"></span>
  <div class="cz-sheet-body" data-cz-peers></div>
</dialog>`;
}
