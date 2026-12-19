import type { IconDoc } from '../types.ts';

export const gitPullRequest: IconDoc = {
  slug: 'git-pull-request',
  name: 'Git pull request',
  group: 'Development',
  summary: 'Proposes changes to another branch.',
  tags: ['git', 'pull', 'request', 'proposes', 'changes', 'another', 'branch'],
  designs: [
    {
      id: 'git-pull-request',
      label: 'Git pull request',
      motion: 'The new branch draws back, then reaches across to light up the receiving commit.',
    },
  ],
};
