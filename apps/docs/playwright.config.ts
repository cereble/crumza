import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';
import { chromium, firefox, suite, webkit } from '../../packages/ui/tests/playwright.ts';

// The oldest Chromium Crumza supports, from the floor tests' own install (`pnpm e2e:floor` finds it). The whole suite
// runs on it as a project of its own, only when it is there.
const floor = process.env.CRUMZA_FLOOR_CHROMIUM;

export default defineConfig({
  ...suite,
  // The motion checks sample animations in flight, so they run one at a time.
  workers: 1,
  fullyParallel: false,
  projects: [
    chromium,
    webkit,
    // Firefox runs only the check that every gliding plate lands on its item, where each engine's layout counts.
    { ...firefox, testMatch: '**/alignment.spec.ts' },
    ...(floor && existsSync(floor)
      ? [{ name: 'chromium-floor', use: { ...chromium.use, launchOptions: { executablePath: floor } } }]
      : []),
  ],
});
