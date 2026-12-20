import { searchTerms } from '../../icon-search.ts';
import { GITHUB, url } from '../../site.ts';
import { svg } from '../icons.ts';
import { docsPage, iconHref } from '../layout.ts';
import { iconMarkdown, inline } from '../markdown.ts';
import type { DocsPage } from '../pages.ts';
import { code, dedent, example, frameworks, icon, list, propsTable, slugify } from '../render.ts';
import type { IconDesign, IconDoc } from '../types.ts';
import { htmlName, iconDuration, iconSheet, iconSvg, importPath, reactName, sourceFiles } from './assets.ts';
import { iconExamples, iconSample } from './examples.ts';
import { ICON_GROUPS, ICONS } from './index.ts';
import { ICON_ACCESSIBILITY, ICON_HTML, ICON_PROPERTIES, ICON_PROPS, iconNotes } from './shared.ts';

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

/** A Markdown table cell: one line, its bars escaped. */
const cell = (text: string): string => text.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|');

/**
 * The page as Markdown, for coding agents: the icon, the command that adds it, its designs with what moves in each,
 * and its lead example in HTML and React. How every icon works is on the icons index's own Markdown copy.
 */
function iconMarkdownPage(doc: IconDoc): string {
  const [lead] = iconExamples(doc);
  const notes = iconNotes(doc);
  const fence = (source: string, lang: string): string => `\`\`\`${lang}\n${dedent(source)}\n\`\`\``;
  return [
    `# ${doc.name} icon`,
    inline(doc.summary),
    fence(`npx crumza add icon-${doc.slug}`, 'sh'),
    '## Designs',
    [
      '| Design | In React | What moves | One play |',
      '| --- | --- | --- | --- |',
      ...doc.designs.map(
        (design) =>
          `| ${cell(design.label)} | \`${reactName(doc, design)}\` | ${cell(inline(design.motion))} | ${(iconDuration(doc, design) / 1000).toFixed(2)} s |`,
      ),
    ].join('\n'),
    ...(lead ? ['## Example', fence(lead.html, 'html'), fence(lead.react, 'tsx')] : []),
    ...(notes.length > 0 ? ['## Notes', notes.map(inline).join('\n\n')] : []),
    `Every icon's props, custom properties and use in plain HTML: ${url('/docs/icons/index.md')}`,
  ].join('\n\n');
}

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
<p>The CLI installs every design in this family, the shared icon styles and the motion CSS. Use the React component or copy the SVG into plain HTML. Hover and loop animations run entirely in CSS.</p>`,
  );
  if (rest.length > 0) {
    add(
      'Examples',
      rest.map((each) => example(each, each.title ? `example-${slugify(each.title)}` : undefined)).join('\n'),
    );
  }
  add('Motion', `<p>See how each design moves at its original speed.</p>\n${motionTable(doc)}`);
  add(
    'API reference',
    `<p>Each React prop has an equivalent in HTML or CSS.</p>
${propsTable(ICON_PROPS)}
<p>Set these properties on the icon or its parent.</p>
${PROPERTIES_TABLE}`,
  );
  add(
    'In plain HTML',
    list([
      'Include the Crumza stylesheet once, then paste the SVG into your page.',
      `Each design also comes as a string, such as <code>${first ? htmlName(doc, first) : ''}</code> from <code>${importPath(doc).replace('./crumza/', '')}</code>, to put in the page from a script.`,
      ...ICON_HTML,
    ]),
  );
  add('Accessibility', list(ICON_ACCESSIBILITY));
  const notes = iconNotes(doc);
  if (notes.length > 0) add('Notes', notes.map((paragraph) => `<p>${paragraph}</p>`).join('\n'));
  add(
    'Source',
    `<p>View the source on GitHub for ${sourceFiles(doc)
      .map((file) => `<a href="${GITHUB}/blob/main/packages/ui/src/${file}">${file.replace('icons/', '')}</a>`)
      .join(', ')}.</p>`,
  );
  const toc = sections.map(([id, title]) => [id, title] as const);
  const content = [
    lead ? preview(doc) : '',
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
    description: `${strip(doc.summary)} Preview the animated ${doc.name} icon and copy the SVG or React code.`,
    crumbs,
    body: docsPage({ path, title: doc.name, summary: doc.summary, content, toc }),
    sources: [`apps/site/src/docs/icons/${doc.slug}.ts`],
    styles: [iconSheet(doc)],
    markdown: iconMarkdownPage(doc),
  };
}

/** All icons as a grid of tiles, group by group, every design a tile of its own, under the search and the tools. */
function indexPage(): DocsPage {
  const path = '/docs/icons/';
  const designs = ICONS.reduce((sum, doc) => sum + doc.designs.length, 0);
  const groups = ICON_GROUPS.map((group) => {
    const docs = ICONS.filter((doc) => doc.group === group);
    if (docs.length === 0) return '';
    const id = slugify(group);
    return `<section class="docs-section" data-icons-group><h2 class="docs-h2" id="${id}">${group}<span class="icons-subtotal" aria-hidden="true">${docs.reduce((n, doc) => n + doc.designs.length, 0)}</span></h2>
<div class="icons-grid">${docs.flatMap((doc) => doc.designs.map((design) => tile(doc, design))).join('')}</div></section>`;
  }).filter(Boolean);
  const toc = ICON_GROUPS.filter((group) => ICONS.some((doc) => doc.group === group)).map(
    (group) => [slugify(group), group] as const,
  );
  const crumbs = [
    ['Docs', '/docs/'],
    ['Icons', path],
  ] as const;
  const summary = `${designs} animated designs in ${ICONS.length} families. Open a design for the SVG, React component and CSS animation.`;
  const content = `${tools(designs)}
<div class="icons-all" data-icons-all>
<div class="icons-grid" data-icons-results hidden></div>
<div data-icons-categories>
${groups.join('\n')}
</div>
<div class="icons-empty" data-icons-empty hidden>No designs found. <button class="cz-button" data-variant="soft" type="button" data-icons-reset>Clear search</button></div>
</div>`;
  return {
    path,
    title: 'Icons',
    description: summary,
    crumbs,
    body: docsPage({ path, title: 'Icons', summary, content, toc }),
    sources: ['apps/site/src/docs/icons/index.ts'],
    styles: [],
    markdown: [
      iconMarkdown(ICONS),
      '## Every icon',
      ICONS.map((doc) => `- [${doc.name}](${url(`${iconHref(doc.slug)}index.md`)}): ${inline(doc.summary)}`).join('\n'),
    ].join('\n\n'),
  };
}

export function iconPages(): DocsPage[] {
  return [indexPage(), ...ICONS.map(iconPage)];
}

/** Both surfaces expose the same two silhouettes. Solid uses the public API's existing fill value. */
const styles = `<div class="cz-segmented" role="radiogroup" aria-label="Style">
  <label><input type="radio" name="icons-style" value="line" checked data-icons-style>Line</label>
  <label><input type="radio" name="icons-style" value="fill" data-icons-style>Solid</label>
</div>`;

/** A reader can try each design at the top of the page. Each variant has its own matching HTML and React source. */
function preview(doc: IconDoc): string {
  const designs =
    doc.designs.length < 2
      ? ''
      : `<div class="cz-segmented icons-choices" role="radiogroup" aria-label="Design">
    ${doc.designs.map((design, index) => `<label title="${design.label}"><input type="radio" name="icons-design" value="${design.id}" aria-label="${design.label}"${index === 0 ? ' checked' : ''}>${iconSvg(doc, design, { size: 20 })}</label>`).join('')}
  </div>`;
  const samples = doc.designs.flatMap((design, index) =>
    [false, true].map((solid) => {
      const sample = iconSample(doc, design, solid);
      const attrs = `data-sample="${design.id}-${solid ? 'fill' : 'line'}"${index || solid ? ' hidden' : ''}`;
      return {
        drawing: `<div ${attrs}>${sample.html}<span>${design.label}</span></div>`,
        source: `<div ${attrs}>${frameworks(sample.react, sample.html)}</div>`,
      };
    }),
  );
  return `<div class="docs-lead docs-frame icons-demo" data-icon-demo="${doc.slug}" data-default-design="${doc.designs[0]?.id ?? doc.slug}">
    <div class="preview-tools">
      ${styles}
      <button class="cz-button" data-variant="ghost" data-tone="neutral" type="button" data-icon-replay>Replay</button>
      <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon data-invert aria-label="Invert preview theme" aria-pressed="false" title="Invert preview theme"><svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path fill="currentColor" d="M12 4a8 8 0 0 0 0 16Z"/></svg></button>
    </div>
    <div data-cz-detail="/docs/icons/">
      <div class="docs-preview">
        <div class="docs-preview-inner">${samples.map((sample) => sample.drawing).join('')}</div>
      </div>
    </div>
    <div class="icons-explore">
      ${designs}
      <a class="cz-button" data-variant="ghost" href="/icons/?q=${doc.slug}" data-gallery-link>Open gallery ${svg('arrow')}</a>
    </div>
    <div class="preview-source">${samples.map((sample) => sample.source).join('')}</div>
  </div>`;
}

const tools = (count: number): string => `<div class="icons-tools" data-icons-tools>
  <label class="icons-search">
    ${icon('i-search')}
    <input class="cz-input" type="search" placeholder="Search ${count} designs" aria-label="Search icons" autocomplete="off" spellcheck="false" enterkeyhint="search" data-icons-search>
  </label>
  ${styles}
  <label class="icons-size" for="icons-size">
    <span class="cz-sr">Icon size</span>
    <span class="cz-slider-wrap"><input class="cz-slider" id="icons-size" type="range" min="16" max="56" step="4" value="36" data-icons-size></span>
    <span aria-hidden="true" data-icons-value="size">36 px</span>
  </label>
</div>
<div class="icons-index-bar">
  <span role="status" data-icons-status>${count} designs</span>
  <a class="cz-button" data-variant="ghost" href="/icons/" data-gallery-link>Open gallery ${svg('arrow')}</a>
</div>`;

/** Every design remains a real link, including when scripting is disabled. */
function tile(doc: IconDoc, design: IconDesign): string {
  const component = reactName(doc, design);
  const keywords = searchTerms([doc.slug, doc.name, design.id, design.label, component, ...doc.tags].join(' '));
  const fragment = design.id === doc.slug ? '' : `#${design.id}`;
  return `<a class="icons-tile" href="${iconHref(doc.slug)}${fragment}" title="${component}" data-cz-origin data-icons-tile="${design.id}" data-motion-sheet="${iconSheet(doc)}" data-keywords="${[...new Set(keywords)].join(' ')}">
    <span class="icons-glyph" data-cz-preview>${iconSvg(doc, design)}</span>
    <span class="icons-tile-name">${design.label}</span>
  </a>`;
}
