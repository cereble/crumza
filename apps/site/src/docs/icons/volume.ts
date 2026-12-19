import type { IconDoc } from '../types.ts';

export const volume: IconDoc = {
  slug: 'volume',
  name: 'Volume',
  group: 'Media',
  summary: 'Adjusts the playback volume.',
  tags: ['volume', 'sound', 'speaker', 'audio', 'megaphone', 'announce', 'loud', 'levels', 'bars', 'equalizer'],
  designs: [
    {
      id: 'volume',
      label: 'Volume',
      motion: 'The speaker kicks back twice. The sound arcs follow in turn, each sweeping a little farther.',
    },
    {
      id: 'volume-2',
      label: 'Megaphone',
      motion: 'The megaphone tips up twice and the sound waves follow.',
    },
    {
      id: 'volume-3',
      label: 'Volume levels',
      motion: 'Two beats lift the bars in turn. Their tops line up briefly before the second beat.',
    },
  ],
};
