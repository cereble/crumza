import type { IconDoc } from '../types.ts';

export const server: IconDoc = {
  slug: 'server',
  name: 'Server',
  group: 'Development and devices',
  summary: 'A server. Hosting, a database, or a machine in a rack.',
  tags: ['server', 'rack', 'hosting', 'backend', 'infrastructure'],
  designs: [
    {
      id: 'server',
      label: 'Server',
      motion:
        'The two units slide out opposite ways and slot home, their lights blink in turn and the load bars redraw.',
    },
  ],
};
