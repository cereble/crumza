import { iconDuration, iconSvg } from '../docs/icons/assets.ts';
import { ICONS } from '../docs/icons/index.ts';
import { svg } from '../docs/icons.ts';
import type { IconDoc } from '../docs/types.ts';
import { copy } from './parts.ts';

/**
 * The icons on the home page's wall, eight to a row: everyday controls beside weather, play, sport and food, so the
 * wall shows the range. The build bundles exactly their motion into /icons/home.css.
 */
export const WALL: readonly string[] = [
  'bell',
  'search',
  'heart',
  'settings',
  'rocket',
  'mail',
  'camera',
  'sparkles',
  'lock',
  'cloud-lightning',
  'gift',
  'trophy',
  'music',
  'location',
  'sun',
  'magnet',
  'compass',
  'paw',
  'planet',
  'bolt',
  'trash',
  'flame',
  'headphones',
  'wand-sparkles',
  'send',
  'drone',
  'umbrella',
  'coffee',
  'ghost',
  'gamepad',
  'dice',
  'thumbs-up',
  'download',
  'fingerprint',
  'crown',
  'atom',
  'bomb',
  'wifi',
  'refresh',
  'pizza',
];

const named = (slug: string): IconDoc => {
  const doc = ICONS.find((icon) => icon.slug === slug);
  if (!doc) throw new Error(`The home page's icon wall names ${slug}, which is not an icon`);
  return doc;
};

const compact = (markup: string): string => markup.replace(/>\s+</g, '><');

/** An icon's first design, as the wall and the spotlight draw it. */
const drawing = (doc: IconDoc, size?: number): string => {
  const [design] = doc.designs;
  if (!design) throw new Error(`${doc.slug} has no design`);
  return compact(iconSvg(doc, design, size ? { size } : {}));
};

const cell = (doc: IconDoc, i: number): string => {
  const [design] = doc.designs;
  const ms = design ? iconDuration(doc, design) : 1000;
  return `<button type="button" class="wall-cell" data-slug="${doc.slug}" data-name="${doc.name}" data-ms="${ms}" aria-label="${doc.name}" aria-pressed="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${drawing(doc)}</button>`;
};

const [first] = WALL.map(named);

export const iconBand = `<section class="band wrap" id="icons" aria-labelledby="icons-title" data-icon-band>
  <div class="section-copy">
    <h2 class="display" id="icons-title"><span aria-hidden="true" data-icon-count>${ICONS.length}</span><span class="cz-sr">${ICONS.length}</span> icons.<br>All of them move.</h2>
    <p>Plain SVG with motion of its own, in a line and a solid style. Pass over them, or pick one to see it up close.</p>
    <a class="more" href="/icons/">Browse every icon${svg('arrow')}</a>
  </div>
  <div class="icon-wall">
    <div class="wall-head">
      <div class="wall-spot" data-spot>
        <span class="spot-glyph" data-spot-glyph>${first ? drawing(first, 64) : ''}</span>
        <span class="spot-text"><span class="spot-name" data-spot-name>${first?.name ?? ''}</span>${copy(`npx crumza add icon-${first?.slug ?? ''}`)}</span>
      </div>
      <div class="cz-segmented" role="radiogroup" aria-label="Icon style">
        <label><input type="radio" name="icon-style" value="line" checked>Line</label>
        <label><input type="radio" name="icon-style" value="fill">Solid</label>
      </div>
    </div>
    <div class="wall-grid" role="group" aria-label="Icons" data-wall data-motion-href="/icons/home.css">${WALL.map(named).map(cell).join('')}</div>
  </div>
</section>`;
