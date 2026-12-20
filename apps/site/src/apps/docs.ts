import { icon } from '../blocks/kit.ts';
import { group, large, ribbon, small, titlebar, toggle, tool } from './chrome.ts';

/**
 * A document editor: a ribbon of commands over a page you can type into, a find bar that slides down over it and a
 * status bar that counts words as they change.
 */

const home = [
  group(
    'Clipboard',
    `${large('i-clipboard', 'Paste')}<div class="cz-ribbon-stack">${small('i-scissors', 'Cut')}${small('i-copy', 'Copy')}</div>`,
  ),
  group(
    'Font',
    `<div class="cz-ribbon-stack">
      <div class="cz-toolbar" role="toolbar" aria-label="Font">
        <button type="button" class="cz-button" data-variant="soft" data-size="sm" aria-haspopup="menu" popovertarget="DOC-font">Inter${icon('i-chevron', 'cz-chevron')}</button>
        <button type="button" class="cz-button" data-variant="soft" data-size="sm" aria-haspopup="menu" popovertarget="DOC-size">13${icon('i-chevron', 'cz-chevron')}</button>
      </div>
      <div class="cz-toolbar" role="toolbar" aria-label="Style" data-tips>
        ${toggle('i-bold', 'Bold ⌘B', false, ' data-command="bold"')}${toggle('i-italic', 'Italic ⌘I', false, ' data-command="italic"')}${toggle('i-underline', 'Underline ⌘U', false, ' data-command="underline"')}${toggle('i-strike', 'Strikethrough', false, ' data-command="strikeThrough"')}
      </div>
    </div>`,
  ),
  group(
    'Paragraph',
    `<div class="cz-ribbon-stack">
      <div class="cz-toolbar" role="toolbar" aria-label="Align" data-tips>
        <!-- biome-ignore lint/a11y/useSemanticElements: a group inside a toolbar, as WAI-ARIA writes it -->
        <div class="cz-toolbar-group" role="group" aria-label="Align" data-single>
          ${toggle('i-align-left', 'Align left', true, ' data-command="justifyLeft"')}${toggle('i-align-center', 'Centre', false, ' data-command="justifyCenter"')}${toggle('i-align-right', 'Align right', false, ' data-command="justifyRight"')}
        </div>
      </div>
      <div class="cz-toolbar" role="toolbar" aria-label="Lists" data-tips>
        ${tool('i-list', 'Bullets', ' data-command="insertUnorderedList"')}${tool('i-list-ordered', 'Numbering', ' data-command="insertOrderedList"')}${tool('i-indent', 'Indent', ' data-command="indent"')}
      </div>
    </div>`,
  ),
  group(
    'Styles',
    `${large('i-heading', 'Title', ' data-block="h2"')}${large('i-type', 'Heading', ' data-block="h3"')}${large('i-doc', 'Body', ' data-block="p"')}${large('i-quote', 'Quote', ' data-block="blockquote"')}`,
  ),
  group(
    'Editing',
    `${large('i-search', 'Find', ' data-open-find')}<div class="cz-ribbon-stack">${small('i-sync', 'Replace', ' data-open-find')}${small('i-cursor', 'Select all', ' data-command="selectAll"')}</div>`,
  ),
].join('');

const insert = [
  group('Tables', large('i-table', 'Table')),
  group('Pictures', `${large('i-image', 'Image')}${large('i-shapes', 'Shapes')}${large('i-chart', 'Chart')}`),
  group('Links', `${large('i-link', 'Link')}${large('i-comment', 'Comment')}`),
].join('');

const layout = [
  group('Page', `${large('i-frame', 'Margins')}${large('i-split', 'Columns')}${large('i-wrap', 'Breaks')}`),
  group('Arrange', `${large('i-layers', 'Bring forward')}${large('i-align-center', 'Align')}`),
].join('');

const review = [
  group('Proofing', `${large('i-spell', 'Spelling')}${large('i-text-size', 'Word count')}`),
  group(
    'Comments',
    `${large('i-comment', 'New comment')}<div class="cz-ribbon-stack">${small('i-chevron-left', 'Previous')}${small('i-chevron-right', 'Next')}</div>`,
  ),
  group(
    'Tracking',
    `<button type="button" class="cz-ribbon-large" aria-pressed="false" data-press>${icon('i-edit')}<span>Track changes</span></button>`,
  ),
].join('');

const view = [
  group('Views', `${large('i-eye', 'Read')}${large('i-doc', 'Print layout')}${large('i-globe', 'Web layout')}`),
  group('Zoom', `${large('i-zoom-in', 'Zoom')}${large('i-frame', 'Page width')}`),
].join('');

/** The document editor's window. */
export const docsApp = (id = 'docs'): string =>
  `
<div class="app app-docs" data-app="docs" id="${id}">
  ${titlebar({
    start: `<button type="button" class="cz-button" data-variant="ghost" data-size="sm">${icon('i-doc')}<span>Harbor docs</span></button>`,
    title: 'Proposal for Northwind Studio',
    state: 'Edited',
    end: `${tool('i-comment', 'Comments')}<button type="button" class="cz-button" data-size="sm">Share</button>`,
  })}
  ${ribbon(id, [
    ['Home', home],
    ['Insert', insert],
    ['Layout', layout],
    ['Review', review],
    ['View', view],
  ])}
  <div class="dx-desk">
    <div class="cz-findbar" data-target="${id}-page" data-loop="find" data-label-count="{n} of {total}" data-label-empty="No results" hidden>
      <div class="cz-findbar-row">
        <input class="cz-findbar-input" data-find placeholder="Find in the document" aria-label="Find">
        <span class="cz-findbar-count" data-find-count></span>
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find-option="case" aria-pressed="false" aria-label="Match case">${icon('i-type')}</button>
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="prev" aria-label="Previous match">${icon('i-chevron-left')}</button>
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="next" aria-label="Next match">${icon('i-chevron-right')}</button>
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="toggle-replace" aria-pressed="false" aria-label="Replace">${icon('i-sync')}</button>
        <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="close" aria-label="Close">${icon('i-close')}</button>
      </div>
      <div class="cz-findbar-row" data-row="replace" hidden>
        <input class="cz-findbar-input" data-replace placeholder="Replace with" aria-label="Replace with">
        <button type="button" class="cz-button" data-variant="soft" data-size="sm" data-find="replace">Replace</button>
        <button type="button" class="cz-button" data-variant="soft" data-size="sm" data-find="all">All</button>
      </div>
    </div>
    <article class="dx-page" id="${id}-page" contenteditable="true" spellcheck="false" aria-label="Document">
      <div class="dx-letterhead" contenteditable="false">${icon('i-layers')}Harbor</div>
      <h2 class="dx-title">Proposal for Northwind Studio</h2>
      <p class="dx-meta">Prepared by Harbor · 8 December 2026</p>
      <h3>What we heard</h3>
      <p>Northwind sends around forty invoices a month, each one drafted by hand from a spreadsheet. Payments arrive late because reminders go out only when someone remembers, and nobody can say on a Monday what the studio will be paid that week.</p>
      <h3>What we propose</h3>
      <p>Harbor drafts every invoice from the work you log, sends it on the day it is due and chases it politely until it is paid. You see the week's money on one screen.</p>
      <ul>
        <li>Invoices drafted from projects and hours, in your own template</li>
        <li>Reminders three days before and after the due date, in your voice</li>
        <li>Payments by card or bank transfer, straight to your account</li>
      </ul>
      <h3>Cost</h3>
      <table class="dx-table">
        <thead><tr><th>Plan</th><th>Invoices a month</th><th>Price</th></tr></thead>
        <tbody>
          <tr><td>Studio</td><td>Up to 50</td><td>$29 a month</td></tr>
          <tr><td>Team</td><td>Up to 250</td><td>$79 a month</td></tr>
        </tbody>
      </table>
      <p>We suggest the Studio plan for the first quarter. Every invoice Harbor chases is one less afternoon spent on admin, and the reminders alone usually bring payments in a week sooner.</p>
      <blockquote>Harbor paid for itself in the first month: three overdue invoices settled the week we switched it on.</blockquote>
      <h3>Next steps</h3>
      <p>If this works for you, we can import your clients and templates on Thursday and send the first invoices from Harbor on Monday.</p>
    </article>
  </div>
  <footer class="cz-statusbar">
    <div class="cz-statusbar-start">
      <span class="cz-status-item">Page 1 of 2</span>
      <span class="cz-status-item" data-roll id="${id}-words">0 words</span>
    </div>
    <div class="cz-statusbar-end">
      <button type="button" class="cz-status-item">English (UK)</button>
      <button type="button" class="cz-status-item">100%</button>
    </div>
  </footer>
</div>

<div class="cz-popover cz-menu" id="${id}-font" popover role="menu" aria-label="Font">
  <div role="group" aria-label="Fonts">
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="true">Inter</button>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false">Georgia</button>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false">Geist Mono</button>
  </div>
</div>
<div class="cz-popover cz-menu" id="${id}-size" popover role="menu" aria-label="Size">
  <div role="group" aria-label="Sizes">
    ${[11, 12, 13, 14, 16, 20, 24].map((size) => `<button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="${size === 13}">${size}</button>`).join('\n    ')}
  </div>
</div>`.replaceAll('DOC-', `${id}-`);

/** Plays the document editor: the ribbon formats the page, Find opens the find bar, and words are counted. */
export function wireDocs(root: HTMLElement): void {
  const id = root.id;
  const page = document.getElementById(`${id}-page`);
  const words = document.getElementById(`${id}-words`);
  const findbar = root.querySelector<HTMLElement>('.cz-findbar');
  const count = (): void => {
    const total = (page?.textContent?.match(/\S+/g) ?? []).length;
    if (words) words.textContent = `${total.toLocaleString('en-US')} words`;
  };
  count();
  let timer = 0;
  page?.addEventListener('input', () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(count, 250);
  });
  root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const button = target?.closest<HTMLElement>('button');
    if (!button) return;
    if (button.hasAttribute('data-open-find')) {
      findbar?.dispatchEvent(new CustomEvent('cz:find-open'));
      return;
    }
    if (button.hasAttribute('data-press')) {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
      return;
    }
    const command = button.dataset.command;
    const block = button.dataset.block;
    if (!command && !block) return;
    page?.focus();
    // The document is a contenteditable page; the browser's own editing commands are enough for a sample.
    const run = document.execCommand?.bind(document);
    if (command) run?.(command);
    if (block) run?.('formatBlock', false, block);
  });
}
