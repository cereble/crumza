import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

// Downloads the floor's three browser builds: Chromium from the older library, Firefox and WebKit from the newer one,
// since no single Playwright release ships all three floor versions. System libraries are not installed here.
const require = createRequire(import.meta.url);
const cli = (library: string): string => join(dirname(require.resolve(`${library}/package.json`)), 'cli.js');

execFileSync(process.execPath, [cli('chromium-floor'), 'install', 'chromium'], { stdio: 'inherit' });
execFileSync(process.execPath, [cli('gecko-webkit-floor'), 'install', 'firefox', 'webkit'], { stdio: 'inherit' });
