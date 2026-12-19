import type { IconDoc } from '../types.ts';

export const terminal: IconDoc = {
  slug: 'terminal',
  name: 'Terminal',
  group: 'Development',
  summary: 'Opens a command shell.',
  tags: ['terminal', 'console', 'command line', 'shell', 'cli'],
  designs: [
    {
      id: 'terminal',
      label: 'Terminal',
      motion: 'The prompt turns into a pair of brackets as the cursor rises to form a slash.',
    },
  ],
};
