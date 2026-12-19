import type { IconDoc } from '../types.ts';

export const ruler: IconDoc = {
  slug: 'ruler',
  name: 'Ruler',
  group: 'Design',
  summary: 'Measures a distance on the canvas.',
  tags: ['ruler', 'measure', 'scale', 'length', 'dimension', 'width', 'set-square', 'triangle', 'geometry'],
  designs: [
    {
      id: 'ruler',
      label: 'Ruler',
      motion: 'The ruler levels out and a pointer hops across three marks.',
    },
    {
      id: 'ruler-2',
      label: 'Measure',
      motion: 'The sliders move together, shift one tick to the right and reopen.',
    },
    {
      id: 'ruler-3',
      label: 'Set square',
      motion: 'A pencil follows the long edge of the set square.',
    },
  ],
};
