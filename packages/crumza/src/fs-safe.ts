// Every write and delete the CLI makes in a project goes through here. A project can come from anyone, and a link in
// it (`crumza/keys -> ~/.ssh`) would carry a write or a delete out of the project. So each folder on the way to a file,
// and the file itself, must be a real one: a link anywhere is refused, before and again after folders are made.

import { constants } from 'node:fs';
import { lstat, mkdir, open, readdir, readFile, realpath, rmdir, unlink } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, sep } from 'node:path';
import { safeDir } from './schema.ts';
import { CliError } from './ui.ts';

/** A path on the way to a file is a link, or not a folder: the CLI will not write, read or delete through it. */
export class LinkError extends CliError {
  override name = 'LinkError';
}

/** Strictly inside `dir`: not the folder itself, not above it, not on another drive. */
export const inside = (dir: string, target: string): boolean => {
  const rel = relative(dir, target);
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
};

const code = (error: unknown): string | undefined =>
  error instanceof Error && 'code' in error ? String(error.code) : undefined;

/**
 * Checks each segment of `path` below `base`, in order, and `base` too when `self` names it. A link is refused; a file
 * where a folder must be is refused. Stops at the first segment that does not exist yet: what is made there later is
 * checked again.
 */
async function walk(base: string, path: string, self: string | undefined): Promise<void> {
  const parts = path.split('/');
  const steps = [...(self === undefined ? [] : [{ at: base, shown: self, folder: true }])];
  for (let i = 0; i < parts.length; i++) {
    const shown = parts.slice(0, i + 1).join('/');
    steps.push({
      at: join(base, ...parts.slice(0, i + 1)),
      shown: self === undefined ? shown : `${self}/${shown}`,
      folder: i < parts.length - 1,
    });
  }
  for (const { at, shown, folder } of steps) {
    let stats: Awaited<ReturnType<typeof lstat>>;
    try {
      stats = await lstat(at);
    } catch (error) {
      if (code(error) === 'ENOENT') return;
      throw error;
    }
    if (stats.isSymbolicLink()) {
      throw new LinkError(`${shown} is a link. Crumza writes only to real files and folders in its own folder.`);
    }
    if (folder && !stats.isDirectory()) throw new LinkError(`${shown} is a file, where a folder should be.`);
  }
}

/**
 * The crumza folder, absolute, once `dir` (from crumza.json or `init --dir`) is known to be a folder of its own inside
 * `root`, with no link on the way to it from the project root. It may not exist yet.
 */
export async function crumzaFolder(root: string, dir: string): Promise<string> {
  safeDir(dir, 'The crumza folder');
  // The project root itself may be reached through a link (a temp folder, a mounted drive): that is the person's own
  // choice. Only the folders below it come with the project.
  await walk(root, dir, undefined);
  // The crumza folder is checked as a folder too: it must not be a file.
  const stats = await lstat(join(root, dir)).catch(() => undefined);
  if (stats && !stats.isDirectory()) throw new LinkError(`${dir} is a file, where the crumza folder should be.`);
  return join(root, dir);
}

/** The absolute path of `path` in the crumza folder, once neither the folder nor anything on the way is a link. */
export async function target(dir: string, path: string): Promise<string> {
  await walk(dir, path, basename(dir));
  return join(dir, path);
}

/** A file's text, or undefined when there is none. A link on the way is refused, not followed. */
export async function readInside(dir: string, path: string): Promise<string | undefined> {
  const file = await target(dir, path);
  try {
    return await readFile(file, 'utf8');
  } catch (error) {
    if (code(error) === 'ENOENT') return undefined;
    throw error;
  }
}

// No flag on Windows, where the checks above stand alone.
const NOFOLLOW = constants.O_NOFOLLOW ?? 0;

/** Writes a file in the crumza folder, making its folders, and never through a link. */
export async function writeInside(dir: string, path: string, content: string): Promise<void> {
  const file = await target(dir, path);
  await mkdir(dirname(file), { recursive: true });
  // A link could have been put in place while the folders were made: check again, and compare the real folders.
  await target(dir, path);
  const real = await realpath(dir);
  const parent = await realpath(dirname(file));
  if (parent !== real && !inside(real, parent)) {
    throw new LinkError(`${path} would land outside the crumza folder.`);
  }
  let handle: Awaited<ReturnType<typeof open>>;
  try {
    // O_NOFOLLOW: if the file itself became a link after the check, opening fails instead of following it.
    handle = await open(file, constants.O_WRONLY | constants.O_CREAT | NOFOLLOW, 0o666);
  } catch (error) {
    if (code(error) === 'ELOOP' || code(error) === 'EMLINK') {
      throw new LinkError(`${path} is a link. Crumza writes only to real files and folders in its own folder.`);
    }
    throw error;
  }
  try {
    // Emptied only once it is known to be a plain file with one name: a hard link shares its text with a file
    // elsewhere, and writing here would change that one too.
    const stats = await handle.stat();
    if (!stats.isFile() || stats.nlink > 1) {
      throw new LinkError(`${path} is linked to another file. Crumza writes only to files of its own folder.`);
    }
    await handle.truncate(0);
    await handle.writeFile(content);
  } finally {
    await handle.close();
  }
}

/** Deletes a file in the crumza folder, never through a link, then the folders it leaves empty. */
export async function removeInside(dir: string, path: string): Promise<void> {
  const file = await target(dir, path);
  await unlink(file);
  for (let folder = dirname(file); inside(dir, folder); folder = dirname(folder)) {
    const stats = await lstat(folder).catch(() => undefined);
    if (!stats?.isDirectory() || (await readdir(folder)).length > 0) break;
    await rmdir(folder);
  }
}
