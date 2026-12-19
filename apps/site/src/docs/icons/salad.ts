import type { IconDoc } from '../types.ts';

export const salad: IconDoc = {
  slug: 'salad',
  name: 'Salad',
  group: 'Food',
  summary: 'Finds a fresh salad or a vegetarian dish.',
  tags: [
    'salad',
    'bowl',
    'food',
    'healthy',
    'vegetables',
    'plate',
    'top',
    'mix',
    'fork',
    'leaf',
    'vegetarian',
    'greens',
  ],
  designs: [
    {
      id: 'salad',
      label: 'Salad',
      motion: 'The bowl flips a tomato into the air and the lettuce sways as it lands.',
    },
    {
      id: 'salad-2',
      label: 'Salad plate',
      motion: 'The tomato rolls and the leaf pivots as the plate turns.',
    },
    {
      id: 'salad-3',
      label: 'Fork',
      motion: 'The fork lifts a leaf and a bead of water falls.',
    },
  ],
};
