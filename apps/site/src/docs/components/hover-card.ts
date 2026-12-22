import { styleValue } from '../reference.ts';
import type { ComponentDoc } from '../types.ts';

const size = (property: string): string => styleValue('components/hover-card.css', property);

export const hoverCard: ComponentDoc = {
  slug: 'hover-card',
  name: 'Hover card',
  group: 'Overlays',
  summary:
    'A richer preview of a person or a link. It waits a moment, grows out of the link, stays while you move onto it, and shows at once on keyboard focus.',
  examples: [
    {
      html: `
<p>Assigned to <a class="cz-link" href="#asha-rao" data-cz-hovercard="hover-card-asha">Asha Rao</a> on Tuesday.</p>
<div class="cz-popover cz-hovercard" id="hover-card-asha" popover="manual">
  <span class="cz-avatar" data-size="lg" role="img" aria-label="Asha Rao">AR</span>
  <h3>Asha Rao</h3>
  <p>Design lead in Pune. Owns billing and the invoice flow, and usually replies within an hour.</p>
</div>`,
      react: `
import { Avatar } from './crumza/components/avatar';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './crumza/components/hover-card';

export function Example() {
  return (
    <HoverCard>
      <p>
        Assigned to <HoverCardTrigger href="#asha-rao">Asha Rao</HoverCardTrigger> on Tuesday.
      </p>
      <HoverCardContent>
        <Avatar name="Asha Rao" size="lg" />
        <h3>Asha Rao</h3>
        <p>Design lead in Pune. Owns billing and the invoice flow, and usually replies within an hour.</p>
      </HoverCardContent>
    </HoverCard>
  );
}`,
    },
    {
      title: 'A link to a page',
      description:
        'The card can preview a page as well as a person. The link still goes to the page when it is pressed.',
      html: `
<p>Read the <a class="cz-link" href="#launch-plan" data-cz-hovercard="hover-card-plan">launch plan</a> before Friday.</p>
<div class="cz-popover cz-hovercard" id="hover-card-plan" popover="manual">
  <h3>Launch plan</h3>
  <p>Updated 2 hours ago by Mira Kale. Fourteen tasks, three of them still open.</p>
</div>`,
      react: `
import { HoverCard, HoverCardContent, HoverCardTrigger } from './crumza/components/hover-card';

export function Example() {
  return (
    <HoverCard>
      <p>
        Read the <HoverCardTrigger href="#launch-plan">launch plan</HoverCardTrigger> before Friday.
      </p>
      <HoverCardContent>
        <h3>Launch plan</h3>
        <p>Updated 2 hours ago by Mira Kale. Fourteen tasks, three of them still open.</p>
      </HoverCardContent>
    </HoverCard>
  );
}`,
    },
  ],
  props: [
    {
      name: 'delay',
      html: '',
      values: 'milliseconds',
      fallback: '500',
      description: 'How long the pointer rests on the link before the card shows.',
    },
    {
      name: 'grace',
      html: '',
      values: 'milliseconds',
      fallback: '250',
      description: 'How long the card stays once the pointer or focus leaves, to cross over to it.',
    },
  ],
  html: [
    `Point the link at its card with <code>data-cz-hovercard</code>, naming the card's <code>id</code>. The card is a <code>.cz-popover.cz-hovercard</code> with <code>popover="manual"</code>; the behaviour ties it to the link with an anchor name.`,
    '<code>enhance()</code> wires every <code>[data-cz-hovercard]</code> with the default timing. <code>hoverCard(trigger, card, { delay, grace })</code> wires one link to its card and returns a function that undoes it.',
    'Where CSS anchor positioning is missing, the behaviour places the card under its link by script, or above it where there is no room, and keeps it there as the page scrolls.',
    'Undoing the behaviour hides an open card, since nothing would close it any more, and unties it from its link.',
  ],
  keyboard: [
    [
      'Tab',
      'Focus from the keyboard on the link shows the card at once. Focus can move on into the card; once it goes anywhere else, the card leaves after the grace period.',
    ],
    [
      'Escape',
      'Hides the card, or calls off one about to show. The card uses the key up while it shows, so a dialog around it stays open.',
    ],
  ],
  accessibility: [
    'The link stays a plain link: it goes to its page when pressed, so it carries no <code>aria-expanded</code>. The card adds to what the link says; put nothing in it that is found nowhere else.',
    'Focus can move from the link into the card and back, and the card stays while it does. Put the card right after its link, so Tab reaches it next.',
  ],
  notes: [
    `<code>HoverCard</code> holds the state and draws nothing. <code>HoverCardTrigger</code> is the link, with the <code>cz-link</code> look, and <code>HoverCardContent</code> is the card: ${size('width')} wide, its children in a column ${size('gap')} apart.`,
    'The card grows out of the link and stays while the pointer is on the link or on the card.',
  ],
};
