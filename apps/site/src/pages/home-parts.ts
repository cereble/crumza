import { readFileSync } from 'node:fs';
import { COMPONENTS } from '../docs/components/index.ts';
import type { ComponentDoc } from '../docs/types.ts';
import { chapter } from './chapter.ts';

// How many components the kit has, counted in its registry when the site is built, so the lede is never out of date.
const registry = JSON.parse(
  readFileSync(new URL('../../../../packages/ui/registry.json', import.meta.url), 'utf8'),
) as { items: { type: string }[] };
const count = registry.items.filter((item) => item.type === 'component').length;

const doc = (slug: string): ComponentDoc => {
  const found = COMPONENTS.find((each) => each.slug === slug);
  if (!found) throw new Error(`The parts chapter shows ${slug}, which has no docs page.`);
  return found;
};

/**
 * The markup of a docs example, so every tile is the kit's own: the lead example, or the one with this title. Ids,
 * the references to them and form names take a prefix, so they stay unique on the home page.
 */
const example = (slug: string, title?: string): string => {
  const examples = doc(slug).examples;
  const found = title === undefined ? examples[0] : examples.find((each) => each.title === title);
  if (!found) throw new Error(`The ${slug} docs page has no example ${title ?? ''}.`);
  return found.html.trim().replace(
    /\s(id|for|name|aria-controls|aria-labelledby)="([^"]+)"/g,
    (_, attribute: string, value: string) =>
      ` ${attribute}="${value
        .split(/\s+/)
        .map((part) => `parts-${part}`)
        .join(' ')}"`,
  );
};

/** Cuts a piece out of an example, and says so at build time when the docs no longer hold it. */
const cut = (html: string, pattern: RegExp): string => {
  const found = pattern.exec(html)?.[0];
  if (!found) throw new Error(`The parts chapter cannot find ${pattern} in its example.`);
  return found;
};

/**
 * The button that goes busy and then done: the first button of the lead example, its words wrapped the way the React
 * button renders them once it has a state, so the label can give way to the spinner and the check can draw in.
 */
const DONE =
  '<svg class="cz-button-done" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const saveButton = cut(example('button'), /<button[^>]*>[^<]*<\/button>/).replace(
  /^(<button[^>]*>)([^<]*)(<\/button>)$/,
  `$1<span class="cz-button-label">${DONE}$2</span>$3`,
);

/**
 * Takes the last of the parts `pattern` finds out of an example, and says so at build time when there is none to
 * spare.
 */
const dropLast = (html: string, pattern: RegExp): string => {
  const found = [...html.matchAll(pattern)];
  const last = found.at(-1);
  if (!last || found.length < 2) throw new Error(`The parts chapter cannot drop ${pattern} from its example.`);
  return html.slice(0, last.index) + html.slice(last.index + last[0].length);
};

// Three tabs, so the list keeps to one line in a phone's tile; the last tab and its panel go.
const tabs = dropLast(
  dropLast(example('tabs'), /\s*<button[^>]*role="tab"[^>]*>[^<]*<\/button>/g),
  /\s*<div class="cz-tabs-panel"[^>]*>[^<]*<\/div>/g,
);

// The docs pass data-toast to the page's own toaster, in the corner; this tile keeps its toasts, so the words move to a
// hook of its own. The stage raises the next example's words just before the button's own, so the stack shows.
const earlier = cut(example('toast', 'With an action'), /data-toast="[^"]*"/).slice('data-toast="'.length, -1);
const toastButton = example('toast').replace(' data-toast=', ` data-parts-earlier="${earlier}" data-parts-toast=`);
if (!toastButton.includes('data-parts-toast=')) throw new Error('The toast example no longer carries its message.');

/**
 * The bar under what it is doing and how far it has got, as the theming chapter's screen shows it. The bar names and
 * reads its own value, so the line above it is for the eyes alone.
 */
const progressBar = example('progress');
const progressLabel = cut(progressBar, /aria-label="[^"]*"/).slice('aria-label="'.length, -1);
const progressValue = cut(progressBar, /aria-valuenow="\d+"/).replace(/\D/g, '');

/** One tile: a live component under its name, which leads to its docs page. */
const tile = (area: string, slug: string, body: string): string =>
  `<figure class="parts-tile" data-tile="${area}">
    <figcaption><a class="parts-name" href="/docs/components/${slug}/">${doc(slug).name}</a></figcaption>
    <div class="parts-body">${body}</div>
  </figure>`;

/** In the order they read on a laptop, which is the order they stack in on a phone. */
const tiles = [
  tile('stat', 'stat', example('stat')),
  tile('tabs', 'tabs', tabs),
  tile('select', 'select', example('select')),
  tile('segmented', 'segmented', example('segmented')),
  tile('switch', 'switch', example('switch')),
  tile('chips', 'chip', `<div class="parts-chips">${example('chip')}</div>`),
  tile('slider', 'slider', example('slider')),
  tile('toast', 'toast', toastButton),
  tile('checkbox', 'checkbox', example('checkbox')),
  tile('button', 'button', saveButton),
  tile(
    'progress',
    'progress',
    `<div class="parts-progress">
      <div class="parts-progress-head" aria-hidden="true">
        <span>${progressLabel}</span><span><span data-parts-percent>${progressValue}</span>%</span>
      </div>
      ${progressBar}
    </div>`,
  ),
];

export const partsChapter: string = chapter({
  id: 'parts',
  title: 'Every part, ready.',
  lede: `${count} components for React and plain HTML, each with its motion built in. Watch them work, then take over.`,
  href: '/docs/components/',
  link: 'Browse components',
  stage: `<div class="chapter-stage parts-stage" data-parts-stage>${tiles.join('')}</div>`,
});
