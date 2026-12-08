import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('../', import.meta.url).pathname;

// The docs take Crumza the way any project does: the CLI copies every item into src/crumza, from the registry the
// crumza package was just built with. So every docs build also proves the CLI and the registry.
const cli = new URL('../../../packages/crumza/src/bin.ts', import.meta.url).pathname;
const crumza = (...args: string[]): void => {
  execFileSync(process.execPath, [cli, ...args], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
};
rmSync(`${root}src/crumza`, { recursive: true, force: true });
crumza('init', '--yes', '--force', '--framework', 'html', '--typescript', '--dir', 'src/crumza');
crumza('add', '--all', '--yes');

// The docs open straight from disk, where module scripts are blocked, so everything is bundled into classic files.
const target = ['chrome123', 'edge123', 'safari17.5', 'firefox128'];
rmSync(`${root}dist`, { recursive: true, force: true });
await Promise.all([
  build({
    entryPoints: { docs: `${root}src/main.ts` },
    bundle: true,
    format: 'iife',
    minify: true,
    sourcemap: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
  build({
    entryPoints: { docs: `${root}docs.css` },
    bundle: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
]);
