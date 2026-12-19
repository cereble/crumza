import { readdirSync, readFileSync } from 'node:fs';
import { palette } from '../appearance.ts';
import { iconDuration, iconSheet, iconSvg, reactName } from '../docs/icons/assets.ts';
import { ICON_GROUPS, ICONS } from '../docs/icons/index.ts';
import { svg } from '../docs/icons.ts';
import { iconHref } from '../docs/layout.ts';
import { frameworks, slugify } from '../docs/render.ts';
import type { IconDoc } from '../docs/types.ts';
import { matchesIcon, searchTerms } from '../icon-search.ts';
import { type DesignSource, htmlCode, reactCode, STAGE_LOOK } from './icon-code.ts';
import { copy } from './parts.ts';

/**
 * The icon showcase at /icons/: every icon in one field that plays where the pointer passes, a search and categories
 * that rearrange it, and a stage that opens any icon large, with live controls and its code. The reference stays in
 * the docs; this page is for seeing them move. Its behaviour is src/icon-showcase.ts, with the field in
 * motion/icon-field.ts and the stage in motion/icon-stage.ts.
 */

const COUNT = ICONS.length;

/** Markup on one line, so hundreds of icons cost no whitespace. */
const compact = (markup: string): string => markup.replace(/>\s+</g, '><');

const named = (slug: string): IconDoc => {
  const doc = ICONS.find((icon) => icon.slug === slug);
  if (!doc) throw new Error(`No icon named ${slug}`);
  return doc;
};

/** An animated icon for one of the page's own controls, at the size the control draws it. */
const glyph = (slug: string, size: number): string => {
  const doc = named(slug);
  const [first] = doc.designs;
  if (!first) throw new Error(`${slug} has no design`);
  return compact(iconSvg(doc, first, { size }));
};

/** A category's name in the strip: the first word of its group, "Navigation" for "Navigation and layout". */
const short = (group: string): string => group.split(/[ ,]/)[0] ?? group;

/** The words the search finds an icon by: its name, its tags and its designs' names. */
const keywords = (doc: IconDoc): string =>
  [
    ...new Set(
      searchTerms(
        [
          doc.slug,
          doc.name,
          ...doc.tags,
          ...doc.designs.flatMap((design) => [design.id, design.label, reactName(doc, design)]),
        ].join(' '),
      ),
    ),
  ].join(' ');

/**
 * An icon in the field, as a link to its docs page: that is what it is without script, with its name under it. The
 * script turns each into a button named "<name> icon" that opens the stage.
 */
function cell(doc: IconDoc): string {
  const [first] = doc.designs;
  if (!first) throw new Error(`${doc.slug} has no design`);
  return `<a class="icon-cell" href="${iconHref(doc.slug)}" data-slug="${doc.slug}" data-name="${doc.name}" data-group="${slugify(doc.group)}" data-variants="${doc.designs.map((d) => searchTerms(d.label).join(' ')).join('|')}" data-labels="${doc.designs.map((d) => d.label.replaceAll('"', '&quot;').replaceAll('|', ' ')).join('|')}" data-designs="${doc.designs.map((d) => d.id).join('|')}" ${highlights.includes(doc) ? '' : `data-motion-sheet="${iconSheet(doc)}"`} data-keywords="${keywords(doc)}" data-ms="${iconDuration(doc, first)}">${compact(iconSvg(doc, first))}<span class="icon-name">${doc.name}</span></a>`;
}

/** A link restores its style, search and category before the first paint, so a shared set never flashes the whole field. */
const RESTORE = `<script>(()=>{const a=new URLSearchParams(location.search),q=(a.get('q')||'').trim(),c=a.get('category')||'all';if(a.get('style')==='solid'){for(const v of document.querySelectorAll('[data-icon-style][value="fill"]'))v.checked=true;for(const v of document.querySelectorAll('.icon-field .cz-ani,.icon-print .cz-ani'))v.dataset.variant='fill'}if(!q&&c==='all')return;const w=(${searchTerms.toString()})(q.replace(/^icon-/i,"")),r=document.querySelector('[data-icon-groups] input[value="'+CSS.escape(c)+'"]'),g=r?c:'all',f=document.querySelector('[data-icon-query]'),s=document.querySelector('[data-icon-group-select]'),n={all:0};if(f)f.value=q;if(r)r.checked=true;if(s)s.value=g;for(const e of document.querySelectorAll('[data-icon-field] [data-slug]')){const k=e.dataset.keywords||'',p=e.dataset.group||'',m=(${matchesIcon.toString()})(k,w);if(m){n.all++;n[p]=(n[p]||0)+1}e.hidden=!(m&&(g==='all'||p===g))}for(const t of document.querySelectorAll('[data-icon-group-count]'))t.textContent=String(n[t.dataset.iconGroupCount||'']||0);const t=document.querySelector('[data-icon-count]');if(t)t.textContent=String(n[g]||0)})()</script>`;

/** A slider in the stage: its name, the range and the value as it reads. */
const slider = (name: string, label: string, range: readonly [number, number, number], value: number, shown: string) =>
  `<div class="icon-control">
          <label class="icon-control-label" for="icon-${name}">${label}</label>
          <span class="cz-slider-wrap"><input class="cz-slider" id="icon-${name}" type="range" min="${range[0]}" max="${range[1]}" step="${range[2]}" value="${value}" aria-valuetext="${shown}" data-icon-look="${name}"></span>
          <output class="icon-control-value" for="icon-${name}" data-icon-value="${name}">${shown}</output>
        </div>`;

/** The colours an icon can take on the stage: the text's own ink, then the site's brand colours. */
const COLOURS: readonly (readonly [string, string | null])[] = [
  ['ink', null],
  ...palette.filter(([key]) => key !== 'plain'),
];
const title = (key: string): string => key.charAt(0).toUpperCase() + key.slice(1);

/** The stage: the icon large on its well, its designs, X-ray, the controls, the install command and the code. */
function styles(name: string): string {
  return `<div class="cz-segmented icon-styles" role="radiogroup" aria-label="Icon style">
   <label><input type="radio" data-icon-style name="${name}" value="line" checked>${glyph('circle', 16)}Line</label>
   <label><input type="radio" data-icon-style name="${name}" value="fill">${glyph('circle', 16).replace('<svg ', '<svg data-variant="fill" ')}Solid</label>
 </div>`;
}
function stage(doc: IconDoc): string {
  const [first] = doc.designs;
  if (!first) throw new Error(`${doc.slug} has no design`);
  const source: DesignSource = {
    slug: doc.slug,
    name: doc.name,
    component: reactName(doc, first),
    markup: iconSvg(doc, first),
  };
  return `<dialog class="icon-stage" aria-labelledby="icon-stage-name" aria-describedby="icon-stage-summary" data-icon-stage data-icon-data="${STAGE_DATA}" tabindex="-1" autofocus>
  <span class="icon-stage-surface" aria-hidden="true"></span>
  <span class="cz-sheet-grabber" aria-hidden="true"></span>
  <div class="icon-stage-body">
    <header class="icon-stage-head" data-stagger>
      <h2 id="icon-stage-name" data-icon-name>${doc.name}</h2>
      <button type="button" class="cz-button icon-stage-close" data-variant="ghost" data-tone="neutral" data-icon aria-label="Close" data-icon-close>${glyph('x', 18)}</button>
    </header>
    <p class="icon-stage-summary" id="icon-stage-summary" data-icon-summary data-stagger>${doc.summary}</p>
    <div class="icon-stage-show">
      <div class="icon-screen" data-stagger>
      <button type="button" class="icon-well" aria-label="Play ${doc.name}" data-ani-trigger data-icon-well>
        <span class="icon-well-glyph" data-icon-big>${compact(iconSvg(doc, first, { size: STAGE_LOOK.size }))}</span>
        <span class="icon-xray" data-icon-xray hidden></span>
      </button>
      <div class="icon-timeline">
        <button type="button" class="cz-button" data-icon data-variant="ghost" data-tone="neutral" aria-label="Play preview" data-icon-playback>
          <svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5.25Q6 3 8 4.1L20 11q1.7 1 0 2L8 19.9q-2 1.1-2-1.15Z"/><path d="M8 5v14M16 5v14"/></svg>
        </button>
        <span class="cz-slider-wrap"><input class="cz-slider" type="range" min="0" max="1000" step="1" value="0" aria-label="Animation time" data-icon-seek></span>
        <span data-icon-time aria-hidden="true"></span>
      </div>
      </div>
      <div class="icon-show-bar" data-stagger>
        <div class="cz-segmented icon-designs" role="radiogroup" aria-label="Design" data-icon-designs>
          ${[0, 1, 2]
            .map(
              (i) =>
                `<label><input type="radio" name="icon-design" value="${i}"${i === 0 ? ' checked' : ''}><span class="icon-design-glyph" data-icon-design-glyph></span><span class="cz-sr" data-icon-design-name>${doc.designs[i]?.label ?? ''}</span></label>`,
            )
            .join('')}
        </div>
        <label class="cz-switch icon-xray-switch"><input type="checkbox" role="switch" data-icon-xray-toggle>X-ray</label>
      </div>
      <p class="icon-motion" data-icon-motion data-stagger>${first.motion}</p>
      <a data-icon-refresh href="" hidden>Reload to get the updated animation and source</a>
    </div>
    <div class="icon-controls" data-stagger>
      ${slider('size', 'Size', [16, 192, 4], STAGE_LOOK.size, `${STAGE_LOOK.size} px`)}
      <div class="icon-control"><span class="icon-control-label">Style</span>${styles('stage-style')}</div>
      ${slider('speed', 'Speed', [0.25, 3, 0.25], STAGE_LOOK.speed, `${STAGE_LOOK.speed}×`)}
      <div class="icon-control">
        <span class="icon-control-label" id="icon-colour-label">Colour</span>
        <div class="swatches icon-swatches" role="toolbar" aria-labelledby="icon-colour-label" data-icon-colours>
          ${COLOURS.map(([key, hex]) => `<button type="button" class="cz-button" data-icon data-variant="ghost" aria-pressed="${key === 'ink'}" aria-label="${title(key)}" data-look="${key}" value="${key}"${hex ? ` data-colour="${hex}" style="--pigment:${hex}"` : ''}><span class="site-swatch">${svg('check')}</span></button>`).join('')}
        </div>
      </div>
      <div class="icon-control">
        <span class="icon-control-label" id="icon-plays-label">Plays on</span>
        <div class="cz-segmented icon-plays" role="radiogroup" aria-labelledby="icon-plays-label" data-icon-plays>
          ${(['hover', 'loop', 'press'] as const).map((plays) => `<label><input type="radio" name="icon-plays" value="${plays}"${plays === STAGE_LOOK.plays ? ' checked' : ''}>${title(plays)}</label>`).join('')}
        </div>
      </div>
    </div>
    <div class="icon-install" data-stagger>${copy(`npx crumza add icon-${doc.slug}`)}</div>
    <div class="icon-stage-code" data-stagger>
      ${frameworks(reactCode(source, STAGE_LOOK), htmlCode(source, STAGE_LOOK))}
      <a class="more icon-docs-link" href="${iconHref(doc.slug)}" data-icon-docs><span data-icon-docs-label>${doc.name} in the docs</span>${glyph('arrow-right', 19)}</a>
    </div>
  </div>
  <span class="icon-flyer" popover="manual" aria-hidden="true"></span>
</dialog>`;
}

/** These drawings play on first paint, before the rest of the catalogue scrolls into view. */
const highlights = [
  'home',
  'search',
  'bell',
  'heart',
  'camera',
  'sparkles',
  'music',
  'rocket',
  'settings',
  'bookmark',
  'play',
  'star',
  'clock',
  'mail',
  'image',
  'download',
  'menu',
  'check',
  'chat',
  'cloud',
  'mic',
  'send',
  'globe',
  'folder',
  'map',
  'eye',
  'calendar',
  'coffee',
  'paperclip',
  'smile',
  'flower',
  'gift',
  'sun',
  'cart',
  'wifi',
  'lock',
].map(named);

/** The page's body. */
export function iconShowcase(): string {
  const gallery = [...highlights, ...ICONS.filter((doc) => !highlights.includes(doc))];
  const [lead] = ICONS;
  if (!lead) throw new Error('No icons');
  const categories: [value: string, name: string, count: number][] = [
    ['all', 'All', COUNT],
    ...ICON_GROUPS.filter((group) => ICONS.some((doc) => doc.group === group)).map(
      (group): [string, string, number] => [
        slugify(group),
        short(group),
        ICONS.filter((doc) => doc.group === group).length,
      ],
    ),
  ];
  return `
<section class="icon-showcase" aria-labelledby="icons-title" data-icon-showcase>
  <header class="icon-head wrap">
    <div><h1 id="icons-title">Icons in <em>motion.</em></h1>
    <p>${ICONS.reduce((n, doc) => n + doc.designs.length, 0)} animated SVG designs for HTML and React. Pick a style, play the motion and copy the code.</p></div>
    <div class="icon-fan" aria-label="Featured icons">
      ${['music', 'camera', 'heart', 'sparkles', 'bell']
        .map((slug, i) => {
          const doc = named(slug);
          return `<a href="${iconHref(doc.slug)}" class="icon-print" data-feature="${slug}" aria-label="Explore ${doc.name}" style="--order:${i - 2}">${glyph(slug, 56)}</a>`;
        })
        .join('')}
    </div>
  </header>
  <div class="icon-browse wrap">
    <div class="icon-tools" data-icon-tools>
      <span class="cz-input-group icon-search" data-ani-trigger>
        ${glyph('search', 16)}
        <input class="cz-input" type="search" placeholder="Search ${COUNT} icons" aria-label="Search icons" autocomplete="off" spellcheck="false" enterkeyhint="search" data-icon-query>
        <button type="button" class="cz-input-clear" aria-label="Clear search">${svg('close')}</button>
      </span>
      <span class="cz-native-select icon-category">
        <select class="cz-input" aria-label="Category" data-icon-group-select>
          ${categories.map(([value, name]) => `<option value="${value}">${value === 'all' ? 'All' : name}</option>`).join('')}
        </select>
      </span>
      ${styles('field-style')}
      <div class="icon-tally">
        <p class="icon-count" aria-hidden="true"><span data-icon-count>${COUNT}</span> <span data-icon-noun>icons</span></p>
        <p class="cz-sr" role="status" data-icon-status></p>
        <button type="button" class="cz-button icon-wave" data-variant="soft" data-tone="neutral" data-icon-wave>${glyph('play', 16)}Play wave</button>
      </div>
    </div>
    <div class="icon-rail" role="radiogroup" aria-label="Category" data-icon-groups>
      ${categories.map(([value, name, count], i) => `<label class="icon-rail-item"><input type="radio" name="icon-group" value="${value}"${i === 0 ? ' checked' : ''}><span class="icon-rail-name">${name}</span><span class="icon-rail-count"><span data-icon-group-count="${value}">${count}</span><span class="cz-sr"> icons</span></span></label>`).join('')}
    </div>
    <div class="icon-field" role="group" aria-label="Icons" data-icon-field>${gallery.map(cell).join('')}</div>
    ${RESTORE}
    <div class="icon-empty" data-icon-empty hidden>
      <p data-icon-empty-words>No icon matches that search.</p>
      <button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-icon-reset>Show every icon</button>
    </div>
  </div>
</section>
${stage(lead)}`;
}

/** One design, as the stage draws it and writes its code. */
export interface StageDesign {
  readonly id: string;
  readonly label: string;
  readonly motion: string;
  readonly component: string;
  readonly markup: string;
  readonly duration: number;
}

/** What the stage knows of an icon beyond the field's own drawing, fetched once someone shows interest in it. */
export interface StageIcon {
  readonly revision?: string;
  readonly sheet: string;
  readonly summary: string;
  readonly designs: readonly StageDesign[];
}

/** Where the stage finds each icon's data: a file named for its slug. */
const STAGE_DATA = '/icons/data/';

/** The stage's data for each icon, a small file apiece, as its address and its JSON. */
export function iconStageData(): [href: string, json: string][] {
  return ICONS.map((doc) => {
    const icon: StageIcon = {
      sheet: iconSheet(doc),
      summary: doc.summary,
      designs: doc.designs.map((design) => ({
        id: design.id,
        label: design.label,
        motion: design.motion,
        component: reactName(doc, design),
        markup: iconSvg(doc, design),
        duration: iconDuration(doc, design),
      })),
    };
    return [`${STAGE_DATA}${doc.slug}.json`, JSON.stringify(icon)];
  });
}

/**
 * The first rows play immediately. All other drawings need only their hidden parts
 * until their category is near the viewport. Keep the complete per-part rules and
 * the keyframes they reference together, including custom easings and pivot points.
 */
export function restingIconStyles(): string {
  const dir = new URL('../../../../packages/ui/src/icons/', import.meta.url);
  const eager = new Set(highlights.map((doc) => doc.designs[0]?.id));
  const rules: string[] = [];
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.css') && name !== 'icon.css')) {
    const css = readFileSync(new URL(file, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const tracks = new Set<string>();
    // Icon rules are flat inside their layer. A keyframes block contains a single nested level.
    for (const match of css.matchAll(/(\.cz-ani-([\w-]+)[^{}]*?)\{([^{}]*)\}/g)) {
      const [, selector, design, declarations = ''] = match;
      if (eager.has(design)) {
        rules.push(match[0]);
        const track = /--cz-ani-track:\s*([\w-]+)/.exec(declarations)?.[1];
        if (track) tracks.add(track);
      } else if (/\bopacity:\s*0\s*(?:;|$)/.test(declarations)) {
        rules.push(`${selector} { opacity: 0; }`);
      }
    }
    if (!tracks.size) continue;
    for (const match of css.matchAll(/@keyframes\s+([\w-]+)\s*\{(?:[^{}]|\{[^{}]*\})*\}/g)) {
      if (match[1] && tracks.has(match[1])) rules.push(match[0]);
    }
  }
  return `@layer crumza.tokens, crumza.base, crumza.components;
@layer crumza.components {
  ${rules.join('\n')}
}
`;
}
