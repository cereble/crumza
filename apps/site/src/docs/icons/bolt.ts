import type { IconDoc } from '../types.ts';

export const bolt: IconDoc = {
  slug: 'bolt',
  name: 'Bolt',
  group: 'Weather',
  summary: 'Runs a quick action.',
  tags: ['bolt', 'zap', 'flash', 'lightning', 'power', 'circle', 'double', 'storm', 'strikes'],
  designs: [
    {
      id: 'bolt',
      label: 'Bolt',
      motion: 'A spark builds inside the bolt and races down to the tip as it strikes.',
    },
    {
      id: 'bolt-2',
      label: 'Lightning circle',
      motion: 'The rim lights up in thirds. The bolt strikes and the circle springs back.',
    },
    {
      id: 'bolt-3',
      label: 'Double bolt',
      motion: 'The first strike lifts the second bolt, which snaps down a beat later.',
    },
  ],
};
