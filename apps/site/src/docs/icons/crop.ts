import type { IconDoc } from '../types.ts';

export const crop: IconDoc = {
  slug: 'crop',
  name: 'Crop',
  group: 'Design',
  summary: 'Trims the edges of an image.',
  tags: ['crop', 'trim', 'cut', 'resize', 'frame', 'photo', 'aspect', 'rotate', 'straighten'],
  designs: [
    {
      id: 'crop',
      label: 'Crop',
      motion: 'The guides turn from landscape to portrait before the frame settles square.',
    },
    {
      id: 'crop-2',
      label: 'Frame image',
      motion: 'The corners catch the tilted photo and turn it upright.',
    },
    {
      id: 'crop-3',
      label: 'Rotate crop',
      motion: 'The handles tuck in for a quarter turn. The arrow swings past them and settles as the frame turns back.',
    },
  ],
};
