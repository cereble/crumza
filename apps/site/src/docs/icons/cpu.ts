import type { IconDoc } from '../types.ts';

export const cpu: IconDoc = {
  slug: 'cpu',
  name: 'CPU',
  group: 'Development',
  summary: 'Shows processor activity.',
  tags: ['cpu', 'chip', 'processor', 'hardware', 'microchip', 'integrated', 'hot', 'circuit', 'board', 'signal'],
  designs: [
    {
      id: 'cpu',
      label: 'CPU',
      motion: 'The pins seat one corner at a time, then the core clicks into alignment.',
    },
    {
      id: 'cpu-2',
      label: 'Processor',
      motion: 'The processor rocks on its pins as the dot and bar trade places.',
    },
    {
      id: 'cpu-3',
      label: 'Chip pins',
      motion: 'The core follows the middle contacts as the pins close on the left, then the right.',
    },
  ],
};
