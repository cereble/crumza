import type { IconDoc } from '../types.ts';

export const menu: IconDoc = {
  slug: 'menu',
  name: 'Menu',
  group: 'Navigation',
  summary: 'Opens a navigation panel.',
  tags: ['menu', 'hamburger', 'navigation', 'list'],
  designs: [
    {
      id: 'menu',
      label: 'Menu',
      motion: 'The outer bars join on the diagonal as the centre bar swings across them to close.',
    },
    {
      id: 'menu-2',
      label: 'Staggered menu',
      motion: 'The top bar swings into a sidebar. Two links slide into place and pull the menu back together.',
    },
    {
      id: 'menu-3',
      label: 'Compact menu',
      motion: 'The lower bar folds into an arrowhead as the upper bar swings into place.',
    },
  ],
  notes: ['Menu 3 rests as two bars, the lighter mark for a crowded title bar.'],
};
