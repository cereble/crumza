import type { IconDoc } from '../types.ts';

export const video: IconDoc = {
  slug: 'video',
  name: 'Video',
  group: 'Media',
  summary: 'Starts a video call.',
  tags: ['video', 'camera', 'record', 'movie', 'film', 'clapperboard', 'action', 'reel', 'cinema'],
  designs: [
    {
      id: 'video',
      label: 'Video',
      motion: 'The lens pulls in, then extends as the camera tilts up to frame the shot.',
    },
    {
      id: 'video-2',
      label: 'Movie',
      motion: 'The clapper snaps shut and a second play triangle slides into view.',
    },
    {
      id: 'video-3',
      label: 'Film',
      motion: 'The reel unwinds, lifting the film before winding it back.',
    },
  ],
};
