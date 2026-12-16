import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gunzipSync } from 'node:zlib';

// Deploys crumza.com only when npm already serves the registry the site documents, so the docs never name a component
// or an option that `npx crumza` cannot add. Publish the CLI first, then deploy.
const cli = new URL('../../../packages/crumza/', import.meta.url);
const { version } = JSON.parse(readFileSync(new URL('package.json', cli), 'utf8')) as { version: string };

const refuse = (reason: string): never => {
  console.error(`Not deploying crumza.com: ${reason}`);
  process.exit(1);
};

/** The files of a tar archive, by path. */
const untar = (archive: Buffer): Map<string, Buffer> => {
  const files = new Map<string, Buffer>();
  const field = (start: number, length: number): string =>
    archive.toString('utf8', start, start + length).replace(/\0[\s\S]*$/, '');
  for (let at = 0; at + 512 <= archive.length; ) {
    const name = field(at, 100);
    if (!name) break;
    const size = Number.parseInt(field(at + 124, 12).trim() || '0', 8);
    const prefix = field(at + 345, 155);
    files.set(prefix ? `${prefix}/${name}` : name, archive.subarray(at + 512, at + 512 + size));
    at += 512 + Math.ceil(size / 512) * 512;
  }
  return files;
};

const meta = await fetch('https://registry.npmjs.org/crumza');
if (!meta.ok) refuse(`npm answered ${meta.status}.`);
const latest = ((await meta.json()) as { 'dist-tags': Record<string, string> })['dist-tags'].latest;
if (latest !== version)
  refuse(`the site is built for crumza@${version}, and npm's latest is ${latest}. Publish first.`);

const tarball = await fetch(`https://registry.npmjs.org/crumza/-/crumza-${version}.tgz`);
if (!tarball.ok)
  refuse(`npm has no tarball for crumza@${version} yet (${tarball.status}). Try again in a few minutes.`);
const published = untar(gunzipSync(Buffer.from(await tarball.arrayBuffer())));

const local = new URL('registry/', cli).pathname;
const files = readdirSync(local, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => relative(local, join(entry.parentPath, entry.name)));
const differ = files.filter(
  (file) => !published.get(`package/registry/${file}`)?.equals(readFileSync(join(local, file))),
);
const missing = [...published.keys()]
  .filter((path) => path.startsWith('package/registry/'))
  .map((path) => path.slice('package/registry/'.length))
  .filter((file) => !files.includes(file));
if (differ.length || missing.length) {
  refuse(
    `the registry differs from crumza@${version} on npm (${[...differ, ...missing].slice(0, 5).join(', ')}). ` +
      'Bump the version, publish, then deploy.',
  );
}

console.log(`npm serves crumza@${version} with this registry. Deploying.`);
execFileSync('npx', ['--yes', 'wrangler@4', 'deploy'], { cwd: new URL('..', import.meta.url), stdio: 'inherit' });
