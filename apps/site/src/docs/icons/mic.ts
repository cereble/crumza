import type { IconDoc } from '../types.ts';

export const mic: IconDoc = {
  slug: 'mic',
  name: 'Mic',
  group: 'Media',
  summary: 'Starts voice input.',
  tags: ['mic', 'microphone', 'record', 'voice', 'handheld', 'karaoke', 'drop', 'studio', 'retro', 'podcast'],
  designs: [
    {
      id: 'mic',
      label: 'Mic',
      motion: 'The capsule lifts with each syllable. Sound bars follow on either side.',
    },
    {
      id: 'mic-2',
      label: 'Handheld mic',
      motion: 'The mic drops headfirst, rocks onto its handle and springs back.',
    },
    {
      id: 'mic-3',
      label: 'Studio mic',
      motion: 'The microphone leans toward one voice, then the other.',
    },
  ],
};
