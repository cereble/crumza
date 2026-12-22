import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { type Env, type Fetch, site } from '../worker/index.ts';

const migrations = new URL('../migrations/', import.meta.url);

/** Opens the page of numbers on a local copy, where they are only a developer's own. */
export const LOCAL_PASSWORD = 'crumza';

const nobody: Fetch = async () => new Response(null, { status: 503 });

/**
 * The site's Worker on this machine: its own code over a SQLite database in memory, set up by the same migrations as the
 * live one. npm and GitHub do not answer it, unless `ask` does for them.
 */
export function localWorker(assets: Env['ASSETS'], ask = nobody): (request: Request) => Promise<Response> {
  const database = new DatabaseSync(':memory:');
  for (const file of readdirSync(migrations).sort()) database.exec(readFileSync(new URL(file, migrations), 'utf8'));
  type Statement = ReturnType<Env['DB']['prepare']>;
  const prepare = (sql: string, values: (string | number)[] = []): Statement => ({
    bind: (...given) => prepare(sql, given),
    run: async () => ({ results: database.prepare(sql).all(...values) }),
  });
  const kept = new Map<string, string>();
  const env: Env = {
    ASSETS: assets,
    DB: {
      prepare,
      batch: (statements) =>
        Promise.all(statements.map((statement) => statement.run())) as ReturnType<Env['DB']['batch']>,
    },
    KEPT: {
      get: async (key) => kept.get(key) ?? null,
      put: async (key, value) => void kept.set(key, value),
    },
    LIMIT: { limit: async () => ({ success: true }) },
    STATS_PASSWORD: LOCAL_PASSWORD,
  };
  const worker = site(ask);
  return async (request) => {
    // What the live Worker puts off until after its answer is done before it here, so whoever asks next sees it.
    const work: Promise<unknown>[] = [];
    const response = await worker.fetch(request, env, { waitUntil: (more) => void work.push(more) });
    await Promise.all(work);
    return response;
  };
}
