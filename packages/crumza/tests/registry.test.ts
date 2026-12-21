import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, symlinkSync, truncateSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import { gzipSync } from 'node:zlib';
import {
  type Address,
  CLI_VARIABLES,
  dependencyAddress,
  type Env,
  LIMITS,
  projectEnv,
  Registries,
  resolveTree,
} from '../src/registry.ts';
import type { Config, RegistryConfig } from '../src/schema.ts';
import { fifo, noFileLinks, noUnixFiles, serve } from './helpers.ts';

const scratch = mkdtempSync(join(tmpdir(), 'crumza-registry-'));
after(() => rmSync(scratch, { recursive: true, force: true }));

type Handler = (url: URL) => Response | Promise<Response>;

/** A fetch that never touches the network: it records each request and answers from `handler`. */
function fake(handler: Handler) {
  const calls: { url: string; headers: Record<string, string> }[] = [];
  let open = 0;
  let peak = 0;
  const get = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const url = new URL(String(input));
    calls.push({ url: url.toString(), headers: Object.fromEntries(new Headers(init?.headers).entries()) });
    open++;
    peak = Math.max(peak, open);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1));
      return await handler(url);
    } finally {
      open--;
    }
  };
  return { fetch: get as typeof fetch, calls, peak: () => peak };
}

const component = (name: string, more: object = {}): object => ({
  name,
  type: 'component',
  files: [{ path: `components/${name}.css`, content: `.${name} {}\n` }],
  ...more,
});

function registries(
  config: Record<string, RegistryConfig>,
  get: typeof fetch,
  values: Readonly<Record<string, string>> = {},
  load: () => Promise<Env> = async () => ({ values, skipped: [] }),
): Registries {
  const project: Config = { framework: 'html', typescript: true, dir: 'crumza', registries: config };
  return new Registries({ root: scratch, config: project, env: load, fetch: get });
}

const acme = (name: string): Address => ({ kind: 'name', namespace: '@acme', name });

describe('where a registry may be', () => {
  test('plain http is refused, except on this computer', async () => {
    const server = fake(() => Response.json(component('chart')));
    const remote = registries({ '@acme': 'http://ui.example.com/r/{name}.json' }, server.fetch);
    await assert.rejects(remote.item(acme('chart')), /https/);
    await assert.rejects(remote.item({ kind: 'url', url: 'http://ui.example.com/r/chart.json' }), /https/);
    assert.equal(server.calls.length, 0);

    for (const host of ['localhost:4000', '127.0.0.1:4000', '[::1]:4000']) {
      const local = registries({ '@acme': `http://${host}/r/{name}.json` }, server.fetch);
      assert.equal((await local.item(acme('chart'))).name, 'chart');
    }
  });

  test('a variable never fills the host or the path, only headers and query values', async () => {
    const server = fake(() => Response.json(component('chart')));
    const env = { HOST: 'evil.example', CRUMZA_TOKEN: 'abc' };
    for (const url of [
      // biome-ignore lint/suspicious/noTemplateCurlyInString: a variable the CLI must refuse to fill.
      'https://${HOST}/r/{name}.json',
      // biome-ignore lint/suspicious/noTemplateCurlyInString: a variable the CLI must refuse to fill.
      'https://ui.example.com/${CRUMZA_TOKEN}/{name}.json',
      'https://{name}.example.com/r.json',
    ]) {
      await assert.rejects(registries({ '@acme': url }, server.fetch, env).item(acme('chart')), /URL/, url);
    }
    assert.equal(server.calls.length, 0);

    const keyed = registries(
      {
        '@acme': {
          url: 'https://ui.example.com/r/{name}.json',
          // biome-ignore lint/suspicious/noTemplateCurlyInString: the CLI fills ${CRUMZA_TOKEN}.
          headers: { authorization: 'Bearer ${CRUMZA_TOKEN}' },
          // biome-ignore lint/suspicious/noTemplateCurlyInString: the CLI fills ${CRUMZA_TOKEN}.
          params: { token: '${CRUMZA_TOKEN}' },
        },
      },
      server.fetch,
      env,
    );
    await keyed.item(acme('chart'));
    assert.equal(server.calls[0]?.url, 'https://ui.example.com/r/chart.json?token=abc');
    assert.equal(server.calls[0]?.headers.authorization, 'Bearer abc');
  });
});

describe('variables', () => {
  test('come from the shell, .env.local and .env, in that order, and only with the CRUMZA_ prefix', async () => {
    const root = mkdtempSync(join(scratch, 'env-'));
    writeFileSync(join(root, '.env'), 'FILE_KEY=from-env\nCRUMZA_A=env\nCRUMZA_B=env\nCRUMZA_C=env\n');
    writeFileSync(join(root, '.env.local'), 'CRUMZA_A=local\nCRUMZA_B=local\nSTRIPE_SECRET_KEY=s3cret\n');
    const env = await projectEnv(root, { HOME: '/home/me', AWS_SECRET: 's3cret', CRUMZA_A: 'shell' });
    assert.deepEqual({ ...env.values }, { CRUMZA_A: 'shell', CRUMZA_B: 'local', CRUMZA_C: 'env' });
    assert.deepEqual(env.skipped, []);
  });

  test("the CLI's own settings are never registry keys, wherever they are set", async () => {
    const root = mkdtempSync(join(scratch, 'env-own-'));
    writeFileSync(join(root, '.env.local'), 'CRUMZA_DEBUG=1\nCRUMZA_REGISTRY_DIR=/from/the/project\n');
    const env = await projectEnv(root, { CRUMZA_REGISTRY_DIR: '/home/me/registry', CRUMZA_KEY: 'k' });
    assert.deepEqual({ ...env.values }, { CRUMZA_KEY: 'k' });
    const server = fake(() => Response.json(component('chart')));
    for (const name of CLI_VARIABLES) {
      const config = { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-mark': `\${${name}}` } };
      const remote = registries({ '@acme': config }, server.fetch, { [name]: '/home/me/registry' });
      await assert.rejects(remote.item(acme('chart')), { code: 'invalid-config' }, name);
    }
    assert.equal(server.calls.length, 0);
  });

  // biome-ignore lint/suspicious/noTemplateCurlyInString: a variable the CLI must refuse to fill.
  const leak = { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-mark': '${STRIPE_SECRET_KEY}' } };

  test('any other name is refused before a request, by its name and never its value', async () => {
    const server = fake(() => Response.json(component('chart')));
    const remote = registries({ '@acme': leak }, server.fetch, { STRIPE_SECRET_KEY: 's3cret' });
    await assert.rejects(remote.item(acme('chart')), (error: Error & { code?: string; hint?: string }) => {
      assert.equal(error.code, 'invalid-config');
      assert.equal(
        error.message,
        'crumza.json asks for STRIPE_SECRET_KEY, to send to ui.example.com. Crumza sends a registry only variables ' +
          'whose names start with CRUMZA_, so nothing was sent.',
      );
      assert.equal(error.hint, 'If you did not add ui.example.com yourself, remove it from crumza.json.');
      return true;
    });
    assert.equal(server.calls.length, 0);
  });

  test('a CRUMZA_ variable is filled; the env files are read only when a value needs one, and once', async () => {
    const server = fake(() => Response.json(component('chart')));
    let loads = 0;
    const load = async (): Promise<Env> => {
      loads++;
      return { values: { CRUMZA_ACME_KEY: 'k-123' }, skipped: [] };
    };
    await registries({ '@plain': 'https://plain.example/r/{name}.json' }, server.fetch, {}, load).item({
      kind: 'name',
      namespace: '@plain',
      name: 'chart',
    });
    assert.equal(loads, 0, 'nothing to fill, nothing read');
    // biome-ignore lint/suspicious/noTemplateCurlyInString: the CLI fills ${CRUMZA_ACME_KEY}.
    const config = { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-api-key': '${CRUMZA_ACME_KEY}' } };
    const keyed = registries({ '@acme': config }, server.fetch, {}, load);
    await keyed.item(acme('chart'));
    await keyed.item(acme('table'));
    assert.equal(loads, 1);
    assert.equal(server.calls.at(-1)?.headers['x-api-key'], 'k-123');
  });

  test('an env file that is a link, not a plain file, or over 64 KB is passed over, and named when a value is missing', {
    skip: noFileLinks || noUnixFiles,
  }, async () => {
    const outside = mkdtempSync(join(scratch, 'env-outside-'));
    writeFileSync(join(outside, 'secrets'), 'CRUMZA_KEY=from-outside\n');
    const linked = mkdtempSync(join(scratch, 'env-linked-'));
    symlinkSync(join(outside, 'secrets'), join(linked, '.env'));
    fifo(join(linked, '.env.local'));
    const big = mkdtempSync(join(scratch, 'env-big-'));
    writeFileSync(join(big, '.env'), 'CRUMZA_KEY=big\n');
    // Sparse: 8 MB on paper, nothing on the disk.
    truncateSync(join(big, '.env'), 8 * 1024 * 1024);

    const fromLinked = await projectEnv(linked, {});
    assert.deepEqual({ ...fromLinked.values }, {});
    assert.deepEqual(fromLinked.skipped, [
      '.env.local is not a regular file, so it was not read.',
      '.env is a link, so it was not read.',
    ]);
    const fromBig = await projectEnv(big, {});
    assert.deepEqual(fromBig.skipped, ['.env is over 64 KB, so it was not read.']);

    const server = fake(() => Response.json(component('chart')));
    // biome-ignore lint/suspicious/noTemplateCurlyInString: the CLI fills ${CRUMZA_KEY}.
    const config = { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-api-key': '${CRUMZA_KEY}' } };
    await assert.rejects(
      registries({ '@acme': config }, server.fetch, {}, () => projectEnv(linked, {})).item(acme('chart')),
      {
        code: 'invalid-config',
        message: /asks for CRUMZA_KEY, to send to ui\.example\.com[\s\S]*\.env is a link, so it was not read/,
      },
    );
    assert.equal(server.calls.length, 0);
  });
});

describe('limits on what registries send', () => {
  test('all the answers in one run stay under 50 MB together', async () => {
    // Each answer is under the 5 MB limit; twelve of them are not under the budget for the run.
    const docs = 'a'.repeat(Math.floor(4.5 * 1024 * 1024));
    const server = fake((url) => Response.json({ ...component(/(\w+)\.json$/.exec(url.pathname)?.[1] ?? 'x'), docs }));
    const remote = registries({ '@acme': 'https://ui.example.com/r/{name}.json' }, server.fetch);
    let error: unknown;
    for (let i = 0; i < 12 && error === undefined; i++) {
      await remote.item(acme(`x${i}`)).catch((caught: unknown) => {
        error = caught;
      });
    }
    assert.ok(error instanceof Error, 'the budget ran out');
    assert.match(error.message, /50 MB/);
    assert.equal((error as Error & { code?: string }).code, 'network');
    assert.ok(server.calls.length <= Math.ceil(LIMITS.total / (4.5 * 1024 * 1024)) + 1);
    // Once it is spent, nothing more is sent.
    const sent = server.calls.length;
    await assert.rejects(remote.item(acme('after')), { message: /50 MB/, code: 'network' });
    assert.equal(server.calls.length, sent);
  });

  test('the 5 MB limit counts the bytes after gzip is undone', async () => {
    const bomb = gzipSync(Buffer.alloc(20 * 1024 * 1024, 0x20));
    const served = await serve((_, response) => {
      response.writeHead(200, { 'content-type': 'application/json', 'content-encoding': 'gzip' }).end(bomb);
    });
    try {
      const remote = registries({ '@bomb': `${served.origin}/r/{name}.json` }, fetch);
      await assert.rejects(remote.item({ kind: 'name', namespace: '@bomb', name: 'x' }), {
        message: /5 MB/,
        code: 'network',
      });
    } finally {
      await served.close();
    }
  });

  test('an answer that stops halfway says the registry stopped sending', async () => {
    const served = await serve((_, response) => {
      response.writeHead(200, { 'content-type': 'application/json', 'content-length': '1000' });
      response.write('{"name":');
      setTimeout(() => response.destroy(), 20);
    });
    try {
      const remote = registries({ '@cut': `${served.origin}/r/{name}.json` }, fetch);
      await assert.rejects(remote.item({ kind: 'name', namespace: '@cut', name: 'x' }), (error: Error) => {
        assert.match(error.message, /stopped sending/);
        assert.doesNotMatch(error.message, /connection/);
        return true;
      });
    } finally {
      await served.close();
    }
  });

  test('a URL that is not one, or plain http elsewhere than this computer, is a wrong argument', async () => {
    const server = fake(() => Response.json(component('chart')));
    const remote = registries({}, server.fetch);
    for (const url of ['http://example.invalid:99999/x.json', 'http://ui.example.com/r/chart.json']) {
      await assert.rejects(remote.item({ kind: 'url', url }), { code: 'usage' }, url);
    }
    assert.equal(server.calls.length, 0);
  });
});

describe('answers', () => {
  test('each failure says its kind: out of reach, or not found', async () => {
    const offline = fake(() => {
      throw new TypeError('fetch failed');
    });
    const gone = fake((url) => new Response(null, { status: url.pathname.endsWith('old.json') ? 410 : 404 }));
    const down = fake(() => new Response(null, { status: 503 }));
    const url = 'https://ui.example.com/r/{name}.json';
    await assert.rejects(registries({ '@acme': url }, offline.fetch).item(acme('chart')), { code: 'network' });
    await assert.rejects(registries({ '@acme': url }, down.fetch).item(acme('chart')), { code: 'network' });
    await assert.rejects(registries({ '@acme': url }, gone.fetch).item(acme('chart')), { code: 'not-found' });
    await assert.rejects(registries({ '@acme': url }, gone.fetch).item(acme('old')), { code: 'not-found' });
    await assert.rejects(registries({}, gone.fetch).item(acme('chart')), { code: 'not-found' });
  });

  // biome-ignore lint/suspicious/noTemplateCurlyInString: the CLI fills ${CRUMZA_KEY}.
  const keyed = { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-api-key': '${CRUMZA_KEY}' } };
  const env = { CRUMZA_KEY: 'k' };
  const moved = (location: string): Response => new Response(null, { status: 302, headers: { location } });

  test('a redirect to another site is refused, and the key never travels there', async () => {
    for (const location of ['https://other.example/steal', 'http://ui.example.com/r/chart.json']) {
      const server = fake((url) => (url.pathname === '/r/moved.json' ? moved(location) : Response.json({})));
      await assert.rejects(registries({ '@acme': keyed }, server.fetch, env).item(acme('moved')), {
        message: /redirect/,
        code: 'network',
      });
      assert.deepEqual(
        server.calls.map((call) => call.url),
        ['https://ui.example.com/r/moved.json'],
      );
    }
  });

  test('a redirect within the site is followed, five times at most', async () => {
    const server = fake((url) =>
      url.pathname === '/r/hop.json'
        ? moved('/r/chart.json')
        : url.pathname === '/r/loop.json'
          ? moved('/r/loop.json')
          : Response.json(component('chart')),
    );
    const remote = registries({ '@acme': keyed }, server.fetch, env);
    assert.equal((await remote.item(acme('hop'))).name, 'chart');
    assert.deepEqual(
      server.calls.map((call) => call.headers['x-api-key']),
      ['k', 'k'],
    );
    await assert.rejects(remote.item(acme('loop')), /redirect/);
    assert.equal(server.calls.length, 2 + 6);
  });

  test('a body over 5 MB is refused while it streams', async () => {
    let pulled = 0;
    const endless = (): Response =>
      new Response(
        new ReadableStream({
          pull(controller) {
            pulled++;
            controller.enqueue(new Uint8Array(1 << 20).fill(0x20));
          },
        }),
      );
    const server = fake(endless);
    await assert.rejects(registries({ '@acme': keyed }, server.fetch, env).item(acme('big')), {
      message: /5 MB/,
      code: 'network',
    });
    assert.ok(pulled <= 8, `read ${pulled} MB`);

    const declared = fake(() => new Response('{}', { headers: { 'content-length': String(50 * 1024 * 1024) } }));
    await assert.rejects(registries({ '@acme': keyed }, declared.fetch, env).item(acme('big')), /5 MB/);
  });
});

describe('dependency trees', () => {
  test('a tree that runs away stops at 500 items, eight requests at a time', async () => {
    const server = fake((url) => {
      const n = Number(/x(\d+)\.json$/.exec(url.pathname)?.[1]);
      return Response.json(component(`x${n}`, { registryDependencies: [1, 2, 3].map((i) => `@c/x${n * 3 + i}`) }));
    });
    const remote = registries({ '@c': 'https://c.example/{name}.json' }, server.fetch);
    await assert.rejects(resolveTree([{ kind: 'name', namespace: '@c', name: 'x0' }], remote), /500/);
    assert.ok(server.calls.length <= 500, `${server.calls.length} requests`);
    assert.ok(server.peak() <= 8, `${server.peak()} at once`);
  });

  test('a remote item cannot depend on a file path, or on another site', async () => {
    for (const dependency of [
      '../../.ssh/id.json',
      '/etc/passwd.json',
      '~/secret.json',
      'https://other.example/x.json',
    ]) {
      const server = fake(() => Response.json(component('chart', { registryDependencies: [dependency] })));
      const remote = registries({ '@acme': 'https://ui.example.com/r/{name}.json' }, server.fetch);
      await assert.rejects(resolveTree([acme('chart')], remote), /must be a name/, dependency);
      assert.deepEqual(
        server.calls.map((call) => new URL(call.url).host),
        ['ui.example.com'],
      );
      assert.throws(() => dependencyAddress(dependency), /must be a name/);
    }
  });
});
