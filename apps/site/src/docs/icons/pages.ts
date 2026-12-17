import { GITHUB } from '../../site.ts';
import { docsPage, iconHref } from '../layout.ts';
import type { DocsPage } from '../pages.ts';
import { code, example, icon, list, propsTable, slugify } from '../render.ts';
import type { IconDesign, IconDoc } from '../types.ts';
import { htmlName, iconDuration, iconSvg, importPath, reactName, sourceFiles } from './assets.ts';
import { iconExamples } from './examples.ts';
import { ICON_GROUPS, ICONS } from './index.ts';
import { ICON_ACCESSIBILITY, ICON_HTML, ICON_PROPERTIES, ICON_PROPS } from './shared.ts';

/** Every icon's motion, in a stylesheet the icon pages alone load. */
const STYLES = ['/icons.css'] as const;

const strip = (html: string): string =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

/** The designs, each drawn beside its name, what moves in each and how long a play lasts. */
function motionTable(doc: IconDoc): string {
  return `<div class="cz-table-scroll docs-table"><table class="cz-table">
  <thead><tr><th scope="col">Design</th><th scope="col">In React</th><th scope="col">What moves</th><th scope="col">One play</th></tr></thead>
  <tbody>
    ${doc.designs
      .map(
        (design) =>
          `<tr><td class="docs-prop"><span class="icons-cell">${iconSvg(doc, design, { size: 20 })}${design.label}</span></td><td class="docs-prop"><code>${reactName(doc, design)}</code></td><td>${design.motion}</td><td class="docs-prop">${(iconDuration(doc, design) / 1000).toFixed(2).replace(/0$/, '')} s</td></tr>`,
      )
      .join('\n    ')}
  </tbody>
</table></div>`;
}

/** The custom properties every icon reads, as a table. */
const PROPERTIES_TABLE = `<div class="cz-table-scroll docs-table"><table class="cz-table">
  <thead><tr><th scope="col">Property</th><th scope="col">What it does</th><th scope="col">Default</th></tr></thead>
  <tbody>
${ICON_PROPERTIES.map(([name, what, fallback]) => `    <tr><td class="docs-prop"><code>${name}</code></td><td>${what}</td><td>${fallback}</td></tr>`).join('\n')}
  </tbody>
</table></div>`;

function iconPage(doc: IconDoc): DocsPage {
  const path = iconHref(doc.slug);
  const [lead, ...rest] = iconExamples(doc);
  const [first] = doc.designs;
  const item = `icon-${doc.slug}`;
  const sections: [string, string, string][] = [];
  const add = (title: string, body: string): void => {
    sections.push([slugify(title), title, body]);
  };
  add(
    'Installation',
    `${code(`npx crumza add ${item}`, 'sh')}
<p>The CLI copies it into your Crumza folder with everything it needs: the stylesheet with its motion, what every animated icon shares, and the React components or the markup for plain HTML. In plain HTML it is CSS alone: the markup needs no script.</p>`,
  );
  if (rest.length > 0) {
    add(
      'Examples',
      rest.map((each) => example(each, each.title ? `example-${slugify(each.title)}` : undefined)).join('\n'),
    );
  }
  add('Motion', `<p>What moves in each design, and how long one play lasts.</p>\n${motionTable(doc)}`);
  add(
    'API reference',
    `<p>Props for the React components, beside the attribute that does the same in plain HTML.</p>
${propsTable(ICON_PROPS)}
<p>The custom properties an icon reads, set on it or on anything around it:</p>
${PROPERTIES_TABLE}`,
  );
  add(
    'In plain HTML',
    list([
      'The markup is the whole icon: with its stylesheet it plays on a hover or in a loop, with no script.',
      `Each design also comes as a string, such as <code>${first ? htmlName(doc, first) : ''}</code> from <code>${importPath(doc).replace('./crumza/', '')}</code>, to put in the page from a script.`,
      ...ICON_HTML,
    ]),
  );
  add('Accessibility', list(ICON_ACCESSIBILITY));
  if (doc.notes && doc.notes.length > 0) add('Notes', doc.notes.map((paragraph) => `<p>${paragraph}</p>`).join('\n'));
  add(
    'Source',
    `<p>The files this page installs, on GitHub: ${sourceFiles(doc)
      .map((file) => `<a href="${GITHUB}/blob/main/packages/ui/src/${file}">${file.replace('icons/', '')}</a>`)
      .join(', ')}.</p>`,
  );
  const toc = sections.map(([id, title]) => [id, title] as const);
  const content = [
    lead ? `<div class="docs-lead">${example(lead)}</div>` : '',
    ...sections.map(
      ([id, title, body]) =>
        `<section class="docs-section"><h2 class="docs-h2" id="${id}">${title}</h2>\n${body}</section>`,
    ),
  ].join('\n');
  const crumbs = [
    ['Docs', '/docs/'],
    ['Icons', '/docs/icons/'],
    [doc.name, path],
  ] as const;
  return {
    path,
    title: `${doc.name} animated icon for React and HTML`,
    description: strip(doc.summary),
    crumbs,
    body: docsPage({ path, title: doc.name, summary: doc.summary, content, toc }),
    sources: [`apps/site/src/docs/icons/${doc.slug}.ts`],
    styles: STYLES,
  };
}

/** The tools over the grid: a search, the line or fill style, and the size and stroke every icon is drawn at. */
const tools = (count: number): string => `<div class="icons-tools" data-icons-tools>
  <label class="icons-search">
    ${icon('i-search')}
    <input class="cz-input" type="search" placeholder="Search ${count} icons" aria-label="Search icons" autocomplete="off" data-icons-search>
  </label>
  <div class="icons-options">
    <div class="cz-segmented" role="radiogroup" aria-label="Style">
      <label><input type="radio" name="icons-style" value="line" checked data-icons-style>Line</label>
      <label><input type="radio" name="icons-style" value="fill" data-icons-style>Fill</label>
    </div>
    <div class="cz-field icons-option">
      <label class="cz-field-label" for="icons-size">Size <span data-icons-value="size">32 px</span></label>
      <span class="cz-slider-wrap"><input class="cz-slider" id="icons-size" type="range" min="16" max="48" step="4" value="32" data-icons-size></span>
    </div>
    <div class="cz-field icons-option">
      <label class="cz-field-label" for="icons-stroke">Stroke <span data-icons-value="stroke">1.5</span></label>
      <span class="cz-slider-wrap"><input class="cz-slider" id="icons-stroke" type="range" min="1" max="3" step="0.25" value="1.5" data-icons-stroke></span>
    </div>
  </div>
</div>`;

/** A tile: the icon over its name, as icon libraries show theirs. It plays when hovered and opens the icon's page. */
const tile = (doc: IconDoc, design: IconDesign): string =>
  `<a class="icons-tile" href="${iconHref(doc.slug)}" title="${reactName(doc, design)}" data-icons-tile data-keywords="${[design.label, design.id, reactName(doc, design), ...doc.tags].join(' ').toLowerCase()}">${iconSvg(doc, design)}<span class="icons-tile-name">${design.label}</span></a>`;

/** All icons as a grid of tiles, group by group, every design a tile of its own, under the search and the tools. */
function indexPage(): DocsPage {
  const path = '/docs/icons/';
  const designs = ICONS.reduce((sum, doc) => sum + doc.designs.length, 0);
  const groups = ICON_GROUPS.map((group) => {
    const docs = ICONS.filter((doc) => doc.group === group);
    if (docs.length === 0) return '';
    const id = slugify(group);
    return `<section class="docs-section" data-icons-group><h2 class="docs-h2" id="${id}">${group}</h2>
<div class="icons-grid">${docs.flatMap((doc) => doc.designs.map((design) => tile(doc, design))).join('')}</div></section>`;
  }).filter(Boolean);
  const toc = ICON_GROUPS.filter((group) => ICONS.some((doc) => doc.group === group)).map(
    (group) => [slugify(group), group] as const,
  );
  const crumbs = [
    ['Docs', '/docs/'],
    ['Icons', path],
  ] as const;
  const summary = `${designs} animated icons, each plain SVG moved by CSS in a line and a fill style, for React and plain HTML. Hover an icon to play it, and open it for its code.`;
  const content = `${tools(designs)}
<div class="icons-all" data-icons-all>
${groups.join('\n')}
<p class="icons-empty" data-icons-empty hidden>No icon matches.</p>
</div>`;
  return {
    path,
    title: 'Icons',
    description: summary,
    crumbs,
    body: docsPage({ path, title: 'Icons', summary, content, toc }),
    sources: ['apps/site/src/docs/icons/index.ts'],
    styles: STYLES,
  };
}

export function iconPages(): DocsPage[] {
  return [indexPage(), ...ICONS.map(iconPage)];
}
