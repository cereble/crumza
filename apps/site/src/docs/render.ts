import { highlight, type Lang } from './highlight.ts';
import type { Example, Prop } from './types.ts';

export const icon = (name: string): string => `<svg class="cz-icon" aria-hidden="true"><use href="#${name}"/></svg>`;

const COPY_GLYPH =
  '<svg class="cz-icon docs-copy-glyph" viewBox="0 0 24 24" aria-hidden="true"><g class="docs-copy-idle"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></g><path class="docs-copy-done" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** The button that copies the code beside it. */
export const copyButton = (label = 'Copy code'): string =>
  `<button type="button" class="cz-button docs-copy" data-variant="ghost" data-tone="neutral" data-icon data-size="sm" aria-label="${label}">${COPY_GLYPH}</button>`;

/** Strips the indent every line shares, and blank lines at either end. */
export function dedent(text: string): string {
  const lines = text
    .replace(/^\s*\n/, '')
    .replace(/\s+$/, '')
    .split('\n');
  const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => /^ */.exec(line)?.[0].length ?? 0));
  return lines.map((line) => line.slice(indent)).join('\n');
}

const pre = (source: string, lang: Lang): string =>
  `<pre class="docs-pre" data-lang="${lang}"><code>${highlight(dedent(source), lang)}</code></pre>`;

let groups = 0;

const MANAGERS = ['npm', 'pnpm', 'yarn', 'bun'] as const;
type Manager = (typeof MANAGERS)[number];
const RUN: Readonly<Record<Manager, string>> = {
  npm: 'npx crumza',
  pnpm: 'pnpm crumza',
  yarn: 'yarn crumza',
  bun: 'bunx crumza',
};
const INSTALL: Readonly<Record<Manager, string>> = {
  npm: 'npm i crumza',
  pnpm: 'pnpm add crumza',
  yarn: 'yarn add crumza',
  bun: 'bun add crumza',
};

/** A line of a command in one package manager's words. */
const inManager = (line: string, manager: Manager): string =>
  line.startsWith(INSTALL.npm)
    ? INSTALL[manager] + line.slice(INSTALL.npm.length)
    : line.startsWith(RUN.npm)
      ? RUN[manager] + line.slice(RUN.npm.length)
      : line;

/** Crumza's commands in npm, pnpm, yarn and bun, with the visitor's choice remembered across the whole site. */
function commands(source: string): string {
  const name = `docs-pm-${++groups}`;
  const lines = dedent(source).split('\n');
  return `<div class="docs-code docs-frameworks">
  <div class="docs-code-bar">
    <div class="cz-segmented" role="radiogroup" aria-label="Package manager">
      ${MANAGERS.map((manager) => `<label><input type="radio" name="${name}" value="${manager}" data-pm-choice>${manager}</label>`).join('')}
    </div>
    ${copyButton()}
  </div>
  ${MANAGERS.map((manager) => `<div class="docs-code-panel" data-pm="${manager}">${pre(lines.map((line) => inManager(line, manager)).join('\n'), 'sh')}</div>`).join('\n  ')}
</div>`;
}

/** A block of code with a copy button. Crumza's own commands come in every package manager's words. */
export function code(source: string, lang: Lang, label?: string): string {
  if (lang === 'sh' && !label && /^(npx crumza|npm i crumza)/m.test(dedent(source))) return commands(source);
  return `<div class="docs-code">${label ? `<p class="docs-code-label">${label}</p>` : ''}${copyButton()}${pre(source, lang)}</div>`;
}

/**
 * React and HTML for the same thing, with the visitor's choice of the two remembered across the whole site. Without
 * script nothing can make that choice, so both show, each under its name (docs.css).
 */
export function frameworks(react: string, html: string): string {
  const name = `docs-fw-${++groups}`;
  return `<div class="docs-code docs-frameworks">
  <div class="docs-code-bar">
    <div class="cz-segmented" role="radiogroup" aria-label="Code for">
      <label><input type="radio" name="${name}" value="html" data-framework-choice>HTML</label>
      <label><input type="radio" name="${name}" value="react" data-framework-choice>React</label>
    </div>
    ${copyButton()}
  </div>
  <div class="docs-code-panel" data-framework="html">${pre(html, 'html')}</div>
  <div class="docs-code-panel" data-framework="react">${pre(react, 'tsx')}</div>
</div>`;
}

/**
 * An example: the live preview, then its code in React and HTML. `detail` names the page a preview shares its
 * picture with as the page opens (data-cz-detail): a component page's lead example, from the components index.
 */
export function example(item: Example, id?: string, detail?: string): string {
  const head = item.title
    ? `<h3 class="docs-h3"${id ? ` id="${id}"` : ''}>${item.title}</h3>${item.description ? `<p>${item.description}</p>` : ''}`
    : item.description
      ? `<p>${item.description}</p>`
      : '';
  const name = `preview-${++groups}`;
  return `<div class="docs-example">
  ${head}
  <div class="docs-frame">
    <div class="preview-tools">
      <div class="cz-segmented" data-size-choice role="radiogroup" aria-label="Preview density">
        <label><input type="radio" name="${name}" value="desktop">Desktop</label>
        <label><input type="radio" name="${name}" value="comfortable" checked>Comfortable</label>
      </div>
      <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon data-invert aria-label="Invert preview theme" aria-pressed="false" title="Invert preview theme"><svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path fill="currentColor" d="M12 4a8 8 0 0 0 0 16Z"/></svg></button>
      <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-expand aria-controls="${name}-source" aria-expanded="${!id}">${icon('i-code')}<span>${id ? 'Show' : 'Hide'} code</span></button>
    </div>
    <div class="docs-preview" data-layout="${item.layout ?? 'row'}" data-cz-density="comfortable"${detail ? ` data-cz-detail="${detail}"` : ''}>
      <div class="docs-preview-inner">
${dedent(item.html)}
      </div>
    </div>
    <div class="preview-source" id="${name}-source">${frameworks(item.react, item.code ?? item.html)}</div>
  </div>
</div>`;
}

// A value breaks only between its words, so a type such as { value, label }[] never splits at its brackets.
const unbroken = (html: string): string =>
  html
    .split(/(<[^>]+>)/)
    .map((part) =>
      part.startsWith('<') ? part : part.replace(/\S+/g, (word) => `<span class="docs-word">${word}</span>`),
    )
    .join('');

/** The React props, each beside its HTML counterpart. A column shows only when some prop fills it. */
export function propsTable(props: readonly Prop[]): string {
  const html = props.some((prop) => prop.html);
  const defaults = props.some((prop) => prop.fallback);
  const code = (text: string | undefined): string => (text ? `<code>${text}</code>` : '');
  // The labels name a cell when a narrow column stacks each prop's cells.
  const row = (prop: Prop): string =>
    [
      `<td class="docs-p-name">${code(prop.name)}</td>`,
      html ? `<td class="docs-p-html" data-label="In HTML">${code(prop.html)}</td>` : '',
      `<td class="docs-p-values"><span class="docs-type">${unbroken(prop.values)}</span>${prop.description ? `<span class="docs-cell-note">${prop.description}</span>` : ''}</td>`,
      defaults ? `<td class="docs-p-default" data-label="Default">${code(prop.fallback)}</td>` : '',
    ].join('');
  return `<div class="cz-table-scroll docs-table docs-props"><table class="cz-table">
  <thead><tr><th scope="col">Prop</th>${html ? '<th scope="col">In HTML</th>' : ''}<th scope="col">Values</th>${defaults ? '<th scope="col">Default</th>' : ''}</tr></thead>
  <tbody>
    ${props.map((prop) => `<tr>${row(prop)}</tr>`).join('\n    ')}
  </tbody>
</table></div>`;
}

/** Keys, as they read on a keyboard, and what they do. */
export function keyboardTable(keys: readonly (readonly [string, string])[]): string {
  const keycaps = (combo: string): string =>
    combo
      .split(' or ')
      .map((part) =>
        part
          .split('+')
          .map((key) => `<kbd class="cz-kbd">${key.trim()}</kbd>`)
          .join(' '),
      )
      .join(' <span class="docs-or">or</span> ');
  return `<div class="cz-table-scroll docs-table"><table class="cz-table">
  <thead><tr><th scope="col">Key</th><th scope="col">What it does</th></tr></thead>
  <tbody>
    ${keys.map(([combo, action]) => `<tr><td class="docs-keys">${keycaps(combo)}</td><td>${action}</td></tr>`).join('\n    ')}
  </tbody>
</table></div>`;
}

/** Names as code: "a, b" as two names, "a to b" as a range between two. */
export const names = (text: string): string =>
  text
    .split(', ')
    .map((part) =>
      part
        .split(' to ')
        .map((name) => `<code>${name.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`)
        .join(' to '),
    )
    .join(' ');

/** Paragraphs or a short list. */
export const list = (items: readonly string[]): string =>
  items.length === 1
    ? `<p>${items[0]}</p>`
    : `<ul class="docs-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

/** A quiet aside on a tinted panel. */
export const note = (html: string): string => `<div class="docs-note">${html}</div>`;

/**
 * Code in a sentence, such as a whole inline script, given places to wrap: after the punctuation that ends a step
 * (`.`, `,`, `;`, an opening bracket, `=`) and after a closing `>`. A line then turns where code reads naturally
 * rather than spilling out of the page or splitting a name. Blocks of code (<pre>) scroll instead and stay as they are.
 */
export function wrappable(html: string): string {
  return html
    .split(/(<pre\b[\s\S]*?<\/pre>)/)
    .map((part) =>
      part.startsWith('<pre')
        ? part
        : part.replace(/<code>([^<]*)<\/code>/g, (_, text: string) => {
            const marked = text.replace(/(&gt;|&[#\w]+;|[.,;([{=])/g, (mark: string) =>
              mark === '&gt;' || mark.length === 1 ? `${mark}<wbr>` : mark,
            );
            return `<code>${marked.replace(/(?:<wbr>)+$/, '')}</code>`;
          }),
    )
    .join('');
}

const ENTITIES: Readonly<Record<string, string>> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Text with its HTML entities turned back into the characters they stand for. */
export const decode = (text: string): string =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (!name.startsWith('#')) return ENTITIES[name.toLowerCase()] ?? whole;
    const point = /^#x/i.test(name) ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
    return String.fromCodePoint(point);
  });

/** Text without its tags, entities decoded. */
export const plain = (html: string): string => decode(html.replace(/<[^>]+>/g, ''));

/** An address-safe id from a title. */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
