import { inside, readInside, removeInside, target, writeInside } from './fs-safe.ts';
import { fingerprint, LOCK_FILE, type Lock, sameText } from './lock.ts';
import { addressLabel, type Resolved } from './registry.ts';
import type { Config, Item, ItemFile } from './schema.ts';
import { CliError } from './ui.ts';

/** The files the CLI itself writes at the top of the crumza folder; no item may claim them. */
export const RESERVED: ReadonlySet<string> = new Set([
  'crumza.css',
  'enhance.ts',
  'enhance.js',
  'theme.css',
  'tailwind.css',
  LOCK_FILE,
]);

// Compared without case: on a disk that ignores case, THEME.css is theme.css.
const reserved = (path: string): boolean => RESERVED.has(path.toLowerCase());

/** The crumza folder, and the files the CLI keeps in it, must be real: no link may carry the CLI's own writes out. */
async function checkKept(dir: string): Promise<void> {
  for (const name of RESERVED) await target(dir, name);
}

/** Whether a file belongs in a project on this framework. */
export const applies = (file: ItemFile, config: Config): boolean =>
  file.framework === undefined || file.framework === config.framework;

/** Where a file lands and what it holds: a project without TypeScript gets the JavaScript twin. */
export function installed(file: ItemFile, config: Config): { readonly path: string; readonly content: string } {
  if (config.typescript || file.js === undefined) return { path: file.path, content: file.content };
  return { path: file.path.replace(/\.tsx$/, '.jsx').replace(/\.ts$/, '.js'), content: file.js };
}

/** outdated: as an older Crumza wrote it, so nobody's changes are in it. changed: anything else that differs. */
export type Status = 'create' | 'same' | 'outdated' | 'changed';

/** What a file in the folder is, against the text it should hold and the record of what Crumza wrote. */
function statusOf(local: string | undefined, content: string, written: string | undefined): Status {
  if (local === undefined) return 'create';
  if (sameText(local, content)) return 'same';
  return written === fingerprint(local) ? 'outdated' : 'changed';
}

export interface Planned {
  readonly item: string;
  /** The crumza folder, absolute. */
  readonly dir: string;
  /** Inside the crumza folder. */
  readonly path: string;
  readonly target: string;
  readonly content: string;
  readonly status: Status;
  /** Whether Crumza's text is another than the one it last wrote here, or that is not known. */
  readonly news: boolean;
}

/**
 * What adding these items would write, file by file, with whether each is new, unchanged, from an older Crumza or
 * changed locally. Refuses before anything is written when a file or a folder on the way to it is a link.
 */
export async function plan(resolved: readonly Resolved[], config: Config, dir: string, lock: Lock): Promise<Planned[]> {
  await checkKept(dir);
  const byTarget = new Map<string, Planned>();
  for (const { address, item } of resolved) {
    for (const file of item.files.filter((f) => applies(f, config))) {
      const { path, content } = installed(file, config);
      if (reserved(path)) throw new CliError(`${addressLabel(address)} tries to write ${path}, which the CLI keeps.`);
      const absolute = await target(dir, path);
      if (!inside(dir, absolute)) {
        throw new CliError(`${addressLabel(address)} tries to write outside the crumza folder.`);
      }
      // Paths are lowercase, so one key per file even on a disk that ignores case.
      const key = path.toLowerCase();
      const other = byTarget.get(key);
      if (other) {
        if (other.content !== content) {
          throw new CliError(`${other.item} and ${addressLabel(address)} both write ${path}, differently.`);
        }
        continue;
      }
      const written = lock.files.get(path);
      const status = statusOf(await readInside(dir, path), content, written);
      const news = written !== fingerprint(content);
      byTarget.set(key, { item: addressLabel(address), dir, path, target: absolute, content, status, news });
    }
  }
  return [...byTarget.values()];
}

export interface Applied {
  readonly written: readonly Planned[];
  /** Changed locally and left alone. */
  readonly kept: readonly Planned[];
}

/**
 * Writes new files and those from an older Crumza; a file changed locally is replaced only with `overwrite`, or when
 * `ask` says yes. What Crumza wrote, or found as it would write it, goes into the record.
 */
export async function apply(
  planned: readonly Planned[],
  options: { readonly overwrite: boolean; readonly ask: (file: Planned) => Promise<boolean> },
  lock: Lock,
): Promise<Applied> {
  const written: Planned[] = [];
  const kept: Planned[] = [];
  for (const file of planned) {
    if (file.status === 'changed' && !options.overwrite && !(await options.ask(file))) {
      kept.push(file);
      continue;
    }
    if (file.status !== 'same') {
      await writeInside(file.dir, file.path, file.content);
      written.push(file);
    }
    lock.files.set(file.path, fingerprint(file.content));
  }
  return { written, kept };
}

export type State = 'absent' | 'installed' | 'outdated' | 'modified' | 'partial';

export interface Installed {
  /** modified when a person changed any file; else outdated when any is from an older Crumza. */
  readonly state: State;
  /** The files a person changed, as paths in the crumza folder. */
  readonly changed: readonly string[];
}

/** Whether an item's files are in the folder, and what became of them since Crumza wrote them. */
export async function inspect(item: Item, config: Config, dir: string, lock: Lock): Promise<Installed> {
  const found: { path: string; status: Status }[] = [];
  for (const file of item.files.filter((f) => applies(f, config))) {
    const { path, content } = installed(file, config);
    found.push({ path, status: statusOf(await readInside(dir, path), content, lock.files.get(path)) });
  }
  const has = (status: Status): boolean => found.some((file) => file.status === status);
  const changed = found.filter((file) => file.status === 'changed').map((file) => file.path);
  if (found.every((file) => file.status === 'create')) return { state: 'absent', changed };
  const state = has('changed') ? 'modified' : has('outdated') ? 'outdated' : has('create') ? 'partial' : 'installed';
  return { state, changed };
}

/**
 * Deletes an item's files: those as Crumza wrote them, now or before, always; changed ones when `force` or `ask` agree.
 * Then prunes empty folders.
 */
export async function removeFiles(
  item: Item,
  config: Config,
  dir: string,
  options: { readonly force: boolean; readonly ask: (path: string) => Promise<boolean> },
  lock: Lock,
): Promise<{ readonly removed: readonly string[]; readonly kept: readonly string[] }> {
  await checkKept(dir);
  const files = item.files.filter((f) => applies(f, config)).map((file) => installed(file, config));
  // Every path is checked before the first delete, so a link anywhere stops the whole removal.
  for (const { path } of files) await target(dir, path);
  const removed: string[] = [];
  const kept: string[] = [];
  for (const { path, content } of files) {
    if (reserved(path)) continue;
    const status = statusOf(await readInside(dir, path), content, lock.files.get(path));
    if (status === 'create') {
      lock.files.delete(path);
      continue;
    }
    if (status === 'changed' && !options.force && !(await options.ask(path))) {
      kept.push(path);
      continue;
    }
    await removeInside(dir, path);
    lock.files.delete(path);
    removed.push(path);
  }
  return { removed, kept };
}
