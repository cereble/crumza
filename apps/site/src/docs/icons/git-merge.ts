import type { IconDoc } from '../types.ts';

export const gitMerge: IconDoc = {
  slug: 'git-merge',
  name: 'Git merge',
  group: 'Development',
  summary: 'Combines changes from separate branches.',
  tags: ['git', 'merge', 'combines', 'changes', 'separate', 'branches'],
  designs: [
    {
      id: 'git-merge',
      label: 'Git merge',
      motion: 'The two source commits light up, then the branches swing into a single merge commit.',
    },
  ],
};
