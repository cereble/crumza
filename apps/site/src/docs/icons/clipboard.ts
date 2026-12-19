import type { IconDoc } from '../types.ts';

export const clipboard: IconDoc = {
  slug: 'clipboard',
  name: 'Clipboard',
  group: 'Education',
  summary: 'Opens the clipboard or pastes a saved item.',
  tags: ['clipboard', 'checklist', 'tasks', 'paste', 'list', 'todo', 'pen', 'sign', 'form'],
  designs: [
    {
      id: 'clipboard',
      label: 'Clipboard',
      motion: 'The clip presses down and the two lines of text swing together into a check mark.',
    },
    {
      id: 'clipboard-2',
      label: 'Checklist',
      motion: 'The board sways as three dots turn into check marks.',
    },
    {
      id: 'clipboard-3',
      label: 'Sign form',
      motion: 'The pen follows the signature across the form, then lifts off the page.',
    },
  ],
};
