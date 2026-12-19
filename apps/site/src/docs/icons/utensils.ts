import type { IconDoc } from '../types.ts';

export const utensils: IconDoc = {
  slug: 'utensils',
  name: 'Utensils',
  group: 'Food',
  summary: 'Finds a restaurant or a place to eat.',
  tags: ['utensils', 'cutlery', 'fork', 'knife', 'restaurant', 'crossed', 'spoon', 'plate', 'dinner', 'meal'],
  designs: [
    {
      id: 'utensils',
      label: 'Utensils',
      motion: 'The fork braces as the knife slices twice and springs upright.',
    },
    {
      id: 'utensils-2',
      label: 'Cutlery',
      motion: 'The fork dips, lifting the spoon before the pair rocks back.',
    },
    {
      id: 'utensils-3',
      label: 'Place setting',
      motion: 'The fork and knife lift in turn as the plate glides into place.',
    },
  ],
};
