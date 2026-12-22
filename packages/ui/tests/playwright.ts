import { devices, type PlaywrightTestConfig, type Project } from '@playwright/test';
import { PATIENCE } from './browser.ts';

const ci = !!process.env.CI;
const viewport = { width: 1360, height: 900 };

/** What the browser suites of the docs, React and site apps have in common; each adds what it alone needs. */
export const suite = {
  testDir: 'tests',
  // Every test stands alone, so CI can share a suite out over machines test by test rather than file by file.
  fullyParallel: true,
  forbidOnly: ci,
  // One retry in CI shows whether a failure repeats, and keeps a trace of the first try; a test that fails and then
  // passes still fails the run, so a flaky test is fixed, not hidden.
  retries: ci ? 1 : 0,
  failOnFlakyTests: ci,
  reporter: ci ? 'github' : 'list',
  // A busy machine in CI takes a few times longer than a laptop, which is not a failure.
  timeout: ci ? 90_000 : 30_000,
  expect: { timeout: ci ? PATIENCE : 5_000 },
  use: { viewport },
} satisfies PlaywrightTestConfig;

/** A project named after its engine, in a window the size of a laptop's. */
const engine = (name: string, device: string): Project => ({ name, use: { ...devices[device], viewport } });

export const chromium: Project = engine('chromium', 'Desktop Chrome');
export const webkit: Project = engine('webkit', 'Desktop Safari');
export const firefox: Project = engine('firefox', 'Desktop Firefox');
