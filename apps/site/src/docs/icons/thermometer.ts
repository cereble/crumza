import type { IconDoc } from '../types.ts';

export const thermometer: IconDoc = {
  slug: 'thermometer',
  name: 'Thermometer',
  group: 'Weather',
  summary: 'Shows the current temperature.',
  tags: ['thermometer', 'current', 'temperature'],
  designs: [
    {
      id: 'thermometer',
      label: 'Thermometer',
      motion: 'The liquid dips and climbs, nudging each tick as it passes.',
    },
  ],
};
