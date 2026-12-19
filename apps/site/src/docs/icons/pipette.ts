import type { IconDoc } from '../types.ts';

export const pipette: IconDoc = {
  slug: 'pipette',
  name: 'Pipette',
  group: 'Design',
  summary: 'Samples a colour from the canvas.',
  tags: ['pipette', 'eyedropper', 'dropper', 'color-picker', 'sample', 'drop', 'drip', 'swatch', 'palette'],
  designs: [
    {
      id: 'pipette',
      label: 'Pipette',
      motion: 'The bulb presses down and a drop lands with a tiny splash.',
    },
    {
      id: 'pipette-2',
      label: 'Dropper',
      motion: 'The dropper draws in a bead of colour, tilts and lets it fall.',
    },
    {
      id: 'pipette-3',
      label: 'Sample colour',
      motion: 'The pipette taps each swatch and draws a bead into the glass.',
    },
  ],
};
