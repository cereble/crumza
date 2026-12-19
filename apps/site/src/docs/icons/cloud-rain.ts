import type { IconDoc } from '../types.ts';

export const cloudRain: IconDoc = {
  slug: 'cloud-rain',
  name: 'Cloud rain',
  group: 'Weather',
  summary: 'Shows rain in the forecast.',
  tags: ['cloud', 'rain', 'rainy', 'weather', 'shower', 'drop', 'drizzle', 'drip', 'puddle', 'downpour', 'wet'],
  designs: [
    {
      id: 'cloud-rain',
      label: 'Cloud rain',
      motion: 'A gust bends the rain and curls away as the shower returns.',
    },
    {
      id: 'cloud-rain-2',
      label: 'Raindrop',
      motion: 'The drop splashes into ripples and springs back into shape.',
    },
    {
      id: 'cloud-rain-3',
      label: 'Showers',
      motion: 'Raindrops skip across the waves as the cloud rocks overhead.',
    },
  ],
};
