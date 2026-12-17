import type { IconDoc } from '../types.ts';

export const image: IconDoc = {
  slug: 'image',
  name: 'Image',
  group: 'Communication and media',
  summary: 'The image icon, in 3 designs. Also found as image, picture, photo, gallery, stack, photos, frame, hanging.',
  tags: ['image', 'picture', 'photo', 'gallery', 'stack', 'photos', 'frame', 'hanging'],
  designs: [
    { id: 'image', label: 'Image', motion: 'Its 3 parts slide, turn and stretch, each in its turn.' },
    { id: 'image-2', label: 'Image 2', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    { id: 'image-3', label: 'Image 3', motion: 'Its 4 parts slide, turn, stretch and fade, each in its turn.' },
  ],
};
