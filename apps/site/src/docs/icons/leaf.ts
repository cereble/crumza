import type { IconDoc } from '../types.ts';

export const leaf: IconDoc = {
  slug: 'leaf',
  name: 'Leaf',
  group: 'Nature and weather',
  summary:
    'The leaf icon, in 3 designs. Also found as leaf, plant, nature, eco, sprout, seedling, grow, maple, autumn, fall.',
  tags: ['leaf', 'plant', 'nature', 'eco', 'sprout', 'seedling', 'grow', 'maple', 'autumn', 'fall'],
  designs: [
    {
      id: 'leaf',
      label: 'Leaf',
      motion: 'Its 4 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
    { id: 'leaf-2', label: 'Leaf 2', motion: 'Its 5 parts turn, stretch, fade and draw themselves, each in its turn.' },
    { id: 'leaf-3', label: 'Leaf 3', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
