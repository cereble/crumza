import type { IconDoc } from '../types.ts';

export const calculator: IconDoc = {
  slug: 'calculator',
  name: 'Calculator',
  group: 'Education',
  summary: 'Opens the calculator or estimates a total.',
  tags: ['calculator', 'math', 'calculate', 'numbers', 'operators', 'arithmetic', 'abacus', 'count', 'beads'],
  designs: [
    {
      id: 'calculator',
      label: 'Calculator',
      motion: 'The keys tap out one plus one and the display shows two.',
    },
    {
      id: 'calculator-2',
      label: 'Arithmetic',
      motion: 'Plus and times swap as the equals sign lends a bar to the minus sign.',
    },
    {
      id: 'calculator-3',
      label: 'Abacus',
      motion: 'The middle bead sweeps side to side between two sliding pairs.',
    },
  ],
};
