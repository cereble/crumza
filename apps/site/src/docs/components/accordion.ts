import type { ComponentDoc } from '../types.ts';

export const accordion: ComponentDoc = {
  slug: 'accordion',
  name: 'Accordion',
  group: 'Navigation',
  summary:
    'Shows and hides text, on native details. One wash glides over the headers, and an item opens on a spring and closes quicker as its chevron turns.',
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-accordion">
  <details open>
    <summary>What happens to my files when the trial ends?</summary>
    <div class="cz-accordion-panel"><div class="cz-accordion-body">They stay for 30 days. Pick a plan in that time and everything is where you left it.</div></div>
  </details>
  <details>
    <summary>Can I change plans later?</summary>
    <div class="cz-accordion-panel"><div class="cz-accordion-body">Yes. Changes take effect at once and the price is prorated.</div></div>
  </details>
  <details>
    <summary>Do you offer refunds?</summary>
    <div class="cz-accordion-panel"><div class="cz-accordion-body">Within 14 days of a payment, no questions asked.</div></div>
  </details>
</div>`,
      react: `
import { Accordion, AccordionItem } from './crumza/components/accordion';

export function Example() {
  return (
    <Accordion>
      <AccordionItem summary="What happens to my files when the trial ends?" defaultOpen>
        They stay for 30 days. Pick a plan in that time and everything is where you left it.
      </AccordionItem>
      <AccordionItem summary="Can I change plans later?">
        Yes. Changes take effect at once and the price is prorated.
      </AccordionItem>
      <AccordionItem summary="Do you offer refunds?">Within 14 days of a payment, no questions asked.</AccordionItem>
    </Accordion>
  );
}`,
    },
    {
      title: 'One at a time',
      description:
        'With <code>data-exclusive</code>, opening an item closes the open one at the same time, one still opening included, so only one is ever left open.',
      layout: 'stack',
      html: `
<div class="cz-accordion" data-exclusive>
  <details open>
    <summary>Who can see a shared board?</summary>
    <div class="cz-accordion-panel"><div class="cz-accordion-body">Anyone with its link can view it. Only members can edit.</div></div>
  </details>
  <details>
    <summary>How do I invite a member?</summary>
    <div class="cz-accordion-panel"><div class="cz-accordion-body">Open Members in the side nav and choose Invite.</div></div>
  </details>
  <details>
    <summary>Where do deleted files go?</summary>
    <div class="cz-accordion-panel"><div class="cz-accordion-body">To the bin, where they stay for 30 days.</div></div>
  </details>
</div>`,
      react: `
import { Accordion, AccordionItem } from './crumza/components/accordion';

export function Example() {
  return (
    <Accordion exclusive>
      <AccordionItem summary="Who can see a shared board?" defaultOpen>
        Anyone with its link can view it. Only members can edit.
      </AccordionItem>
      <AccordionItem summary="How do I invite a member?">Open Members in the side nav and choose Invite.</AccordionItem>
      <AccordionItem summary="Where do deleted files go?">To the bin, where they stay for 30 days.</AccordionItem>
    </Accordion>
  );
}`,
    },
  ],
  props: [
    {
      name: 'exclusive',
      html: 'data-exclusive',
      values: 'true, false',
      fallback: 'false',
      description: 'One item open at a time: opening one closes the open one at the same time.',
    },
    {
      name: 'summary (AccordionItem)',
      html: '&lt;summary&gt;',
      values: 'text or elements',
      description: 'The header, always in view. Pressing it opens or closes the item.',
    },
    {
      name: 'open (AccordionItem)',
      html: 'open',
      values: 'true, false',
      description: 'Whether the item is open, when the parent keeps it.',
    },
    {
      name: 'defaultOpen (AccordionItem)',
      html: 'open',
      values: 'true, false',
      fallback: 'false',
      description: 'Whether the item starts open, when it keeps its own state.',
    },
    {
      name: 'onOpenChange (AccordionItem)',
      html: '',
      values: '(open) => void',
      description:
        'Called when the item opens or closes, also when the browser opens it itself, as it does to show words found on the page.',
    },
  ],
  html: [
    'Each item is a <code>&lt;details&gt;</code> with its <code>&lt;summary&gt;</code>, then a <code>.cz-accordion-panel</code> holding a <code>.cz-accordion-body</code>. The panel is the part that opens and closes.',
    '<code>enhance()</code> wires every <code>.cz-accordion</code>. <code>accordion(root)</code> wires one and returns a function that undoes it.',
    'While an item moves it carries <code>data-opening</code> or <code>data-closing</code>. A press during the motion takes it back from where it got to, so no press is lost; React does the same.',
    'Items added later open and close like the first ones.',
  ],
  keyboard: [
    ['Enter or Space', 'Opens or closes the focused item.'],
    ['Tab', 'Moves to the next header, or into an open item.'],
  ],
  accessibility: [
    'Built on native <code>&lt;details&gt;</code> and <code>&lt;summary&gt;</code>: each header is focusable and announced as expanded or collapsed, with no extra ARIA.',
    'Without script the items still open and close, at once.',
    'Focus shows the way hover does, as a wash on the header.',
  ],
  notes: [
    '<code>Accordion</code> holds <code>AccordionItem</code>s, each a native <code>&lt;details&gt;</code> whose panel opens on a spring and closes quicker. Under reduced motion they open and close at once.',
    "An <code>AccordionItem</code>'s <code>onToggle</code> hears only its own item, not an item or a details element nested inside it.",
  ],
};
