import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before } from 'node:test';
import { stripVTControlCharacters } from 'node:util';
import { buildRegistry } from '../src/build.ts';
import { main } from '../src/cli.ts';
import type { Output } from '../src/ui.ts';

export interface Bench {
  /** The fixture registry, built once before the tests run. */
  readonly registry: string;
  /** A project folder with these files in it. */
  project(name: string, files: Record<string, string>): string;
  /** Runs the CLI against the fixture registry: its exit code and everything it printed. */
  crumza(...args: string[]): Promise<{ code: number; text: string }>;
}

/** A scratch folder for one test file, with the fixture registry built into it, its items given these docs. */
export function bench(docs?: ReadonlyMap<string, string>): Bench {
  const scratch = mkdtempSync(join(tmpdir(), 'crumza-test-'));
  const registry = join(scratch, 'registry');
  const fixtures = new URL('./fixtures/', import.meta.url).pathname;
  before(async () => {
    await buildRegistry({ manifest: join(fixtures, 'registry.json'), out: registry, docs });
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
      return { code, text: stripVTControlCharacters(lines.join('\n')) };
    },
  };
}
