import type { ComponentDoc } from '../types.ts';

export const count: ComponentDoc = {
  slug: 'count',
  name: 'Count',
  group: 'Display',
  summary:
    'A small round count, such as unread messages. When the number changes, the count bumps and the number rolls: up to a higher one, down to a lower one.',
  examples: [
    {
      html: `
Inbox <span class="cz-count">3</span>`,
      react: `
import { Count } from './crumza/components/count';

export function Example() {
  return (
    <>
      Inbox <Count value={3} />
    </>
  );
}`,
    },
    {
      title: 'In a button',
      description:
        'A count takes the tone around it, primary by default. Inside a neutral button it fills with the text colour.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral">Comments <span class="cz-count">12</span></button>`,
      react: `
import { Button } from './crumza/components/button';
import { Count } from './crumza/components/count';

export function Example() {
  return (
    <Button variant="soft" tone="neutral">
      Comments <Count value={12} />
    </Button>
  );
}`,
    },
  ],
  props: [
    {
      name: 'value',
      html: '',
      values: 'A number or text',
      description: 'The number shown. When it changes, the count bumps and the number rolls to it.',
    },
  ],
  html: [
    'There is no behaviour to wire: the number is the text inside. To change it with the roll, call <code>roll(element, value)</code> from <code>lib/motion</code>, which resolves once the new number has landed. For the bump, set <code>data-bump</code> and take it off after 90 ms.',
  ],
  accessibility: [
    'A plain <code>&lt;span&gt;</code> that reads as its number. While it rolls, the old number is hidden, so only the new one is read.',
    'It is not a live region, so a change is not announced.',
    'A number alone says little: keep its label beside it, as in Inbox 3, or in the control around it.',
  ],
  notes: ['Under reduced motion the new number lands at once, with no roll and no bump.'],
};
