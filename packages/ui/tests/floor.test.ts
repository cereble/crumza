import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { esbuildTargets, FLOOR, floorWords } from '../scripts/targets.ts';

// The browser floor is set once, in browsers.json. What people read must say the same versions the builds target and
// the floor tests run on, so each place that states it in words is held to it here.
const root = new URL('../../../', import.meta.url);
const read = (path: string): string => readFileSync(new URL(path, root), 'utf8').replace(/\s+/g, ' ');

test('the floor names a version for each browser', () => {
  assert.deepEqual(Object.keys(FLOOR).sort(), ['chrome', 'edge', 'firefox', 'safari']);
  for (const version of Object.values(FLOOR)) assert.ok(Number.isInteger(version) && version > 0);
  assert.deepEqual(
    esbuildTargets().sort(),
    Object.entries(FLOOR)
      .map(([browser, version]) => `${browser}${version}`)
      .sort(),
  );
});

for (const path of ['README.md', 'packages/crumza/README.md']) {
  test(`${path} states the floor as browsers.json sets it`, () => {
    assert.ok(read(path).includes(`${floorWords()} or later`), `${path} should say "${floorWords()} or later"`);
  });
}

test('no build script or test writes its own browser versions', () => {
  // esbuild targets such as chrome125 belong to esbuildTargets() alone.
  const literal = /['"](?:chrome|edge|safari|firefox)\d+(?:\.\d+)?['"]/;
  const scripts = [
    'apps/docs/scripts/build.ts',
    'apps/react/scripts/build.ts',
    'apps/site/scripts/build.ts',
    'packages/crumza/scripts/build.ts',
    'packages/ui/scripts/build.ts',
  ];
  const specs = ['apps/docs/tests/', 'apps/react/tests/', 'apps/site/tests/'].flatMap((folder) =>
    readdirSync(new URL(folder, root))
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => `${folder}${file}`),
  );
  assert.ok(specs.length > 30, 'the test folders were read');
  assert.deepEqual(
    [...scripts, ...specs].filter((file) => literal.test(readFileSync(new URL(file, root), 'utf8'))),
    [],
  );
});
