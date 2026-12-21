// What the CLI put in a project's crumza folder, kept beside the files so a later version can tell its own older text
// from a person's edits: the first is brought up to date, the second is never replaced unasked.

import { createHash } from 'node:crypto';
import { readInside, writeInside } from './fs-safe.ts';

export const LOCK_FILE = 'crumza.lock.json';

export interface Lock {
  /** The version that wrote last; undefined without a record. */
  readonly version: string | undefined;
  /** Items added from other registries, as @namespace/name, so an update asks for them again. */
  readonly items: Set<string>;
  /** Each file's fingerprint as Crumza wrote it, by its path in the folder. */
  readonly files: Map<string, string>;
  /** There is a record, and it cannot be read, as after a merge that left its marks in it. */
  readonly broken: boolean;
}

const NAMED = /^@[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9-]*$/;

/** Line endings aside: Git on Windows may check a file out with other ones, which is no change of anyone's. */
const plain = (text: string): string => text.replaceAll('\r\n', '\n');

export const sameText = (a: string, b: string): boolean => a === b || plain(a) === plain(b);

/** A short mark of what a file holds: enough to know a text again, not to keep it. */
export const fingerprint = (text: string): string =>
  createHash('sha256').update(plain(text)).digest('hex').slice(0, 16);

export const emptyLock = (): Lock => ({ version: undefined, items: new Set(), files: new Map(), broken: false });

/** The record in the folder. One that is missing or cannot be read knows nothing, so every changed file is kept. */
export async function readLock(dir: string): Promise<Lock> {
  const text = await readInside(dir, LOCK_FILE);
  if (text === undefined) return emptyLock();
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return { ...emptyLock(), broken: true };
  }
  const field = (name: string): unknown =>
    typeof json === 'object' && json !== null && Object.hasOwn(json, name) ? Reflect.get(json, name) : undefined;
  const version = field('version');
  const items = field('items');
  const files = field('files');
  const marks = typeof files === 'object' && files !== null ? Object.entries(files) : [];
  return {
    version: typeof version === 'string' ? version : undefined,
    items: new Set(Array.isArray(items) ? items.filter((each) => typeof each === 'string' && NAMED.test(each)) : []),
    files: new Map(marks.filter((entry): entry is [string, string] => typeof entry[1] === 'string')),
    broken: false,
  };
}

/** Writes the record, one file a line and in order, so two branches that add different parts merge. */
export async function writeLock(dir: string, lock: Lock, version: string): Promise<void> {
  const text = `${JSON.stringify(
    {
      about: 'Written by the crumza CLI, so an update can tell its own files from the ones you changed. Commit it.',
      version,
      ...(lock.items.size > 0 ? { items: [...lock.items].sort() } : {}),
      files: Object.fromEntries([...lock.files].sort(([a], [b]) => (a < b ? -1 : 1))),
    },
    null,
    2,
  )}\n`;
  if ((await readInside(dir, LOCK_FILE)) !== text) await writeInside(dir, LOCK_FILE, text);
}
