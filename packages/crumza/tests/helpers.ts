import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer, type IncomingHttpHeaders, type ServerResponse } from 'node:http';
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
    await buildRegistry({ manifest: join(fixtures, 'registry.json'), out: registry, docs, allowOutside: true });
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
      // The fixture registry stands in for the packaged one, as only a caller in code can make it.
      const code = await main(args, io, undefined, { registry });
      const raw = lines.join('\n');
      return { code, text: stripVTControlCharacters(raw), raw };
    },
  };
}

/**
 * Why tests that make file links are skipped here, or false when they can run. Windows makes them only with developer
 * mode or admin rights; folder links (junctions) need neither.
 */
export const noFileLinks: string | false = (() => {
  const dir = mkdtempSync(join(tmpdir(), 'crumza-links-'));
  try {
    symlinkSync(join(dir, 'target'), join(dir, 'link'));
    return false;
  } catch {
    return 'this system cannot make file links';
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
})();

/** Why tests with hard links or named pipes are skipped here, or false when they can run. */
export const noUnixFiles: string | false = process.platform === 'win32' ? 'no hard links or named pipes here' : false;

/** Makes a named pipe at `path`: a file that blocks whoever reads it until something writes. */
export const fifo = (path: string): void => {
  execFileSync('mkfifo', [path]);
};

export interface Served {
  /** The server's address, such as http://127.0.0.1:4000. */
  readonly origin: string;
  /** Every request it got: the path and the headers. */
  readonly requests: { readonly path: string; readonly headers: IncomingHttpHeaders }[];
  close(): Promise<void>;
}

/** A registry on this computer, over plain http: `answer` handles each request by its path. */
export async function serve(answer: (path: string, response: ServerResponse) => void): Promise<Served> {
  const requests: Served['requests'][number][] = [];
  const server = createServer((request, response) => {
    const path = request.url ?? '/';
    requests.push({ path, headers: request.headers });
    answer(path, response);
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;
  return {
    origin: `http://127.0.0.1:${port}`,
    requests,
    close: () =>
      new Promise<void>((resolve) => {
        server.closeAllConnections();
        server.close(() => resolve());
      }),
  };
}

/** Serves items by name at /r/<name>.json, and 404 for anything else. */
export const items =
  (served: Readonly<Record<string, unknown>>) =>
  (path: string, response: ServerResponse): void => {
    const name = /^\/r\/([\w-]+)\.json$/.exec(path)?.[1];
    if (name === undefined || !Object.hasOwn(served, name)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(served[name]));
  };

/** The CLI from source, run as a person runs it: its own process, folder and variables. */
export async function spawnCrumza(
  args: readonly string[],
  options: { readonly cwd: string; readonly env?: Readonly<Record<string, string | undefined>> },
): Promise<{ code: number | null; stdout: string; stderr: string }> {
  const bin = fileURLToPath(new URL('../src/bin.ts', import.meta.url));
  const child = spawn(process.execPath, [bin, ...args], {
    cwd: options.cwd,
    // Only the variables a test names reach the CLI's own settings: none comes from the shell running the tests.
    env: Object.fromEntries(
      Object.entries({ ...process.env, CRUMZA_REGISTRY_DIR: undefined, ...options.env }).filter(
        (entry): entry is [string, string] => entry[1] !== undefined,
      ),
    ),
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (chunk) => {
    stdout += String(chunk);
  });
  child.stderr.on('data', (chunk) => {
    stderr += String(chunk);
  });
  const code = await new Promise<number | null>((resolve) => child.on('close', resolve));
  return { code, stdout, stderr };
}
