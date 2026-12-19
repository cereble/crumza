import type { IconDoc } from '../types.ts';

export const apple: IconDoc = {
  slug: 'apple',
  name: 'Apple',
  group: 'Food',
  summary: 'Marks fresh produce or a healthy snack.',
  tags: ['apple', 'fruit', 'food', 'healthy', 'bite', 'bitten', 'snack', 'core', 'eaten', 'compost'],
  designs: [
    {
      id: 'apple',
      label: 'Apple',
      motion: 'The apple rolls from side to side. Its leaf nods as a highlight glides over the skin.',
    },
    {
      id: 'apple-2',
      label: 'Bitten apple',
      motion: 'The apple rocks back and two drops fly from the bite.',
    },
    {
      id: 'apple-3',
      label: 'Apple core',
      motion: 'A seed drops from the apple core, bounces and sprouts two leaves.',
    },
  ],
};
