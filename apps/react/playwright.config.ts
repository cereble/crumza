import { defineConfig } from '@playwright/test';
import { chromium, suite, webkit } from '../../packages/ui/tests/playwright.ts';

export default defineConfig({
  ...suite,
  // The motion checks sample animations in flight, so they run one at a time.
  workers: 1,
  fullyParallel: false,
  projects: [chromium, webkit],
});
