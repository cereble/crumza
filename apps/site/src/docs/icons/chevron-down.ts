import type { IconDoc } from '../types.ts';

export const chevronDown: IconDoc = {
  slug: 'chevron-down',
  name: 'Chevron down',
  group: 'Navigation and layout',
  summary: 'Opens below. A dropdown, a section that expands, or more to scroll to.',
  tags: ['chevron', 'down', 'expand', 'dropdown'],
  designs: [
    {
      id: 'chevron-down',
      label: 'Chevron down',
      motion: 'The chevron lifts, then drops, with two echoes falling after it before it settles.',
    },
    {
      id: 'chevron-down-3',
      label: 'Chevron down 3',
      motion: 'Two chevrons: the lower one leads and the upper one follows it down, leaving a ghost below.',
    },
  ],
  notes: ['The double chevron is design three: there is no Chevron down 2. It suits more to scroll to.'],
};
