import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rm, rmdir, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative, sep } from 'node:path';
import { addressLabel, type Resolved } from './registry.ts';
import type { Config, Item, ItemFile } from './schema.ts';
import { CliError } from './ui.ts';

/** The files the CLI itself writes; no item may claim them. */
const RESERVED = new Set(['crumza.css', 'enhance.ts', 'enhance.js', 'theme.css']);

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
  /** Inside the crumza folder. */
  readonly path: string;
  readonly target: string;
  readonly content: string;
  readonly status: Status;
}

/** Strictly inside `dir`: not the folder itself, not above it, not on another drive. */
const inside = (dir: string, target: string): boolean => {
  const rel = relative(dir, target);
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
};

async function readText(path: string): Promise<string | undefined> {
  try {
    return await readFile(path, 'utf8');
  } catch {
    return undefined;
  }
}

/** What adding these items would write, file by file, with whether each is new, unchanged or changed locally. */
export async function plan(resolved: readonly Resolved[], config: Config, dir: string): Promise<Planned[]> {
  const byTarget = new Map<string, Planned>();
  for (const { address, item } of resolved) {
    for (const file of item.files.filter((f) => applies(f, config))) {
      const { path, content } = installed(file, config);
      if (RESERVED.has(path))
        throw new CliError(`${addressLabel(address)} tries to write ${path}, which the CLI keeps.`);
      const target = join(dir, path);
      if (!inside(dir, target))
        throw new CliError(`${addressLabel(address)} tries to write outside the crumza folder.`);
      const other = byTarget.get(target);
      if (other) {
        if (other.content !== content) {
          throw new CliError(`${other.item} and ${addressLabel(address)} both write ${path}, differently.`);
        }
        continue;
      }
      const existing = await readText(target);
      const status: Status = existing === undefined ? 'create' : existing === content ? 'same' : 'changed';
      byTarget.set(target, { item: addressLabel(address), path, target, content, status });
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
    await mkdir(dirname(file.target), { recursive: true });
    await writeFile(file.target, file.content);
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
    const text = await readText(join(dir, path));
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
  const removed: string[] = [];
  const kept: string[] = [];
  for (const file of item.files.filter((f) => applies(f, config))) {
    const { path, content } = installed(file, config);
    const target = join(dir, path);
    const text = await readText(target);
    if (text === undefined) continue;
    if (text !== content && !options.force && !(await options.ask(path))) {
      kept.push(path);
      continue;
    }
    await rm(target);
    removed.push(path);
    for (let folder = dirname(target); inside(dir, folder); folder = dirname(folder)) {
      if (!existsSync(folder) || (await readdir(folder)).length > 0) break;
      await rmdir(folder);
    }
  }
  return { removed, kept };
}
