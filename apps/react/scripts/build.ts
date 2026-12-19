import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('../', import.meta.url).pathname;

// A React project, set up the way any project would be: the CLI copies every item into src/crumza, React flavour.
const cli = new URL('../../../packages/crumza/src/bin.ts', import.meta.url).pathname;
const crumza = (...args: string[]): void => {
  execFileSync(process.execPath, [cli, ...args], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
};
rmSync(`${root}src/crumza`, { recursive: true, force: true });
crumza('init', '--yes', '--force', '--no-agents', '--framework', 'react', '--typescript', '--dir', 'src/crumza');
crumza('add', '--all', '--icons', '--yes');

// Opened straight from disk by the tests, so React and the page are bundled into classic files.
const target = ['chrome123', 'edge123', 'safari17.5', 'firefox128'];
rmSync(`${root}dist`, { recursive: true, force: true });
await Promise.all([
  build({
    entryPoints: { app: `${root}src/main.tsx` },
    bundle: true,
    format: 'iife',
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"development"' },
    sourcemap: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
  build({
    entryPoints: { app: `${root}src/app.css` },
    bundle: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
]);
