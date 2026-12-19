import type { IconDoc } from '../types.ts';

export const cash: IconDoc = {
  slug: 'cash',
  name: 'Cash',
  group: 'Shopping',
  summary: 'Pays with cash.',
  tags: ['cash', 'pays'],
  designs: [
    {
      id: 'cash',
      label: 'Cash',
      motion: 'The top banknote lifts to reveal two more, then settles back onto the stack.',
    },
  ],
};
