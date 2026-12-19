import type { IconDoc } from '../types.ts';

export const building: IconDoc = {
  slug: 'building',
  name: 'Building',
  group: 'Buildings',
  summary: 'Represents a business or office location.',
  tags: ['building', 'office', 'company', 'tower', 'work', 'skyline', 'city', 'skyscraper', 'headquarters'],
  designs: [
    {
      id: 'building',
      label: 'Building',
      motion: 'The doors slide open as lights come on floor by floor.',
    },
    {
      id: 'building-2',
      label: 'Buildings',
      motion: 'The skyline rises in a wave and the rooftop antenna sways.',
    },
    {
      id: 'building-3',
      label: 'Tower',
      motion: 'The lift rises and the window shades tilt from floor to floor.',
    },
  ],
};
