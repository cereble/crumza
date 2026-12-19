import type { IconDoc } from '../types.ts';

export const droplet: IconDoc = {
  slug: 'droplet',
  name: 'Droplet',
  group: 'Nature',
  summary: 'Shows humidity or a water level.',
  tags: ['droplet', 'drop', 'water', 'liquid', 'rain', 'ripple', 'splash', 'pond', 'droplets', 'humidity', 'drops'],
  designs: [
    {
      id: 'droplet',
      label: 'Droplet',
      motion: 'Light glides across the hanging drop as it swings.',
    },
    {
      id: 'droplet-2',
      label: 'Water ripple',
      motion: 'The drop taps the surface and rebounds as a ripple spreads.',
    },
    {
      id: 'droplet-3',
      label: 'Drops',
      motion: 'The little drops fall in turn, nudging the larger drop from side to side.',
    },
  ],
};
