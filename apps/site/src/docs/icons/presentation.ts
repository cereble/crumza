import type { IconDoc } from '../types.ts';

export const presentation: IconDoc = {
  slug: 'presentation',
  name: 'Presentation',
  group: 'Business',
  summary: 'Presents a slide deck.',
  tags: [
    'presentation',
    'slides',
    'screen',
    'chart',
    'pitch',
    'easel',
    'bars',
    'flipchart',
    'presenter',
    'speaker',
    'webinar',
  ],
  designs: [
    {
      id: 'presentation',
      label: 'Presentation',
      motion: 'The screen winds up, then drops and springs back as the legs spread to catch it.',
    },
    {
      id: 'presentation-2',
      label: 'Easel',
      motion: 'The bars turn into a bulleted list and back again.',
    },
    {
      id: 'presentation-3',
      label: 'Presenter',
      motion: 'The presenter raises a hand and the two lines of text pivot into a bar chart.',
    },
  ],
};
