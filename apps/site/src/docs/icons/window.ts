import type { IconDoc } from '../types.ts';

export const window: IconDoc = {
  slug: 'window',
  name: 'Window',
  group: 'Layout',
  summary: 'Opens a separate window.',
  tags: ['window', 'separate'],
  designs: [
    {
      id: 'window',
      label: 'Window',
      motion: 'The window peels away from the stack. A tab slides across its title bar as it tilts.',
    },
  ],
};
