import type { IconDoc } from '../types.ts';

export const menu: IconDoc = {
  slug: 'menu',
  name: 'Menu',
  group: 'Navigation and layout',
  summary:
    'Opens the navigation. Three bars, even or stepped, or just two, for the navigation a narrow screen tucks away.',
  tags: ['menu', 'hamburger', 'navigation', 'list'],
  designs: [
    {
      id: 'menu',
      label: 'Menu',
      motion:
        'The three bars pinch and stretch from side to side in turn, a wave that runs down the stack and settles.',
    },
    {
      id: 'menu-2',
      label: 'Menu 2',
      motion:
        'Three bars that step down in length: each twirls like a baton in turn, lands, then they bounce their lengths like an equaliser.',
    },
    {
      id: 'menu-3',
      label: 'Menu 3',
      motion: 'Two bars like jaws: they open wide on a hinge and chomp shut twice, crumbs flying, then settle.',
    },
  ],
  notes: ['Menu 3 rests as two bars, the lighter mark for a crowded title bar.'],
};
