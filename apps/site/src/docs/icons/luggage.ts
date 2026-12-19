import type { IconDoc } from '../types.ts';

export const luggage: IconDoc = {
  slug: 'luggage',
  name: 'Luggage',
  group: 'Objects',
  summary: 'Shows baggage allowances or luggage storage.',
  tags: [
    'luggage',
    'suitcase',
    'baggage',
    'travel',
    'trolley',
    'packing',
    'trunk',
    'overpacked',
    'conveyor',
    'carousel',
    'claim',
  ],
  designs: [
    {
      id: 'luggage',
      label: 'Luggage',
      motion: 'The suitcase rolls on one wheel, then rocks back onto both.',
    },
    {
      id: 'luggage-2',
      label: 'Suitcase',
      motion: 'The clasps release in turn before the lid lifts and clicks shut.',
    },
    {
      id: 'luggage-3',
      label: 'Baggage belt',
      motion: 'The belt reverses and the suitcase rocks from corner to corner.',
    },
  ],
};
