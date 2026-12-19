import type { IconDoc } from '../types.ts';

export const train: IconDoc = {
  slug: 'train',
  name: 'Train',
  group: 'Travel',
  summary: 'Finds a train or metro connection.',
  tags: [
    'train',
    'rail',
    'railway',
    'metro',
    'transit',
    'steam',
    'locomotive',
    'engine',
    'wagon',
    'coupling',
    'carriage',
  ],
  designs: [
    {
      id: 'train',
      label: 'Train',
      motion: 'The train banks through a bend as the rails turn underneath.',
    },
    {
      id: 'train-2',
      label: 'Steam train',
      motion: 'The locomotive rolls forward as steam curls back over the cab.',
    },
    {
      id: 'train-3',
      label: 'Railway',
      motion: 'The roof arm lifts as the engine pulls the carriage forward.',
    },
  ],
};
