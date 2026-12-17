import type { IconDoc } from '../types.ts';

export const terminal: IconDoc = {
  slug: 'terminal',
  name: 'Terminal',
  group: 'Development and devices',
  summary: 'A command line. A shell, a console, or a script that runs.',
  tags: ['terminal', 'console', 'command line', 'shell', 'cli'],
  designs: [
    {
      id: 'terminal',
      label: 'Terminal',
      motion:
        'The prompt nudges, a command is typed out in three bursts, the cursor blinks, and Enter thumps the window.',
    },
  ],
};
