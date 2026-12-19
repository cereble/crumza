import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before } from 'node:test';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';
import { buildRegistry } from '../src/build.ts';
import { main } from '../src/cli.ts';
import type { Output } from '../src/ui.ts';

/** An item as a registry serves it, with the frameworks its catalog entry lists. */
export type ServedItem = Record<string, unknown> & {
  readonly name: string;
  readonly type: string;
  readonly frameworks?: readonly string[];
};

export interface Extra {
  /** Items written into the built registry as they are, beside the fixture's: guides, icons, hostile text. */
  readonly items?: readonly ServedItem[];
  /** The catalog's other names for items. */
  readonly aliases?: Readonly<Record<string, string>>;
}

export interface Bench {
  /** The fixture registry, built once before the tests run. */
  readonly registry: string;
  /** A project folder with these files in it. */
  project(name: string, files: Record<string, string>): string;
  /** Runs the CLI against the fixture registry: its exit code, what it printed, and the same before cleaning. */
  crumza(...args: string[]): Promise<{ code: number; text: string; raw: string }>;
}

/** A scratch folder for one test file, with the fixture registry built into it, its items given these docs. */
export function bench(docs?: ReadonlyMap<string, string>, extra: Extra = {}): Bench {
  const scratch = mkdtempSync(join(tmpdir(), 'crumza-test-'));
  const registry = join(scratch, 'registry');
  const fixtures = fileURLToPath(new URL('./fixtures/', import.meta.url));
  before(async () => {
    await buildRegistry({ manifest: join(fixtures, 'registry.json'), out: registry, docs });
    const index = JSON.parse(readFileSync(join(registry, 'index.json'), 'utf8')) as { items: unknown[] };
    for (const { frameworks, ...item } of extra.items ?? []) {
      writeFileSync(join(registry, 'items', `${item.name}.json`), JSON.stringify(item));
      const { files: _files, docs: _docs, ...entry } = item;
      index.items.push({ ...entry, frameworks: frameworks ?? ['react', 'html'] });
    }
    writeFileSync(
      join(registry, 'index.json'),
      JSON.stringify({ ...index, ...(extra.aliases ? { aliases: extra.aliases } : {}) }),
    );
    process.env.CRUMZA_REGISTRY_DIR = registry;
  });
  after(() => rmSync(scratch, { recursive: true, force: true }));
  return {
    registry,
    project(name, files) {
      const dir = join(scratch, name);
      mkdirSync(dir, { recursive: true });
      for (const [path, text] of Object.entries(files)) {
        mkdirSync(join(dir, path, '..'), { recursive: true });
        writeFileSync(join(dir, path), text);
      }
      return dir;
    },
    async crumza(...args) {
      const lines: string[] = [];
      const io: Output = { log: (line = '') => lines.push(line), warn: (line) => lines.push(line) };
      const code = await main(args, io);
      const raw = lines.join('\n');
      return { code, text: stripVTControlCharacters(raw), raw };
    },
  };
}
