import type { IconDoc } from '../types.ts';

export const gitCommit: IconDoc = {
  slug: 'git-commit',
  name: 'Git commit',
  group: 'Development',
  summary: 'Marks a saved change in revision history.',
  tags: ['git', 'commit', 'saved', 'change', 'revision', 'history'],
  designs: [
    {
      id: 'git-commit',
      label: 'Git commit',
      motion: 'The timeline bows under the commit and springs back with a check.',
    },
  ],
};
