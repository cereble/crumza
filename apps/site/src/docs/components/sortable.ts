import type { ComponentDoc } from '../types.ts';

export const sortable: ComponentDoc = {
  slug: 'sortable',
  name: 'Sortable',
  group: 'Display',
  summary:
    'A list you put in order by dragging, such as the slides of a deck or the steps of a flow: the others part around where the held item will land.',
  examples: [
    {
      description:
        'Press an item to choose it; drag it and it lifts while the others part, then everything settles into the new order. The keys move focus, and Alt with an arrow moves the item. There is no React component: React wires the same markup with <code>useBehavior</code>.',
      layout: 'block',
      html: `
<div class="cz-sortable" role="listbox" aria-label="Steps" data-label-moved="{name}, moved to {position} of {total}" style="max-inline-size: 320px">
  <div role="option" style="padding: 4px 8px" aria-selected="true" tabindex="0">Draft the invoice</div>
  <div role="option" style="padding: 4px 8px" aria-selected="false" tabindex="-1">Check the amounts</div>
  <div role="option" style="padding: 4px 8px" aria-selected="false" tabindex="-1">Send it to the client</div>
  <div role="option" style="padding: 4px 8px" aria-selected="false" tabindex="-1">Mark it paid</div>
</div>`,
      react: `
import { useRef } from 'react';
import { sortable } from './crumza/components/sortable';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, sortable);
  const steps = ['Draft the invoice', 'Check the amounts', 'Send it to the client', 'Mark it paid'];
  return (
    <div
      ref={ref}
      className="cz-sortable"
      role="listbox"
      aria-label="Steps"
      data-label-moved="{name}, moved to {position} of {total}"
      style={{ maxInlineSize: 320 }}
    >
      {steps.map((step, i) => (
        <div key={step} role="option" style={{ padding: '4px 8px' }} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
          {step}
        </div>
      ))}
    </div>
  );
}`,
    },
    {
      title: 'A row',
      description:
        'With <code>data-orientation="horizontal"</code> the items run in a row: drag them sideways, and Left and Right move focus. On a right-to-left page the row starts on the right, and the keys and the drag mirror with it.',
      layout: 'block',
      html: `
<div class="cz-sortable" role="listbox" aria-label="Columns" data-orientation="horizontal" data-label-moved="{name}, moved to {position} of {total}">
  <div role="option" style="padding: 4px 8px" aria-selected="true" tabindex="0">Name</div>
  <div role="option" style="padding: 4px 8px" aria-selected="false" tabindex="-1">Client</div>
  <div role="option" style="padding: 4px 8px" aria-selected="false" tabindex="-1">Amount</div>
  <div role="option" style="padding: 4px 8px" aria-selected="false" tabindex="-1">Due</div>
</div>`,
      react: `
import { useRef } from 'react';
import { sortable } from './crumza/components/sortable';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, sortable);
  const columns = ['Name', 'Client', 'Amount', 'Due'];
  return (
    <div
      ref={ref}
      className="cz-sortable"
      role="listbox"
      aria-label="Columns"
      data-orientation="horizontal"
      data-label-moved="{name}, moved to {position} of {total}"
    >
      {columns.map((column, i) => (
        <div key={column} role="option" style={{ padding: '4px 8px' }} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
          {column}
        </div>
      ))}
    </div>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-sortable</code>. <code>sortable(root)</code> wires one and returns a function that undoes it: a drag in progress ends where it is, items still springing into place land, and the attributes the behaviour set come back as they were. In React, <code>useBehavior(ref, sortable)</code> from <code>./crumza/lib/react</code> does both for you.',
    'Every child element of the list is an item, whatever it is: a step, a slide preview, a row. Style the items yourself; the list lays them out with <code>--cz-sortable-gap</code> between them. The behaviour gives an item without them <code>tabindex</code> (0 on the chosen one, or on the first while none is chosen) and <code>aria-selected="false"</code>, also as items come and go later, and one plate glides to the chosen item.',
    'Choosing an item fires <code>cz:select</code> on it, bubbling, with <code>{ item, index }</code>: the item and its place in the list, from 0.',
    'A drag or Alt with an arrow key moves an item and fires <code>cz:reorder</code> on it, bubbling, with <code>{ item, index }</code> (the type <code>SortDetail</code>): the item and its new place, from 0. The item is already in its new place in the page when the event fires.',
    '<code>data-orientation="horizontal"</code> lays the items in a row and turns the drag and the keys sideways. It is read as each drag starts, so a list that turns into a row on a narrow screen drags the right way. While an item is held it carries <code>data-lifted</code>, and the list <code>data-dragging</code>.',
  ],
  keyboard: [
    [
      'Arrow Down or Arrow Up',
      'Moves focus and the choice to the next or previous item, stopping at the ends. In a row, Arrow Right and Arrow Left instead, swapped on a right-to-left page.',
    ],
    ['Home or End', 'Moves focus and the choice to the first or last item.'],
    ['Enter or Space', 'Chooses the focused item.'],
    [
      'Alt and an arrow',
      'Moves the focused item one place, along the list or the row, fires <code>cz:reorder</code> and says the move aloud.',
    ],
  ],
  accessibility: [
    'Give the list a role that fits what it holds, such as <code>role="listbox"</code> with <code>role="option"</code> items, and an <code>aria-label</code>; the behaviour sets neither.',
    'The list is one Tab stop: the chosen item, or the first while none is chosen. <code>aria-selected</code> follows the choice.',
    'A move by the keys is said aloud, politely, with the words of <code>data-label-moved</code> on the list. <code>{name}</code> is the item\'s <code>aria-label</code> or else its text, <code>{position}</code> its new place counted from 1, and <code>{total}</code> the number of items: <code>data-label-moved="{name}, moved to {position} of {total}"</code>.',
    'The plate is hidden from assistive technology.',
  ],
  notes: [
    'On a touch screen a tap chooses an item, a quick swipe scrolls the list, and a finger that rests on an item lifts it to drag.',
    "The held item keeps between the centres of the first and last items, and a neighbour stands aside once the held item's middle reaches its middle. The maths lives in <code>lib/reorder</code>, which document tabs and the tree share.",
    'In React, the behaviour moves item elements itself. Keep the items in your state with a stable <code>key</code> each, and on <code>cz:reorder</code> move the item in your state too, so the next render agrees with the page. Listen with <code>addEventListener</code> on the ref, since React has no props for <code>cz:*</code> events.',
  ],
  mistakes: [
    'Wrapping the items in another element makes that wrapper the only item; put the items straight in <code>.cz-sortable</code>.',
    "Without <code>data-label-moved</code> on the list, a move by Alt and an arrow is silent for a screen reader, and the console warns once; write the words in the page's language.",
    'An item whose <code>aria-label</code> holds its place, such as "Slide 1, Intro", keeps saying its old place after a move; rewrite the labels on <code>cz:reorder</code>.',
    'A row written without <code>data-orientation="horizontal"</code> drags and moves up and down; set it on every list laid out sideways.',
  ],
};
