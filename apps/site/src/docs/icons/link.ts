import type { IconDoc } from '../types.ts';

export const link: IconDoc = {
  slug: 'link',
  name: 'Link',
  group: 'Actions',
  summary: 'Links two resources.',
  tags: ['link', 'url', 'chain', 'connect', 'rings', 'interlock', 'join', 'clamp', 'hyperlink'],
  designs: [
    {
      id: 'link',
      label: 'Link',
      motion: 'The ends turn sideways as the middle bar unfolds into a checkmark.',
    },
    {
      id: 'link-2',
      label: 'Chain',
      motion: 'The hooks swing apart, catch each other and rock back into place.',
    },
    {
      id: 'link-3',
      label: 'Horizontal link',
      motion: 'The pin carries a ripple from the left end to the right.',
    },
  ],
};
