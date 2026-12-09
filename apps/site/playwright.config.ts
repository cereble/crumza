import { defineConfig, devices } from '@playwright/test';

// The built site, served the way it will be: clean addresses and a real 404.
const PORT = 4788;

export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}`, viewport: { width: 1360, height: 900 } },
  webServer: {
    command: `PORT=${PORT} node scripts/serve.ts`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1360, height: 900 } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1360, height: 900 } } },
  ],
});
