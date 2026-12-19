import type { IconDoc } from '../types.ts';

export const chevronDown: IconDoc = {
  slug: 'chevron-down',
  name: 'Chevron down',
  group: 'Navigation',
  summary: 'Expands a section or reveals a menu.',
  tags: ['chevron', 'down', 'expand', 'dropdown'],
  designs: [
    {
      id: 'chevron-down',
      label: 'Chevron down',
      motion: 'The chevron folds as it drops, then springs open on landing.',
    },
    {
      id: 'chevron-down-3',
      label: 'Chevron double down',
      motion: 'The top chevron catches up as the lower one springs open.',
    },
  ],
  notes: ['The double chevron is design three: there is no Chevron down 2. It suits more to scroll to.'],
};
