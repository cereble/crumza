import type { IconDoc } from '../types.ts';

export const video: IconDoc = {
  slug: 'video',
  name: 'Video',
  group: 'Communication and media',
  summary:
    'The video icon, in 3 designs. Also found as video, camera, record, movie, film, clapperboard, action, reel, cinema.',
  tags: ['video', 'camera', 'record', 'movie', 'film', 'clapperboard', 'action', 'reel', 'cinema'],
  designs: [
    { id: 'video', label: 'Video', motion: 'Its 4 parts slide, stretch and fade, each in its turn.' },
    { id: 'video-2', label: 'Video 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'video-3',
      label: 'Video 3',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
