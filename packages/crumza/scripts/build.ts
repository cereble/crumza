import { execFileSync } from 'node:child_process';
import { chmodSync, rmSync } from 'node:fs';
import { build } from 'esbuild';
import { COMPONENTS } from '../../../apps/site/src/docs/components/index.ts';
import { ICONS } from '../../../apps/site/src/docs/icons/index.ts';
import { itemDocs } from '../../../apps/site/src/docs/markdown.ts';
import { buildRegistry, findBin } from '../src/build.ts';

const root = new URL('../', import.meta.url);
const path = (relative: string): string => new URL(relative, root).pathname;

// The twins are formatted the way the repo formats its own code.
const biome = findBin('biome', path('.'));
const format = (dir: string): void => {
  if (!biome) return;
  execFileSync(
    biome,
    [
      'format',
      '--write',
      '--indent-style=space',
      '--indent-width=2',
      '--line-width=120',
      '--javascript-formatter-quote-style=single',
      '--trailing-commas=all',
      '.',
    ],
    // Run from the folder itself, so Biome reads no config and no ignore file from this repo.
    { cwd: dir, stdio: 'pipe' },
  );
};

// Each item carries its docs, from the site's own pages, so `npx crumza view` and agents read what crumza.com shows.
const docs = itemDocs(COMPONENTS, ICONS);
const result = await buildRegistry({ manifest: path('../ui/registry.json'), out: path('registry'), format, docs });
for (const warning of result.warnings) console.warn(warning);

rmSync(path('dist'), { recursive: true, force: true });
await build({
  entryPoints: { cli: path('src/bin.ts') },
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node22',
  outdir: path('dist'),
  banner: { js: '#!/usr/bin/env node' },
  logLevel: 'warning',
});
chmodSync(path('dist/cli.js'), 0o755);
console.log(`registry: ${result.items} items from ${result.files} files; cli: dist/cli.js`);
