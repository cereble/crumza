import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/**
 * What a build was made from, written to dist/.build.json and read back by the deploy: the commit, whether the tree
 * had uncommitted changes, the registry it documents, and how many pages it wrote.
 */
export interface BuildStamp {
  readonly commit: string | null;
  readonly dirty: boolean;
  readonly registry: string;
  readonly pages: number;
}

/** Every file under a folder, as paths relative to it with forward slashes, sorted. */
export function filesIn(dir: string): string[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort();
}

/** One hash of a registry folder: every file's path and bytes, so a rename or an edit anywhere changes it. */
export function registryDigest(dir: string): string {
  const hash = createHash('sha256');
  for (const file of filesIn(dir)) {
    hash.update(`${file}\0`);
    hash.update(
      createHash('sha256')
        .update(readFileSync(join(dir, file)))
        .digest(),
    );
  }
  return hash.digest('hex');
}

/** The pages of a build: its HTML files. */
export const countPages = (dist: string): number => filesIn(dist).filter((file) => file.endsWith('.html')).length;

/** The commit checked out, and whether anything differs from it, untracked files included. Null without Git. */
export function gitState(repo: string): { commit: string | null; dirty: boolean } {
  try {
    const git = (...args: string[]): string => execFileSync('git', args, { cwd: repo, encoding: 'utf8' }).trim();
    return { commit: git('rev-parse', 'HEAD'), dirty: git('status', '--porcelain') !== '' };
  } catch {
    return { commit: null, dirty: true };
  }
}

/** Why a build must not be deployed now, or null when it may: it must be whole, of this clean commit and registry. */
export function refusal(stamp: BuildStamp | null, now: BuildStamp): string | null {
  if (!stamp) return 'dist has no .build.json. Build the site first.';
  if (stamp.dirty) return 'the build was made from uncommitted changes. Commit, build again, then deploy.';
  if (now.dirty) return 'the tree has uncommitted changes. Commit them, build again, then deploy.';
  if (!stamp.commit || !now.commit) return 'the commit is unknown, so the build cannot be matched to the source.';
  if (stamp.commit !== now.commit) {
    return `dist was built from ${stamp.commit.slice(0, 7)}, and ${now.commit.slice(0, 7)} is checked out. Build again.`;
  }
  if (stamp.registry !== now.registry) return 'dist was built from another registry. Build again.';
  if (stamp.pages !== now.pages) return `dist holds ${now.pages} pages of the ${stamp.pages} its build wrote.`;
  return null;
}
