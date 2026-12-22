import { defineConfig } from '@playwright/test';
import { chromium, suite, webkit } from '../../packages/ui/tests/playwright.ts';

// The built site, served the way it will be: clean addresses and a real 404.
const PORT = 4788;

export default defineConfig({
  ...suite,
  use: { ...suite.use, baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: `PORT=${PORT} node scripts/serve.ts`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: false,
  },
  projects: [chromium, webkit],
});
