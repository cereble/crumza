import type { IconDoc } from '../types.ts';

export const image: IconDoc = {
  slug: 'image',
  name: 'Image',
  group: 'Media',
  summary: 'Shows a photo or illustration.',
  tags: ['image', 'picture', 'photo', 'gallery', 'stack', 'photos', 'frame', 'hanging'],
  designs: [
    {
      id: 'image',
      label: 'Image',
      motion: 'The sun arcs over two peaks as the picture tips, then glides back.',
    },
    {
      id: 'image-2',
      label: 'Images',
      motion: 'The photos fan apart, led by the front print, then settle back into a stack.',
    },
    {
      id: 'image-3',
      label: 'Photo',
      motion: 'The frame swings from its pin as the sun slides above the hills.',
    },
  ],
};
