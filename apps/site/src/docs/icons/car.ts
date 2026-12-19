import type { IconDoc } from '../types.ts';

export const car: IconDoc = {
  slug: 'car',
  name: 'Car',
  group: 'Travel',
  summary: 'Shows a driving route or a vehicle.',
  tags: ['car', 'vehicle', 'auto', 'drive', 'automobile', 'front', 'lowrider', 'headlights'],
  designs: [
    {
      id: 'car',
      label: 'Car',
      motion: 'The car hops from wheel to wheel and flashes its headlights twice.',
    },
    {
      id: 'car-2',
      label: 'Taxi',
      motion: 'The taxi rolls to a stop as the wiper sweeps across the windscreen.',
    },
  ],
};
