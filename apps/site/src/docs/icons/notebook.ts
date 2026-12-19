import type { IconDoc } from '../types.ts';

export const notebook: IconDoc = {
  slug: 'notebook',
  name: 'Notebook',
  group: 'Education',
  summary: 'Opens a notebook, journal or collection of notes.',
  tags: ['notebook', 'notes', 'journal', 'notepad', 'pad', 'memo', 'open', 'pages', 'diary', 'checklist', 'checkmark'],
  designs: [
    {
      id: 'notebook',
      label: 'Notebook',
      motion: 'A pencil draws a line across the page and lifts as the notebook settles.',
    },
    {
      id: 'notebook-2',
      label: 'Notepad',
      motion: 'Two lines of writing snap into a checkmark and spring back into place.',
    },
    {
      id: 'notebook-3',
      label: 'Open notebook',
      motion: 'The bookmark sweeps across the binding as two lines of writing slip underneath.',
    },
  ],
};
