import type { IconDoc } from '../types.ts';

export const circuitBoard: IconDoc = {
  slug: 'circuit-board',
  name: 'Circuit board',
  group: 'Development',
  summary: 'Shows an electronic circuit.',
  tags: [
    'circuit board',
    'circuit',
    'pcb',
    'electronics',
    'hardware',
    'card',
    'module',
    'memory',
    'traces',
    'solder',
    'wiring',
  ],
  designs: [
    {
      id: 'circuit-board',
      label: 'Circuit board',
      motion: 'A switch closes the circuit and lights both contacts before it springs open.',
    },
    {
      id: 'circuit-board-2',
      label: 'Chip card',
      motion: 'The dash unfolds into a checkmark as the card connects.',
    },
    {
      id: 'circuit-board-3',
      label: 'Circuit traces',
      motion: 'Signals race up the traces. Each terminal lifts as its signal arrives.',
    },
  ],
};
