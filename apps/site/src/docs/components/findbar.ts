import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

const UP = '<path d="M6 15l6-6 6 6"/>';
const up = `<svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true">${UP}</svg>`;
const upJsx = `<svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">${UP.replace('"/>', '" />')}</svg>`;

const PROSE = `<h3>Invoices</h3>
    <p>Every invoice is drafted from the hours you log and sent on the day it is due.</p>
    <p>A reminder follows three days after an invoice falls due, and again a week later.</p>
    <p>Paid invoices move to the archive, where a search finds any invoice by client or number.</p>`;

export const findbar: ComponentDoc = {
  slug: 'findbar',
  name: 'Find bar',
  group: 'Navigation',
  summary:
    'Find and replace inside a document: matches light up where they are, a plate glides from one to the next, and the count rolls.',
  examples: [
    {
      layout: 'block',
      description:
        'Type to find; Enter and Shift Enter step through the matches. Escape closes the bar, and Cmd or Ctrl F inside the document opens it again. The bar searches the element its <code>data-target</code> names and never rewrites it: matches are the browser’s own highlights. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<div style="position: relative; block-size: 240px; overflow: auto">
  <div class="cz-findbar" data-target="find-doc" data-label-count="{n} of {total}" data-label-empty="No results">
    <div class="cz-findbar-row">
      <input class="cz-findbar-input" data-find placeholder="Find in the document" aria-label="Find">
      <span class="cz-findbar-count" data-find-count></span>
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="prev" aria-label="Previous match">${up}</button>
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="next" aria-label="Next match">${svg('chevron')}</button>
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="close" aria-label="Close">${svg('close')}</button>
    </div>
  </div>
  <article id="find-doc" tabindex="0" style="padding: 48px 16px 16px">
    ${PROSE}
  </article>
</div>`,
      react: `
import { useId, useRef } from 'react';
import { findbar } from './crumza/components/findbar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const doc = useId();
  useBehavior(ref, findbar);
  return (
    <div style={{ position: 'relative', blockSize: 240, overflow: 'auto' }}>
      <div ref={ref} className="cz-findbar" data-target={doc} data-label-count="{n} of {total}" data-label-empty="No results">
        <div className="cz-findbar-row">
          <input className="cz-findbar-input" data-find="" placeholder="Find in the document" aria-label="Find" />
          <span className="cz-findbar-count" data-find-count="" />
          <button type="button" className="cz-button" data-variant="ghost" data-icon="" data-size="sm" data-find="prev" aria-label="Previous match">
            ${upJsx}
          </button>
          <button type="button" className="cz-button" data-variant="ghost" data-icon="" data-size="sm" data-find="next" aria-label="Next match">
            ${jsx('chevron')}
          </button>
          <button type="button" className="cz-button" data-variant="ghost" data-icon="" data-size="sm" data-find="close" aria-label="Close">
            ${jsx('close')}
          </button>
        </div>
      </div>
      <article id={doc} tabIndex={0} style={{ padding: '48px 16px 16px' }}>
        <h3>Invoices</h3>
        <p>Every invoice is drafted from the hours you log and sent on the day it is due.</p>
        <p>A reminder follows three days after an invoice falls due, and again a week later.</p>
        <p>Paid invoices move to the archive, where a search finds any invoice by client or number.</p>
      </article>
    </div>
  );
}`,
    },
    {
      title: 'Options and replace',
      layout: 'block',
      description:
        'Toggles with <code>data-find-option</code> refine the search: <code>case</code>, <code>word</code> and <code>regex</code>. A second row with <code>data-row="replace"</code> replaces the current match, or all of them, with its field’s words; a <code>data-find="toggle-replace"</code> button shows and hides it. Start the bar with <code>hidden</code> and open it with a <code>cz:find-open</code> event, as an app’s Find command does.',
      html: `
<div style="position: relative; block-size: 260px; overflow: auto">
  <div class="cz-findbar" data-target="find-doc-2" data-label-count="{n} of {total}" data-label-empty="No results">
    <div class="cz-findbar-row">
      <input class="cz-findbar-input" data-find placeholder="Find" aria-label="Find">
      <span class="cz-findbar-count" data-find-count></span>
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find-option="case" aria-pressed="false" aria-label="Match case">Aa</button>
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find-option="word" aria-pressed="false" aria-label="Whole word">${svg('hash')}</button>
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-find="toggle-replace" aria-pressed="true" aria-label="Replace">${svg('edit')}</button>
    </div>
    <div class="cz-findbar-row" data-row="replace">
      <input class="cz-findbar-input" data-replace placeholder="Replace with" aria-label="Replace with">
      <button type="button" class="cz-button" data-variant="soft" data-size="sm" data-find="replace">Replace</button>
      <button type="button" class="cz-button" data-variant="soft" data-size="sm" data-find="all">All</button>
    </div>
  </div>
  <article id="find-doc-2" tabindex="0" style="padding: 88px 16px 16px">
    ${PROSE}
  </article>
</div>`,
      react: `
import { useId, useRef } from 'react';
import { findbar } from './crumza/components/findbar';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const doc = useId();
  useBehavior(ref, findbar);
  return (
    <div style={{ position: 'relative', blockSize: 260, overflow: 'auto' }}>
      <div ref={ref} className="cz-findbar" data-target={doc} data-label-count="{n} of {total}" data-label-empty="No results">
        <div className="cz-findbar-row">
          <input className="cz-findbar-input" data-find="" placeholder="Find" aria-label="Find" />
          <span className="cz-findbar-count" data-find-count="" />
          <button type="button" className="cz-button" data-variant="ghost" data-icon="" data-size="sm" data-find-option="case" aria-pressed="false" aria-label="Match case">
            Aa
          </button>
          <button type="button" className="cz-button" data-variant="ghost" data-icon="" data-size="sm" data-find-option="word" aria-pressed="false" aria-label="Whole word">
            ${jsx('hash')}
          </button>
          <button type="button" className="cz-button" data-variant="ghost" data-icon="" data-size="sm" data-find="toggle-replace" aria-pressed="true" aria-label="Replace">
            ${jsx('edit')}
          </button>
        </div>
        <div className="cz-findbar-row" data-row="replace">
          <input className="cz-findbar-input" data-replace="" placeholder="Replace with" aria-label="Replace with" />
          <button type="button" className="cz-button" data-variant="soft" data-size="sm" data-find="replace">
            Replace
          </button>
          <button type="button" className="cz-button" data-variant="soft" data-size="sm" data-find="all">
            All
          </button>
        </div>
      </div>
      <article id={doc} tabIndex={0} style={{ padding: '88px 16px 16px' }}>
        <h3>Invoices</h3>
        <p>Every invoice is drafted from the hours you log and sent on the day it is due.</p>
        <p>A reminder follows three days after an invoice falls due, and again a week later.</p>
        <p>Paid invoices move to the archive, where a search finds any invoice by client or number.</p>
      </article>
    </div>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-findbar</code>. <code>findbar(root)</code> wires one and returns a function that undoes it: the highlights, the plate and the styles it gave the searched element go.',
    '<code>data-target</code> names the element to search by its id. While the bar is wired that element is a layer of its own, holding the plate behind its words: it gets <code>position: relative</code> when it had no position, and <code>isolation: isolate</code>. Both are set once, as the bar is wired, so no search moves the page.',
    'Inside the bar: the field is <code>.cz-findbar-input</code> with <code>data-find</code>; <code>data-find-count</code> marks the count; buttons with <code>data-find="next"</code>, <code>"prev"</code> and <code>"close"</code> step and close; toggles with <code>data-find-option="case"</code>, <code>"word"</code> or <code>"regex"</code> and <code>aria-pressed</code> refine the search. A <code>.cz-findbar-row</code> with <code>data-row="replace"</code> holds a <code>.cz-findbar-input</code> with <code>data-replace</code> and buttons with <code>data-find="replace"</code> and <code>"all"</code>; <code>data-find="toggle-replace"</code> shows and hides it.',
    'Write <code>hidden</code> on the bar to start it closed. Cmd or Ctrl F inside the searched element, or a <code>cz:find-open</code> event on the bar, opens it, with the page’s selected words in the field.',
    'Each search fires <code>cz:find</code> on the bar, bubbling, with <code>{ query, count, index }</code> (the type <code>FindDetail</code>): the words, how many matches, and the current one from 0, or -1.',
    'The count’s words come from the bar: <code>data-label-count</code> (<code>{n}</code> is the current match, <code>{total}</code> how many) and <code>data-label-empty</code>, shown when nothing matches. While it rolls it carries <code>data-value</code>, the words it is rolling to.',
  ],
  keyboard: [
    ['Cmd or Ctrl F', 'Inside the searched element, opens the bar and puts focus in its field.'],
    [
      'Enter or Shift Enter',
      'In the field, moves to the next or the previous match, round from the last to the first.',
    ],
    ['Escape', 'Closes the bar and puts focus back where it was.'],
  ],
  accessibility: [
    'The count is a status region (<code>role="status"</code>, unless it has a role), so the number of matches is read out as it changes, once: it is <code>aria-busy</code> while it rolls.',
    'A query that finds nothing, or a pattern that cannot be read, sets <code>aria-invalid="true"</code> on the field, which also tints it.',
    'Name the field, and every icon button, with <code>aria-label</code>. Option toggles are buttons with <code>aria-pressed</code>, which the bar keeps up to date.',
    'Matches are the browser’s highlights and the plate is hidden from assistive technology, so the document reads as it did.',
  ],
  notes: [
    'In React, render the markup and wire it with <code>useBehavior(ref, findbar)</code>. The searched element can be anything React renders; the bar searches it again as its text changes.',
    'The bar is placed over the top end of its nearest positioned ancestor. Give the searched element room at its top, as the examples do, or put the bar where it covers nothing.',
    'The plate glides between matches with the edge in front leading. Where the browser has no highlights, only the current match shows, under the plate. Where something with a background of its own, such as a table cell, lies over the plate, the current match is lit in place in the plate’s colour instead, through the <code>cz-find-current</code> highlight.',
    'Whole word knows words in every script, Cyrillic, Greek, Arabic and the rest: a match may not touch a letter, a digit or an underscore on either side.',
    'Before it replaces, the bar checks that each match still holds its words, since the page may have changed since the last search, and joins up only the text it replaced, so text nodes elsewhere stay as they are. Two bars on one page keep each other’s matches lit.',
    'Replace writes into the searched element’s text itself. In React, offer it only over content React does not render, such as a <code>contenteditable</code> document; finding alone changes nothing.',
  ],
  mistakes: [
    '<code>cz:find</code> bubbles; with more than one bar on the page, a listener above them should check that <code>event.target</code> is its own bar.',
    'A bar whose <code>data-target</code> names no element finds nothing; give the searched element an id and name it.',
    'Without <code>data-label-count</code> and <code>data-label-empty</code> the count stays empty and the console names what to add; write both in the page’s language.',
    'A bar outside a positioned ancestor is placed against the page; put it in the same positioned box as what it searches.',
    'Replace rewrites the words on the page, not what a part keeps behind them: over a spreadsheet, or any part that keeps its own values, it changes what the cells show and not what they hold. Offer find only there, without the replace row, or handle replace yourself, writing each value the way that part takes one.',
  ],
};
