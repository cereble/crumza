import type { IconDoc } from '../types.ts';

export const camera: IconDoc = {
  slug: 'camera',
  name: 'Camera',
  group: 'Media',
  summary: 'Takes a photo.',
  tags: ['camera', 'photo', 'picture', 'shot', 'instant', 'polaroid', 'print', 'aperture', 'shutter', 'iris'],
  designs: [
    {
      id: 'camera',
      label: 'Camera',
      motion: 'The lens snaps shut and a landscape develops on the print.',
    },
    {
      id: 'camera-2',
      label: 'Instant camera',
      motion: 'The shutter clicks and a heart beats on the emerging print.',
    },
    {
      id: 'camera-3',
      label: 'Aperture',
      motion: 'Six blades pivot inward, click shut and spring open together.',
    },
  ],
};
