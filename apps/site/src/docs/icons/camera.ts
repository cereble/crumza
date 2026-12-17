import type { IconDoc } from '../types.ts';

export const camera: IconDoc = {
  slug: 'camera',
  name: 'Camera',
  group: 'Communication and media',
  summary:
    'The camera icon, in 3 designs. Also found as camera, photo, picture, shot, instant, polaroid, print, aperture, shutter, iris.',
  tags: ['camera', 'photo', 'picture', 'shot', 'instant', 'polaroid', 'print', 'aperture', 'shutter', 'iris'],
  designs: [
    { id: 'camera', label: 'Camera', motion: 'Its 3 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'camera-2', label: 'Camera 2', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'camera-3', label: 'Camera 3', motion: 'Its 4 parts turn, stretch and fade, each in its turn.' },
  ],
};
