import type { IconDoc } from '../types.ts';

export const blocks: IconDoc = {
  slug: 'blocks',
  name: 'Blocks',
  group: 'Development',
  summary: 'Combines reusable building blocks.',
  tags: ['blocks', 'modules', 'building', 'components', 'plugins', 'brick', 'toy', 'stud', 'stack', 'pyramid', 'cubes'],
  designs: [
    {
      id: 'blocks',
      label: 'Blocks',
      motion: 'The base rocks like a seesaw, tossing each block up in turn.',
    },
    {
      id: 'blocks-2',
      label: 'Brick',
      motion: 'The brick splits along a stepped joint, then its two halves snap together.',
    },
    {
      id: 'blocks-3',
      label: 'Stack',
      motion: 'The top block slides left and the right block rolls up, turning the stack upside down.',
    },
  ],
};
