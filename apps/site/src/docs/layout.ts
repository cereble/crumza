import { desktopParts } from '../desktop-parts.ts';
import { COMPONENT_GROUPS, COMPONENTS } from './components/index.ts';
import { GUIDES } from './guides/index.ts';
import { svg } from './icons.ts';
import { icon } from './render.ts';

/** Every docs page in reading order: the guides, then the components group by group. */
export interface DocLink {
  readonly title: string;
  readonly href: string;
  readonly group: string;
  readonly summary: string;
}

export const guideHref = (slug: string): string => (slug === 'introduction' ? '/docs/' : `/docs/${slug}/`);
export const componentHref = (slug: string): string => `/docs/components/${slug}/`;

export const LINKS: readonly DocLink[] = [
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
  ...COMPONENT_GROUPS.flatMap((group) =>
    COMPONENTS.filter((doc) => doc.group === group).map((doc) => ({
      title: doc.name,
      href: componentHref(doc.slug),
      group,
      summary: doc.summary,
    })),
  ),
];

const groupsOf = (links: readonly DocLink[]): [string, DocLink[]][] => {
  const groups = new Map<string, DocLink[]>();
  for (const link of links) groups.set(link.group, [...(groups.get(link.group) ?? []), link]);
  return [...groups];
};

/** The docs' own navigation, used in the side column and in the phone's sheet. */
function navigation(path: string, label: string): string {
  return `<nav class="docs-nav" aria-label="${label}">
  ${groupsOf(LINKS)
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

// A page is found by its title and the first sentence of its summary, so a word every summary mentions in passing
// does not bury the page it is about.
const keywords = (link: DocLink): string =>
  (link.summary.replace(/<[^>]+>/g, '').split('. ')[0] ?? '').replace(/"/g, '&quot;');

/** The search: every page, filtered as you type, opened with ⌘K or Ctrl+K anywhere in the docs. */
export function search(): string {
  return `<dialog class="cz-command docs-command" id="docs-search" aria-label="Search the docs">
  <div class="cz-command-search">
    ${icon('i-search')}
    <input type="text" placeholder="Search the docs" aria-label="Search the docs" autocomplete="off">
    <kbd class="cz-kbd">Esc</kbd>
  </div>
  <div class="cz-command-list" role="listbox" aria-label="Pages">
    ${groupsOf([...LINKS, ...desktopParts.map((part) => ({ ...part, title: part.name }))])
      .map(
        (
          [group, links],
          i,
        ) => `<!-- biome-ignore lint/a11y/useSemanticElements: a group of options inside a listbox, which a fieldset cannot be -->
    <div class="cz-command-group" role="group" aria-labelledby="docs-search-${i}">
      <div class="cz-command-heading" id="docs-search-${i}">${group}</div>
      ${links
        .map(
          (link) =>
            `<div class="cz-command-item" data-value="${link.href}" data-keywords="${keywords(link)}">${icon(group === 'Getting started' ? 'i-book' : 'i-file')}${link.title}</div>`,
        )
        .join('\n      ')}
    </div>`,
      )
      .join('\n    ')}
    <p class="cz-command-empty">No page matches.</p>
  </div>
</dialog>`;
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
  const at = LINKS.findIndex((link) => link.href === path);
  const prev = at > 0 ? LINKS[at - 1] : undefined;
  const next = at >= 0 ? LINKS[at + 1] : undefined;
  const pager = `<nav class="docs-pager" aria-label="Previous and next">
    ${prev ? `<a class="docs-pager-link" href="${prev.href}" rel="prev"><span class="docs-pager-label">${svg('chevron-left')}Previous</span><span>${prev.title}</span></a>` : '<span></span>'}
    ${next ? `<a class="docs-pager-link" data-next href="${next.href}" rel="next"><span class="docs-pager-label">Next${svg('chevron-right')}</span><span>${next.title}</span></a>` : '<span></span>'}
  </nav>`;

  return `<div class="docs">
  <aside class="docs-side" data-cz-persist="side">
    ${navigation(path, 'Docs')}
  </aside>
  <article class="docs-article">
    <div class="docs-mobile-bar">
      <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="docs-menu" command="show-modal">${icon('i-sidebar')}Menu</button>
      <span>${LINKS[at]?.group ?? 'Docs'}</span>
    </div>
    <div class="docs-trail">${path.startsWith('/docs/components/') ? `<a href="/docs/components/">Components</a>${svg('chevron-right')}${LINKS[at]?.group}` : 'Getting started'}</div>
    <h1 class="display docs-title">${title}</h1>
    <p class="docs-lede">${summary}</p>
    ${content}
    ${pager}
  </article>
  <aside class="docs-toc" aria-label="On this page">
    ${toc.length > 0 ? `<p class="docs-toc-heading">On this page</p>\n    ${toc.map(([id, label]) => `<a class="docs-toc-link" href="#${id}">${label}</a>`).join('\n    ')}` : ''}
  </aside>
</div>
<dialog class="cz-sheet docs-menu" id="docs-menu" aria-label="Docs menu">
  <span class="cz-sheet-grabber" aria-hidden="true"></span>
  <div class="cz-sheet-body" data-cz-peers>${navigation(path, 'Docs menu')}</div>
</dialog>`;
}
