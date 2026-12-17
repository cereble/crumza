import type { IconDoc } from '../types.ts';

export const expand: IconDoc = {
  slug: 'expand',
  name: 'Expand',
  group: 'Interface and layout',
  summary:
    'The expand icon, in 3 designs. Also found as expand, enlarge, grow, resize, diagonal, unfold, vertical, accordion, scale, stretch, drag.',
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
      motion: 'Its 6 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'expand-2', label: 'Expand 2', motion: 'Its 5 parts slide, stretch and fade, each in its turn.' },
    { id: 'expand-3', label: 'Expand 3', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
