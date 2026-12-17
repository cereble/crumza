import { readdirSync, readFileSync } from 'node:fs';
import { palette } from '../appearance.ts';
import { iconDuration, iconSvg, reactName } from '../docs/icons/assets.ts';
import { ICON_GROUPS, ICONS } from '../docs/icons/index.ts';
import { svg } from '../docs/icons.ts';
import { iconHref } from '../docs/layout.ts';
import { frameworks, slugify } from '../docs/render.ts';
import type { IconDoc } from '../docs/types.ts';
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
  [...new Set([doc.name, ...doc.tags, ...doc.designs.map((design) => design.label)].map((word) => word.toLowerCase()))]
    .join(' ')
    .replace(/"/g, '');

/**
 * An icon in the field, as a link to its docs page: that is what it is without script, with its name under it. The
 * script turns each into a button named "<name> icon" that opens the stage.
 */
function cell(doc: IconDoc): string {
  const [first] = doc.designs;
  if (!first) throw new Error(`${doc.slug} has no design`);
  return `<a class="icon-cell" href="${iconHref(doc.slug)}" data-slug="${doc.slug}" data-name="${doc.name}" data-group="${slugify(doc.group)}" data-keywords="${keywords(doc)}" data-ms="${iconDuration(doc, first)}">${compact(iconSvg(doc, first))}<span class="icon-name">${doc.name}</span></a>`;
}

/** A link restores its search and category before the first paint, so a shared set never flashes the whole field. */
const RESTORE = `<script>(()=>{const a=new URLSearchParams(location.search),q=(a.get('q')||'').trim(),c=a.get('category')||'all';if(!q&&c==='all')return;const w=q.toLowerCase().split(/\\s+/).filter(Boolean),r=document.querySelector('[data-icon-groups] input[value="'+CSS.escape(c)+'"]'),g=r?c:'all',f=document.querySelector('[data-icon-query]'),s=document.querySelector('[data-icon-group-select]'),n={all:0};if(f)f.value=q;if(r)r.checked=true;if(s)s.value=g;for(const e of document.querySelectorAll('[data-icon-field] [data-slug]')){const k=e.dataset.keywords||'',p=e.dataset.group||'',m=w.every((x)=>k.includes(x));if(m){n.all++;n[p]=(n[p]||0)+1}e.hidden=!(m&&(g==='all'||p===g))}for(const t of document.querySelectorAll('[data-icon-group-count]'))t.textContent=String(n[t.dataset.iconGroupCount||'']||0);const t=document.querySelector('[data-icon-count]');if(t)t.textContent=String(n[g]||0)})()</script>`;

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
      <button type="button" class="icon-well" aria-label="Play ${doc.name}" data-ani-trigger data-icon-well data-stagger>
        <span class="icon-well-glyph" data-icon-big>${compact(iconSvg(doc, first, { size: STAGE_LOOK.size }))}</span>
        <span class="icon-xray" data-icon-xray hidden></span>
      </button>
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
    </div>
    <div class="icon-controls" data-stagger>
      ${slider('size', 'Size', [16, 192, 4], STAGE_LOOK.size, `${STAGE_LOOK.size} px`)}
      ${slider('stroke', 'Stroke', [0.5, 3, 0.25], STAGE_LOOK.stroke, String(STAGE_LOOK.stroke))}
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

/** The page's body. */
export function iconShowcase(): string {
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
    <h1 id="icons-title">Icons that <em>move.</em></h1>
    <p>${COUNT} animated icons for React and plain HTML, drawn in SVG and moved by CSS alone. Sweep across them to play them, or open one to see how it moves.</p>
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
          ${categories.map(([value, name]) => `<option value="${value}">${value === 'all' ? 'All categories' : name}</option>`).join('')}
        </select>
      </span>
      <div class="icon-tally">
        <p class="icon-count" aria-hidden="true"><span data-icon-count>${COUNT}</span> <span data-icon-noun>icons</span></p>
        <p class="cz-sr" role="status" data-icon-status></p>
        <button type="button" class="cz-button icon-wave" data-variant="soft" data-tone="neutral" data-icon-wave>${glyph('play', 16)}Play all</button>
      </div>
    </div>
    <div class="icon-rail" role="radiogroup" aria-label="Category" data-icon-groups>
      ${categories.map(([value, name, count], i) => `<label class="icon-rail-item"><input type="radio" name="icon-group" value="${value}"${i === 0 ? ' checked' : ''}><span class="icon-rail-name">${name}</span><span class="icon-rail-count"><span data-icon-group-count="${value}">${count}</span><span class="cz-sr"> icons</span></span></label>`).join('')}
    </div>
    <div class="icon-field" role="group" aria-label="Icons" data-icon-field>${ICONS.map(cell).join('')}</div>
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
  readonly label: string;
  readonly motion: string;
  readonly component: string;
  readonly markup: string;
}

/** What the stage knows of an icon beyond the field's own drawing, fetched once someone shows interest in it. */
export interface StageIcon {
  readonly summary: string;
  readonly designs: readonly StageDesign[];
}

/** Where the stage finds each icon's data: a file named for its slug. */
const STAGE_DATA = '/icons/data/';

/** The stage's data for each icon, a small file apiece, as its address and its JSON. */
export function iconStageData(): [href: string, json: string][] {
  return ICONS.map((doc) => {
    const icon: StageIcon = {
      summary: doc.summary,
      designs: doc.designs.map((design) => ({
        label: design.label,
        motion: design.motion,
        component: reactName(doc, design),
        markup: iconSvg(doc, design),
      })),
    };
    return [`${STAGE_DATA}${doc.slug}.json`, JSON.stringify(icon)];
  });
}

/**
 * The parts each icon hides until it plays, read from the icons' own stylesheets. The motion arrives after the first
 * paint, so the page draws with these few rules from the start, and an icon looks the same before and after it loads.
 */
export function restingIconStyles(): string {
  const dir = new URL('../../../../packages/ui/src/icons/', import.meta.url);
  const selectors: string[] = [];
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.css') && name !== 'icon.css')) {
    const css = readFileSync(new URL(file, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    // Keyframes and media blocks hold the motion; what stays is how each part rests.
    let resting = '';
    let at = 0;
    for (const match of css.matchAll(/@(keyframes|media)\b/g)) {
      if ((match.index ?? 0) < at) continue;
      resting += css.slice(at, match.index);
      let depth = 0;
      let i = css.indexOf('{', match.index);
      for (; i < css.length; i++) {
        if (css[i] === '{') depth++;
        else if (css[i] === '}' && --depth === 0) break;
      }
      at = i + 1;
    }
    resting += css.slice(at);
    for (const rule of resting.matchAll(/([^{};]+)\{\s*opacity:\s*0;\s*\}/g)) selectors.push((rule[1] ?? '').trim());
  }
  return `@layer crumza.tokens, crumza.base, crumza.components;

@layer crumza.components {
  ${selectors.join(',\n  ')} {
    opacity: 0;
  }
}
`;
}
