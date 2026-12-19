import type { IconDoc } from '../types.ts';

export const record: IconDoc = {
  slug: 'record',
  name: 'Record',
  group: 'Media',
  summary: 'Starts an audio or video recording.',
  tags: ['record', 'audio', 'video', 'recording'],
  designs: [
    {
      id: 'record',
      label: 'Record',
      motion: 'The recording light dips, clicks into a stop key, then springs back into a circle.',
    },
  ],
};
