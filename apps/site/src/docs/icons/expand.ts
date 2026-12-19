import type { IconDoc } from '../types.ts';

export const expand: IconDoc = {
  slug: 'expand',
  name: 'Expand',
  group: 'Layout',
  summary: 'Expands a view.',
  tags: [
    'expand',
    'enlarge',
    'grow',
    'resize',
    'diagonal',
    'unfold',
    'vertical',
    'accordion',
    'scale',
    'stretch',
    'drag',
  ],
  designs: [
    {
      id: 'expand',
      label: 'Expand',
      motion: 'The arrows pull the frame open. Their shafts meet in a plus sign, then swing back into place.',
    },
    {
      id: 'expand-2',
      label: 'Expand vertically',
      motion: 'The chevrons pull the card open. Two lines slide in, then slip out as the card closes.',
    },
    {
      id: 'expand-3',
      label: 'Expand window',
      motion: 'The window snaps into the waiting corner. Its grips turn inward, then pull it closed.',
    },
  ],
};
