// Every read, write and delete the CLI makes in a project goes through here. A project can come from anyone, and a link
// in it (`crumza/keys -> ~/.ssh`, `CLAUDE.md -> ~/.ssh/authorized_keys`) would carry a write, a read or a delete out of
// the project. So each folder on the way to a file, and the file itself, must be a real one: a link anywhere is
// refused, before and again after folders are made, and a file is used only when it is a plain file with one name.
//
// Paths start from one of two folders. The crumza folder came with the project, so it is checked itself. The project
// root holds the few files init owns (crumza.json, AGENTS.md, the app's stylesheet) and those detection reads; the root
// itself may be reached through a link (a temp folder, a mounted drive), since that is the person's own choice.

import { constants, type Dirent, type Stats } from 'node:fs';
import { lstat, mkdir, open, readdir, realpath, rmdir, unlink } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, sep } from 'node:path';
import { safeDir } from './schema.ts';
import { CliError } from './ui.ts';

/** Why a path was refused, in the words the messages use. */
const REASONS = {
  link: 'is a link',
  file: 'is a file, where a folder should be',
  folder: 'is a folder, where a file should be',
  special: 'is not a regular file',
  hard: 'has a second name elsewhere',
  outside: 'would land outside',
  moved: 'changed while Crumza was using it, so it was left alone',
} as const;

export type Refusal = keyof typeof REASONS;

/** A path on the way to a file is a link, or not a folder, or the file is not a plain one: the CLI will not use it. */
export class LinkError extends CliError {
  override name = 'LinkError';
  readonly reason: Refusal | undefined;

  constructor(message: string, hint: string, reason?: Refusal) {
    super(message, { code: 'link', hint });
    this.reason = reason;
  }
}

/** What a refusal says about the file, such as "is a link". */
export const refusalWords = (reason: Refusal): string => REASONS[reason];

/** A file over the size Crumza reads: refused before it fills memory. */
export class OversizeError extends CliError {
  override name = 'OversizeError';
}

/** Strictly inside `dir`: not the folder itself, not above it, not on another drive. */
export const inside = (dir: string, target: string): boolean => {
  const rel = relative(dir, target);
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
};

const code = (error: unknown): string | undefined =>
  error instanceof Error && 'code' in error ? String(error.code) : undefined;

/** The most Crumza reads of one file unless told otherwise: far more than any source file or setting needs. */
export const READ_LIMIT: number = 16 * 1024 * 1024;

// What the system answers when a folder on the way was swapped while it was used.
const RACED = ['ENOENT', 'EEXIST', 'ENOTDIR', 'EINVAL', 'ELOOP'];

// No such flags on Windows, where the checks around them stand alone.
const NOFOLLOW = constants.O_NOFOLLOW ?? 0;
const NONBLOCK = constants.O_NONBLOCK ?? 0;

/** Where paths start, and how the messages talk about what is found there. */
interface Base {
  readonly dir: string;
  /** The folder's own name when it is checked too: the crumza folder came with the project. */
  readonly self: string | undefined;
}

const folderBase = (dir: string): Base => ({ dir, self: basename(dir) });
const rootBase = (root: string): Base => ({ dir: root, self: undefined });

/** The next step for each refusal: it follows what is there, so a named pipe is never called a link. */
function nextStep(shown: string, reason: Refusal, folder: boolean): string {
  switch (reason) {
    case 'link':
    case 'outside':
      return `Replace ${shown} with a real ${folder ? 'folder' : 'file'}, not a link.`;
    case 'file':
      return `${shown} must be a folder: move that file away.`;
    case 'folder':
      return `Put a regular file at ${shown}, or move the folder away.`;
    case 'special':
      return `Put a regular file at ${shown}: a pipe, a socket or a device is never read or written.`;
    case 'hard':
      return `Delete ${shown}, whose text another name elsewhere keeps, and let Crumza write it again.`;
    case 'moved':
      return 'Something changed the folder while Crumza used it. Make sure nothing else is changing the project.';
  }
}

/** The refusal for a link, a file where a folder should be, or anything but a plain file, with what to do next. */
function refused(base: Base, shown: string, reason: Refusal, folder: boolean): LinkError {
  const where =
    base.self === undefined
      ? 'Crumza reads and writes only real files in the project.'
      : 'Crumza writes only to real files and folders in its own folder.';
  return new LinkError(`${shown} ${REASONS[reason]}. ${where}`, nextStep(shown, reason, folder), reason);
}

/** The run lost a race with something changing the folder: the file was left alone. */
const raced = (base: Base, path: string): LinkError => refused(base, path, 'moved', false);

/**
 * Checks each segment of `path` below the base, in order, and the base too when it is the crumza folder. A link is
 * refused; a file where a folder must be is refused, and so is the last segment when `folder` says it is one. Returns
 * what is at `path`, or undefined when something on the way does not exist yet: what is made there later is checked
 * again.
 */
async function walk(base: Base, path: string, folder = false): Promise<Stats | undefined> {
  const parts = path.split('/');
  const steps = base.self === undefined ? [] : [{ at: base.dir, shown: base.self, folder: true }];
  for (let i = 0; i < parts.length; i++) {
    const shown = parts.slice(0, i + 1).join('/');
    steps.push({
      at: join(base.dir, ...parts.slice(0, i + 1)),
      shown: base.self === undefined ? shown : `${base.self}/${shown}`,
      folder: folder || i < parts.length - 1,
    });
  }
  let last: Stats | undefined;
  for (const step of steps) {
    try {
      last = await lstat(step.at);
    } catch (error) {
      if (code(error) === 'ENOENT') return undefined;
      // A folder swapped for something else while it was walked.
      if (RACED.includes(code(error) ?? '')) throw refused(base, step.shown, 'moved', step.folder);
      throw error;
    }
    if (last.isSymbolicLink()) throw refused(base, step.shown, 'link', step.folder);
    if (step.folder && !last.isDirectory()) throw refused(base, step.shown, 'file', true);
  }
  return last;
}

/**
 * Refuses what is not a plain file of its own: a folder, a named pipe or a device, which could hold the run or never
 * end, and a hard link, whose text is shared with a file elsewhere.
 */
function ownFile(base: Base, path: string, stats: Stats): void {
  if (stats.isDirectory()) throw refused(base, path, 'folder', false);
  if (!stats.isFile()) throw refused(base, path, 'special', false);
  if (stats.nlink > 1) throw refused(base, path, 'hard', false);
}

/** The same file, by device and inode: what was checked is what was opened. */
const same = (a: Stats, b: Stats): boolean => a.dev === b.dev && a.ino === b.ino;

const oversize = (path: string, limit: number): OversizeError => {
  const size = limit >= 1024 * 1024 ? `${limit / 1024 / 1024} MB` : `${limit / 1024} KB`;
  return new OversizeError(`${path} is over ${size}, more than Crumza reads.`);
};

async function checkAt(base: Base, path: string): Promise<void> {
  const stats = await walk(base, path);
  if (stats) ownFile(base, path, stats);
}

async function readAt(base: Base, path: string, limit: number): Promise<string | undefined> {
  const stats = await walk(base, path);
  if (!stats) return undefined;
  ownFile(base, path, stats);
  if (stats.size > limit) throw oversize(path, limit);
  let handle: Awaited<ReturnType<typeof open>>;
  try {
    // O_NOFOLLOW: a link put in place after the check fails to open. O_NONBLOCK: a named pipe cannot hold the run.
    handle = await open(join(base.dir, path), constants.O_RDONLY | NOFOLLOW | NONBLOCK);
  } catch (error) {
    if (code(error) === 'ENOENT') return undefined;
    if (code(error) === 'ELOOP' || code(error) === 'EMLINK') throw refused(base, path, 'link', false);
    throw error;
  }
  try {
    const opened = await handle.stat();
    ownFile(base, path, opened);
    // A folder on the way swapped for a link while the file was opened shows as another file at the same path.
    const now = await walk(base, path);
    if (!now || !same(now, opened)) throw raced(base, path);
    const chunks: Buffer[] = [];
    let size = 0;
    for (;;) {
      const chunk = Buffer.alloc(64 * 1024);
      const { bytesRead } = await handle.read(chunk, 0, chunk.length, null);
      if (bytesRead === 0) break;
      size += bytesRead;
      // A file that grew after the check is refused, not held.
      if (size > limit) throw oversize(path, limit);
      chunks.push(chunk.subarray(0, bytesRead));
    }
    return Buffer.concat(chunks).toString('utf8');
  } finally {
    await handle.close();
  }
}

/** Opens `path` to write, after the checks: never through a link, and a new file only where nothing was. */
async function openToWrite(base: Base, path: string, existed: boolean): Promise<Awaited<ReturnType<typeof open>>> {
  const file = join(base.dir, path);
  try {
    await mkdir(dirname(file), { recursive: true });
    // A link could have been put in place while the folders were made: check again, and compare the real folders.
    const now = await walk(base, path);
    if (now) ownFile(base, path, now);
    const real = await realpath(base.dir);
    const parent = await realpath(dirname(file));
    if (parent !== real && !inside(real, parent)) throw refused(base, path, 'outside', false);
    // O_NOFOLLOW: if the file became a link after the check, opening fails instead of following it. O_EXCL: a file
    // that was not there at the check is made new, never one that appeared since.
    const flags = constants.O_WRONLY | NOFOLLOW | (existed && now ? 0 : constants.O_CREAT | constants.O_EXCL);
    return await open(file, flags, 0o666);
  } catch (error) {
    if (code(error) === 'ELOOP' || code(error) === 'EMLINK') throw refused(base, path, 'link', false);
    if (RACED.includes(code(error) ?? '')) throw raced(base, path);
    throw error;
  }
}

async function writeAt(base: Base, path: string, content: string): Promise<void> {
  const before = await walk(base, path);
  if (before) ownFile(base, path, before);
  const handle = await openToWrite(base, path, before !== undefined);
  try {
    // Written only once it is known to be a plain file with one name, still the one at the path: a hard link shares
    // its text with a file elsewhere, and writing here would change that one too.
    const opened = await handle.stat();
    ownFile(base, path, opened);
    const now = await walk(base, path);
    if (!now || !same(now, opened)) throw raced(base, path);
    const bytes = Buffer.from(content);
    try {
      // Written over what is there, then cut to length: on a full disk the old text is still in place, where a file
      // emptied first would be left empty.
      await handle.writeFile(bytes);
      await handle.truncate(bytes.length);
    } catch (error) {
      // A file this write made is not left half written, to be taken later for one a person changed.
      if (before === undefined) await unlink(join(base.dir, path)).catch(() => undefined);
      throw error;
    }
  } finally {
    await handle.close();
  }
}

/**
 * The crumza folder, absolute, once `dir` (from crumza.json or `init --dir`) is known to be a folder of its own inside
 * `root`, with no link on the way to it from the project root. It may not exist yet.
 */
export async function crumzaFolder(root: string, dir: string): Promise<string> {
  safeDir(dir, 'The crumza folder');
  // The crumza folder is checked as a folder too: it must not be a file.
  await walk(rootBase(root), dir, true);
  return join(root, dir);
}

/** The absolute path of `path` in the crumza folder, once neither the folder nor anything on the way is a link. */
export async function target(dir: string, path: string): Promise<string> {
  await walk(folderBase(dir), path);
  return join(dir, path);
}

/** A file's text in the crumza folder, or undefined when there is none. A link or a hard link is refused. */
export const readInside = (dir: string, path: string): Promise<string | undefined> =>
  readAt(folderBase(dir), path, READ_LIMIT);

/** Writes a file in the crumza folder, making its folders, and never through a link. */
export const writeInside = (dir: string, path: string, content: string): Promise<void> =>
  writeAt(folderBase(dir), path, content);

/**
 * Every file in the crumza folder, as paths inside it. A link is never followed, since what it points at is not the
 * folder's own; hidden names and node_modules are left out. A folder that goes while it is listed is a refusal.
 */
export async function listInside(dir: string, below = ''): Promise<string[]> {
  let entries: Dirent[];
  try {
    entries = await readdir(below === '' ? dir : join(dir, below), { withFileTypes: true });
  } catch (error) {
    if (below === '' && code(error) === 'ENOENT') return [];
    if (RACED.includes(code(error) ?? '')) throw raced(folderBase(dir), below === '' ? '.' : below);
    throw error;
  }
  const out: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.isSymbolicLink()) continue;
    const path = below === '' ? entry.name : `${below}/${entry.name}`;
    if (entry.isDirectory()) out.push(...(await listInside(dir, path)));
    else out.push(path);
  }
  return out;
}

/** Deletes a file in the crumza folder, never through a link, then the folders it leaves empty. */
export async function removeInside(dir: string, path: string): Promise<void> {
  const base = folderBase(dir);
  const file = await target(dir, path);
  try {
    await unlink(file);
  } catch (error) {
    if (code(error) === 'ENOENT') throw raced(base, path);
    throw error;
  }
  for (let folder = dirname(file); inside(dir, folder); folder = dirname(folder)) {
    const stats = await lstat(folder).catch(() => undefined);
    if (!stats?.isDirectory() || (await readdir(folder)).length > 0) break;
    await rmdir(folder);
  }
}

/**
 * A project file's text, such as crumza.json or the app's stylesheet, or undefined when there is none. Refused with a
 * LinkError when it, or a folder on the way below the root, is a link, or it is not a plain file with one name.
 */
export const readProjectFile = (root: string, path: string, limit: number = READ_LIMIT): Promise<string | undefined> =>
  readAt(rootBase(root), path, limit);

/** Writes a project file init owns, never through a link: a new one only where nothing was at the check. */
export const writeProjectFile = (root: string, path: string, content: string): Promise<void> =>
  writeAt(rootBase(root), path, content);

/** Refuses, before anything is written, a project file that a later write would refuse. */
export const checkProjectFile = (root: string, path: string): Promise<void> => checkAt(rootBase(root), path);

/** Refuses a folder in the project that is a link, is reached through one, or is a file. It may not exist yet. */
export async function checkProjectFolder(root: string, path: string): Promise<void> {
  await walk(rootBase(root), path, true);
}

/** Whether something, even a link, is at `path` in the project: a link is found here and refused when it is used. */
export const present = async (root: string, path: string): Promise<boolean> =>
  lstat(join(root, path)).then(
    () => true,
    () => false,
  );

/**
 * Whether `path` names a plain file inside the project, written as a plain relative path, with no link on the way:
 * what a file named in AGENTS.md must be, so the section never points an agent outside the project.
 */
export async function projectFile(root: string, path: string): Promise<boolean> {
  try {
    safeDir(path, 'path');
    if (!inside(root, join(root, path))) return false;
    const stats = await walk(rootBase(root), path);
    return stats?.isFile() === true && stats.nlink === 1;
  } catch {
    return false;
  }
}

/** Whether `path` is a real folder inside the project, with no link on the way. */
export async function projectFolder(root: string, path: string): Promise<boolean> {
  try {
    return (await walk(rootBase(root), path, true)) !== undefined;
  } catch {
    return false;
  }
}
