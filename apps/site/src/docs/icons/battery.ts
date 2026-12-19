import type { IconDoc } from '../types.ts';

export const battery: IconDoc = {
  slug: 'battery',
  name: 'Battery',
  group: 'Devices',
  summary: 'Checks remaining battery power.',
  tags: ['battery', 'charge', 'power', 'energy', 'vertical', 'level', 'charging', 'plugged'],
  designs: [
    {
      id: 'battery',
      label: 'Battery',
      motion: 'The bars form minus and plus signs, then return to full charge.',
    },
    {
      id: 'battery-2',
      label: 'Vertical battery',
      motion: 'The outer bars hinge into a lightning bolt, then spring back into three levels.',
    },
    {
      id: 'battery-3',
      label: 'Battery charging',
      motion: 'The bolt sweeps across the battery, lighting two bars in its wake.',
    },
  ],
};
