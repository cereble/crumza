import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const pagination: ComponentDoc = {
  slug: 'pagination',
  name: 'Pagination',
  group: 'Navigation',
  summary:
    'Moves through pages. One plate rests on the current page and follows the pointer; the arrows nudge toward where they go and rest at either end.',
  examples: [
    {
      html: `
<nav class="cz-pagination" aria-label="Pages">
  <button type="button" class="cz-page" data-step="prev" aria-label="Previous page">${svg('chevron-left')}</button>
  <button type="button" class="cz-page" data-page="1">1</button>
  <button type="button" class="cz-page" data-page="2" aria-current="page">2</button>
  <button type="button" class="cz-page" data-page="3">3</button>
  <button type="button" class="cz-page" data-page="4">4</button>
  <button type="button" class="cz-page" data-page="5">5</button>
  <button type="button" class="cz-page" data-step="next" aria-label="Next page">${svg('chevron-right')}</button>
</nav>`,
      react: `
import { Pagination } from './crumza/components/pagination';

export function Example() {
  return (
    <Pagination
      aria-label="Pages"
      labels={{ previous: 'Previous page', next: 'Next page' }}
      count={5}
      defaultPage={2}
    />
  );
}`,
    },
    {
      title: 'Many pages',
      description:
        'Past seven pages the row keeps seven places: the first and last page, the current one with one on either side, and a gap for each run left out. React redraws the row as the page changes; in plain HTML, draw it again on <code>cz:page</code>.',
      html: `
<nav class="cz-pagination" aria-label="Pages">
  <button type="button" class="cz-page" data-step="prev" aria-label="Previous page">${svg('chevron-left')}</button>
  <button type="button" class="cz-page" data-page="1">1</button>
  <span class="cz-page-gap" aria-hidden="true">…</span>
  <button type="button" class="cz-page" data-page="9">9</button>
  <button type="button" class="cz-page" data-page="10" aria-current="page">10</button>
  <button type="button" class="cz-page" data-page="11">11</button>
  <span class="cz-page-gap" aria-hidden="true">…</span>
  <button type="button" class="cz-page" data-page="20">20</button>
  <button type="button" class="cz-page" data-step="next" aria-label="Next page">${svg('chevron-right')}</button>
</nav>`,
      react: `
import { useState } from 'react';
import { Pagination } from './crumza/components/pagination';

export function Example() {
  const [page, setPage] = useState(10);
  return (
    <Pagination
      aria-label="Pages"
      labels={{ previous: 'Previous page', next: 'Next page' }}
      count={20}
      page={page}
      onPageChange={setPage}
    />
  );
}`,
    },
  ],
  props: [
    {
      name: 'count',
      html: '',
      values: 'a whole number',
      description: 'How many pages there are. Up to seven, every page shows; past seven, gaps fill the middle.',
    },
    { name: 'page', html: '', values: 'a page, from 1', description: 'The current page, when the parent keeps it.' },
    {
      name: 'defaultPage',
      html: 'aria-current="page"',
      values: 'a page, from 1',
      fallback: '1',
      description:
        'The page shown first, when the pagination keeps its own. In plain HTML, the current page carries it.',
    },
    { name: 'onPageChange', html: '', values: '(page) => void', description: 'Called with the new page.' },
    {
      name: 'aria-label',
      html: 'aria-label',
      values: 'words',
      description: 'The name of the navigation, in your language, such as Pages. Required in React.',
    },
    {
      name: 'labels',
      html: 'aria-label',
      values: '{ previous, next }',
      description:
        "The arrows' names, in your language, such as Previous page and Next page (the type <code>PaginationLabels</code>). In plain HTML, write <code>aria-label</code> on each arrow.",
    },
  ],
  html: [
    'Buttons with <code>data-page</code> become the current page when pressed, and the arrows, <code>data-step="prev"</code> and <code>data-step="next"</code>, step between them. The arrows are disabled at either end.',
    "Each change fires <code>cz:page</code> on the nav, with <code>{ page }</code>: the new page's <code>data-page</code>, as text.",
    'The row is the markup you write: the behaviour moves the current page among its buttons, and never adds pages or moves the gaps. Past seven pages, draw the row again on <code>cz:page</code>, or use links.',
    'Pages and arrows can be links instead, <code>a.cz-page</code> with an <code>href</code>: they go to their page on their own, and the plate still rests on the one with <code>aria-current="page"</code>. A page with <code>aria-disabled="true"</code> goes nowhere when pressed, a link included.',
    '<code>enhance()</code> wires every <code>.cz-pagination</code>. <code>pagination(root)</code> wires one and returns a function that undoes it. <code>nav(root, items)</code>, from the same file, gives any list of links or buttons marked with <code>aria-current</code> the same plate; <code>items</code> is a selector, <code>a, button</code> by default.',
  ],
  keyboard: [
    ['Tab', 'Moves between the arrows and the pages, skipping a disabled arrow.'],
    ['Enter or Space', 'Goes to the focused page, or steps with the focused arrow.'],
  ],
  accessibility: [
    'A <code>&lt;nav&gt;</code> named by its <code>aria-label</code>. The current page has <code>aria-current="page"</code>.',
    'The arrows are named by <code>labels</code> in React and by their own <code>aria-label</code> in HTML. When the arrow in hand turns disabled at an end, focus moves to the page first, so it is never lost.',
    'The gaps are hidden from assistive technology.',
  ],
  notes: ['The arrows point the other way on a right-to-left page, and nudge toward where they go on hover and focus.'],
  mistakes: [
    "A React <code>Pagination</code> without <code>aria-label</code> and <code>labels</code> does not compile: it has no words of its own. Pass the nav's name and both arrows' names in your language.",
    'Arrows written without an <code>aria-label</code> in plain HTML are announced as unnamed buttons; name each one, as the example does.',
  ],
};
