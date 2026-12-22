import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { type BuildStamp, countPages, filesIn, gitState, refusal, registryDigest } from './stamp.ts';

// Deploys crumza.com only from a whole build of the committed tree (dist/.build.json says what it was made from), and
// only when npm already serves the registry the site documents, so the docs never name a component or an option that
// `npx crumza` cannot add. Publish the CLI first, then build, then deploy.
const site = new URL('../', import.meta.url).pathname;
const repo = new URL('../../../', import.meta.url).pathname;
const cli = join(repo, 'packages/crumza');
const local = join(cli, 'registry');
const { version } = JSON.parse(readFileSync(join(cli, 'package.json'), 'utf8')) as { version: string };

const refuse = (reason: string): never => {
  console.error(`Not deploying crumza.com: ${reason}`);
  process.exit(1);
};

const stampFile = join(site, 'dist/.build.json');
const stamp = existsSync(stampFile) ? (JSON.parse(readFileSync(stampFile, 'utf8')) as BuildStamp) : null;
const now: BuildStamp = {
  ...gitState(repo),
  registry: existsSync(local) ? registryDigest(local) : '',
  pages: existsSync(join(site, 'dist')) ? countPages(join(site, 'dist')) : 0,
};
const wrong = refusal(stamp, now);
if (wrong) refuse(wrong);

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

const files = filesIn(local);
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

console.log(`npm serves crumza@${version} with this registry, and dist is a whole build of ${now.commit}. Deploying.`);
// The site's own pinned wrangler, never one fetched at deploy time with the Cloudflare credentials in reach.
const wrangler = (...given: string[]): void => {
  execFileSync('pnpm', ['exec', 'wrangler', ...given], { cwd: site, stdio: 'inherit' });
};
// The tables that visits are counted in come before the Worker that writes to them.
wrangler('d1', 'migrations', 'apply', 'DB', '--remote');
wrangler('deploy');
