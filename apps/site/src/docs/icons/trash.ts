import type { IconDoc } from '../types.ts';

export const trash: IconDoc = {
  slug: 'trash',
  name: 'Trash',
  group: 'Actions',
  summary: 'Moves an item to the trash.',
  tags: ['trash', 'delete', 'remove', 'bin', 'basket', 'paper', 'can', 'forever'],
  designs: [
    {
      id: 'trash',
      label: 'Trash',
      motion: 'A paper scrap slips under the lid, which bounces shut.',
    },
    {
      id: 'trash-2',
      label: 'Bin',
      motion: 'A paper ball bounces off the rim and drops inside the bin.',
    },
    {
      id: 'trash-3',
      label: 'Delete forever',
      motion: 'The lid clicks shut and the two bars swing into a cross.',
    },
  ],
};
