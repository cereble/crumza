import type { IconDoc } from '../types.ts';

export const trendingDown: IconDoc = {
  slug: 'trending-down',
  name: 'Trending down',
  group: 'Business',
  summary: 'Highlights a decline in a metric.',
  tags: ['trending', 'down', 'decline', 'fall', 'decrease', 'slide', 'slope', 'curve', 'loss', 'crash', 'negative'],
  designs: [
    {
      id: 'trending-down',
      label: 'Trending down',
      motion: 'The line lifts briefly, drops sharply and bounces back.',
    },
    {
      id: 'trending-down-2',
      label: 'Rolling decline',
      motion: 'The point rolls down the curve. The arrow dips under its weight and flicks it back.',
    },
    {
      id: 'trending-down-3',
      label: 'Impact drop',
      motion: 'The arrow plunges through the bar, then springs back as it closes.',
    },
  ],
};
