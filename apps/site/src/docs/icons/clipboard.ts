import type { IconDoc } from '../types.ts';

export const clipboard: IconDoc = {
  slug: 'clipboard',
  name: 'Clipboard',
  group: 'Education and knowledge',
  summary:
    'The clipboard icon, in 3 designs. Also found as clipboard, checklist, tasks, paste, list, todo, pen, sign, form.',
  tags: ['clipboard', 'checklist', 'tasks', 'paste', 'list', 'todo', 'pen', 'sign', 'form'],
  designs: [
    { id: 'clipboard', label: 'Clipboard', motion: 'Its 5 parts slide, turn, stretch and fade, each in its turn.' },
    {
      id: 'clipboard-2',
      label: 'Clipboard 2',
      motion: 'Its 8 parts turn, stretch, fade and draw themselves, each in its turn.',
    },
    {
      id: 'clipboard-3',
      label: 'Clipboard 3',
      motion: 'Its 5 parts slide, turn, stretch, fade and draw themselves, each in its turn.',
    },
  ],
};
