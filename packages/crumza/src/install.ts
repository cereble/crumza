import { inside, readInside, removeInside, target, writeInside } from './fs-safe.ts';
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

export type Status = 'create' | 'same' | 'changed';

export interface Planned {
  readonly item: string;
  /** The crumza folder, absolute. */
  readonly dir: string;
  /** Inside the crumza folder. */
  readonly path: string;
  readonly target: string;
  readonly content: string;
  readonly status: Status;
}

/**
 * What adding these items would write, file by file, with whether each is new, unchanged or changed locally. Refuses
 * before anything is written when a file or a folder on the way to it is a link.
 */
export async function plan(resolved: readonly Resolved[], config: Config, dir: string): Promise<Planned[]> {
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
      const existing = await readInside(dir, path);
      const status: Status = existing === undefined ? 'create' : existing === content ? 'same' : 'changed';
      byTarget.set(key, { item: addressLabel(address), dir, path, target: absolute, content, status });
    }
  }
  return [...byTarget.values()];
}

export interface Applied {
  readonly written: readonly Planned[];
  /** Changed locally and left alone. */
  readonly kept: readonly Planned[];
}

/** Writes new files; a file changed locally is replaced only with `overwrite`, or when `ask` says yes. */
export async function apply(
  planned: readonly Planned[],
  options: { readonly overwrite: boolean; readonly ask: (file: Planned) => Promise<boolean> },
): Promise<Applied> {
  const written: Planned[] = [];
  const kept: Planned[] = [];
  for (const file of planned) {
    if (file.status === 'same') continue;
    if (file.status === 'changed' && !options.overwrite && !(await options.ask(file))) {
      kept.push(file);
      continue;
    }
    await writeInside(file.dir, file.path, file.content);
    written.push(file);
  }
  return { written, kept };
}

export type State = 'absent' | 'installed' | 'modified' | 'partial';

/** Whether an item's files are in the folder, and whether any differ from the registry. */
export async function state(item: Item, config: Config, dir: string): Promise<State> {
  let present = 0;
  let differs = false;
  const files = item.files.filter((f) => applies(f, config));
  for (const file of files) {
    const { path, content } = installed(file, config);
    const text = await readInside(dir, path);
    if (text === undefined) continue;
    present++;
    if (text !== content) differs = true;
  }
  if (present === 0) return 'absent';
  if (present < files.length) return 'partial';
  return differs ? 'modified' : 'installed';
}

/** Deletes an item's files: unchanged ones always, changed ones when `force` or `ask` agree. Then prunes empty folders. */
export async function removeFiles(
  item: Item,
  config: Config,
  dir: string,
  options: { readonly force: boolean; readonly ask: (path: string) => Promise<boolean> },
): Promise<{ readonly removed: readonly string[]; readonly kept: readonly string[] }> {
  await checkKept(dir);
  const files = item.files.filter((f) => applies(f, config)).map((file) => installed(file, config));
  // Every path is checked before the first delete, so a link anywhere stops the whole removal.
  for (const { path } of files) await target(dir, path);
  const removed: string[] = [];
  const kept: string[] = [];
  for (const { path, content } of files) {
    if (reserved(path)) continue;
    const text = await readInside(dir, path);
    if (text === undefined) continue;
    if (text !== content && !options.force && !(await options.ask(path))) {
      kept.push(path);
      continue;
    }
    await removeInside(dir, path);
    removed.push(path);
  }
  return { removed, kept };
}
