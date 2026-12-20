import { existsSync } from 'node:fs';
import { chromium } from 'chromium-floor';

// Prints where the floor's Chromium is, for the docs suite's chromium-floor project. Nothing is printed when it is
// missing, so that project stays out of the run and Playwright says it found no such project.
const path = chromium.executablePath();
if (existsSync(path)) process.stdout.write(path);
else process.stderr.write('The floor Chromium is not installed: run pnpm --filter @crumza/floor browsers\n');
