import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

// The oldest Chromium Crumza supports, from the floor tests' own install (`pnpm e2e:floor` finds it). The whole suite
// runs on it as a project of its own, only when it is there.
const floor = process.env.CRUMZA_FLOOR_CHROMIUM;

export default defineConfig({
  testDir: 'tests',
  // The motion checks sample animations in flight, so they run one at a time.
  workers: 1,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  // One retry in CI shows whether a failure repeats, and keeps a trace of the first try; a test that fails and then
  // passes still fails the run, so a flaky test is fixed, not hidden.
  retries: process.env.CI ? 1 : 0,
  failOnFlakyTests: !!process.env.CI,
  // A busy machine in CI takes a few times longer than a laptop, which is not a failure.
  timeout: process.env.CI ? 90_000 : 30_000,
  reporter: process.env.CI ? 'github' : 'list',
  use: { viewport: { width: 1360, height: 900 } },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1360, height: 900 } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1360, height: 900 } } },
    // Firefox runs only the check that every gliding plate lands on its item, where each engine's layout counts.
    {
      name: 'firefox',
      testMatch: '**/alignment.spec.ts',
      use: { ...devices['Desktop Firefox'], viewport: { width: 1360, height: 900 } },
    },
    ...(floor && existsSync(floor)
      ? [
          {
            name: 'chromium-floor',
            use: {
              ...devices['Desktop Chrome'],
              viewport: { width: 1360, height: 900 },
              launchOptions: { executablePath: floor },
            },
          },
        ]
      : []),
  ],
});
