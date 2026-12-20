import { desktopPart, desktopParts } from '../desktop-parts.ts';
import { COMPONENT_GROUPS, COMPONENTS } from './components/index.ts';
import { svg } from './icons.ts';
import { componentHref } from './layout.ts';
import { samples } from './miniatures.ts';
import { slugify } from './render.ts';

export function catalog(): string {
  // Desktop is a filter across the groups, not a group: each desktop part sits in its own group too.
  const categories = ['All', ...COMPONENT_GROUPS, 'Desktop'];
  const desktop = desktopParts.length;
  return `<div class="docs catalog wrap">
    <h1 class="display">Components</h1>
    <p class="docs-lede">${COMPONENTS.length - desktop} components for React and HTML, plus ${desktop} desktop parts in plain HTML that React wires with <code>useBehavior</code>.</p>
    <div class="catalog-tools">
      <div class="catalog-filters choice-strip" role="toolbar" aria-label="Filter by category">
        ${categories.map((group, i) => `<button type="button" value="${slugify(group)}" data-filter="${slugify(group)}" aria-pressed="${i === 0}">${group}</button>`).join('')}
      </div>
      <label class="catalog-query">${svg('search')}<input type="search" aria-label="Filter components" placeholder="Filter components" autocomplete="off"></label>
    </div>
    <p role="status" class="cz-sr" data-count></p>
    <div class="catalog-grid">
      ${COMPONENTS.map((doc) => {
        const image = samples[doc.slug];
        if (!image) throw new Error(`Missing component preview for ${doc.slug}`);
        return `<a class="catalog-tile" data-cz-origin href="${componentHref(doc.slug)}" data-group="${slugify(doc.group)}"${desktopPart(doc.slug) ? ' data-desktop' : ''} data-item="${doc.slug}">
          <span class="docs-inline-demo" data-cz-preview aria-hidden="true"><span class="mini">${image}</span></span>
          <span class="catalog-caption">${doc.name}${svg('arrow')}</span>
        </a>`;
      }).join('')}
    </div>
    <div class="catalog-empty" hidden>No matching components.<button class="cz-button" type="button" data-reset-filter>Clear filters</button></div>
  </div>`;
}
