import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const card: ComponentDoc = {
  slug: 'card',
  name: 'Card',
  group: 'Display',
  summary:
    'Groups related content on a step of tone, with no line and no lift. A card that acts rises a little under the pointer, carries a soft light that follows it, and nudges its arrow.',
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-card">
  <span class="cz-card-title">Invoice 2041</span>
  <p class="cz-card-text">Sent to Asha Rao on 12 November.</p>
  <div class="cz-card-actions">
    <button type="button" class="cz-button" data-variant="solid" data-size="sm">Download</button>
    <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-size="sm">View</button>
  </div>
</div>`,
      react: `
import { Button } from './crumza/components/button';
import { Card } from './crumza/components/card';

export function Example() {
  return (
    <Card>
      <span className="cz-card-title">Invoice 2041</span>
      <p className="cz-card-text">Sent to Asha Rao on 12 November.</p>
      <div className="cz-card-actions">
        <Button size="sm">Download</Button>
        <Button variant="ghost" tone="neutral" size="sm">
          View
        </Button>
      </div>
    </Card>
  );
}`,
    },
    {
      title: 'As a link',
      description:
        'Drawn as a link, <code>&lt;a class="cz-card"&gt;</code> or <code>render="a"</code> in React, it rises a little under the pointer, a soft light follows the pointer across it, and its arrow nudges toward where it goes. It sinks a touch when pressed.',
      layout: 'stack',
      html: `
<a class="cz-card" href="#billing">
  <span style="display: flex; align-items: center; justify-content: space-between"><span class="cz-card-title">Billing</span>${svg('arrow')}</span>
  <span class="cz-card-text">Plans, invoices and payment methods.</span>
</a>
<a class="cz-card" href="#members">
  <span style="display: flex; align-items: center; justify-content: space-between"><span class="cz-card-title">Members</span>${svg('arrow')}</span>
  <span class="cz-card-text">People, roles and invites.</span>
</a>`,
      react: `
import { Card } from './crumza/components/card';

export function Example() {
  return (
    <>
      <Card render="a" href="#billing">
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="cz-card-title">Billing</span>
          ${jsx('arrow')}
        </span>
        <span className="cz-card-text">Plans, invoices and payment methods.</span>
      </Card>
      <Card render="a" href="#members">
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="cz-card-title">Members</span>
          ${jsx('arrow')}
        </span>
        <span className="cz-card-text">People, roles and invites.</span>
      </Card>
    </>
  );
}`,
    },
    {
      title: 'As a button',
      description:
        'For an action in place, such as opening a dialog, draw it as a <code>&lt;button&gt;</code>. It moves and lights up the way a link does.',
      layout: 'stack',
      html: `
<button type="button" class="cz-card">
  <span class="cz-card-title">Invite people</span>
  <span class="cz-card-text">Ask Mira, Jon and Dev to join Harbor by email.</span>
</button>`,
      react: `
import { Card } from './crumza/components/card';

export function Example() {
  return (
    <Card render="button" type="button">
      <span className="cz-card-title">Invite people</span>
      <span className="cz-card-text">Ask Mira, Jon and Dev to join Harbor by email.</span>
    </Card>
  );
}`,
    },
  ],
  props: [
    {
      name: 'render',
      html: '&lt;div&gt;, &lt;a&gt;, &lt;button&gt;',
      values: 'div, a, button, or a router link component',
      fallback: 'div',
      description:
        "What the card is drawn as; it takes that element's props, such as <code>href</code>. Links and buttons rise under the pointer, carry the light and sink when pressed.",
    },
  ],
  html: [
    'Cards that are links or buttons get their light from <code>enhance()</code>: one pointer listener for the whole page moves it to the pointer through <code>--cz-mx</code> and <code>--cz-my</code>, once a frame, so cards added later light up too. It is wired by <code>enhance()</code> on the whole page, not on a part of it.',
    'The rise, the arrow and the press are the stylesheet alone, and a <code>&lt;div&gt;</code> card has nothing to wire.',
  ],
  keyboard: [
    ['Tab', 'Moves focus to a card that is a link or a button; focus shows the way hover does.'],
    ['Enter', 'Follows a link card.'],
    ['Enter or Space', 'Presses a button card.'],
  ],
  accessibility: [
    'A plain card is a <code>&lt;div&gt;</code> with no role. A card that acts is a native link or button, so it is focusable, announced as one, and named by its text.',
    'Focus shows the way hover does: the card rises and its tone deepens.',
    'Hide its arrow from assistive technology with <code>aria-hidden="true"</code>, as the example does, so the name is the words alone.',
    'In forced colours the system replaces the tone, so the card draws a hairline instead.',
  ],
  notes: [
    'The parts are classes, in React too: <code>cz-card-title</code> for the title, <code>cz-card-text</code> for quieter text and <code>cz-card-actions</code> for a row of buttons.',
    "In React a plain card is a server component, with no <code>'use client'</code>, so it sends no script. A card drawn as a link, a button or a router's link brings one small client part, which wires the same page-wide light while any such card is on the page.",
    'The light shows only where the device can hover. When the system asks for less motion, the card no longer rises or sinks; its tone and its light still change. On a right-to-left page the arrow points the other way and nudges to the left.',
  ],
};
