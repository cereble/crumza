import type { IconDoc } from '../types.ts';

export const eye: IconDoc = {
  slug: 'eye',
  name: 'Eye',
  group: 'Security',
  summary: 'Reveals hidden content.',
  tags: ['eye', 'view', 'visible', 'show', 'watch', 'off', 'hidden', 'private', 'glasses', 'spectacles', 'read'],
  designs: [
    {
      id: 'eye',
      label: 'Eye',
      motion: 'The eye glances left and right, blinks and looks straight ahead.',
    },
    {
      id: 'eye-2',
      label: 'Eye off',
      motion: 'The eye glances both ways between blinks before the slash returns.',
    },
    {
      id: 'eye-3',
      label: 'Glasses',
      motion: 'The arms fold in, light sweeps across the lenses and the glasses snap open.',
    },
  ],
};
