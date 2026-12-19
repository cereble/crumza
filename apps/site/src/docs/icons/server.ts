import type { IconDoc } from '../types.ts';

export const server: IconDoc = {
  slug: 'server',
  name: 'Server',
  group: 'Development',
  summary: 'Checks a host or server.',
  tags: ['server', 'rack', 'hosting', 'backend', 'infrastructure'],
  designs: [
    {
      id: 'server',
      label: 'Server',
      motion: 'The top bay sends a request. The lower bay slides out with the reply.',
    },
  ],
};
