import type { IconDoc } from '../types.ts';

export const more: IconDoc = {
  slug: 'more',
  name: 'More',
  group: 'Navigation',
  summary: 'Reveals more actions.',
  tags: ['more', 'ellipsis', 'options', 'dots', 'overflow'],
  designs: [
    {
      id: 'more',
      label: 'More',
      motion: 'Three dots open into a menu, then settle back into a row.',
    },
    {
      id: 'more-2',
      label: 'More in circle',
      motion: 'The dots rise into a three-by-three grid, then fold back down.',
    },
    {
      id: 'more-3',
      label: 'More in square',
      motion: 'Three dots become slider knobs, glide along their tracks and line up again.',
    },
  ],
};
