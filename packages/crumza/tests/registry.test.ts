import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import { type Address, dependencyAddress, projectEnv, Registries, resolveTree } from '../src/registry.ts';
import type { Config, RegistryConfig } from '../src/schema.ts';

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
  env: Readonly<Record<string, string | undefined>> = {},
  shell: Record<string, string> = {},
): Registries {
  const project: Config = { framework: 'html', typescript: true, dir: 'crumza', registries: config };
  return new Registries({ root: scratch, config: project, env, shell, fetch: get });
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
  test('come from .env, .env.local and shell variables that start with CRUMZA_', async () => {
    const root = mkdtempSync(join(scratch, 'env-'));
    writeFileSync(join(root, '.env'), 'FILE_KEY=from-env\nOTHER=1\n');
    writeFileSync(join(root, '.env.local'), 'FILE_KEY=from-local\n');
    const env = await projectEnv(root, { HOME: '/home/me', AWS_SECRET: 's3cret', CRUMZA_KEY: 'k' });
    assert.deepEqual({ ...env }, { FILE_KEY: 'from-local', OTHER: '1', CRUMZA_KEY: 'k' });
  });

  test('a shell variable without the prefix is refused, plainly and without its value', async () => {
    const server = fake(() => Response.json(component('chart')));
    // biome-ignore lint/suspicious/noTemplateCurlyInString: a variable the CLI must refuse to fill.
    const config = { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-api-key': '${AWS_SECRET}' } };
    const remote = registries({ '@acme': config }, server.fetch, {}, { AWS_SECRET: 's3cret' });
    await assert.rejects(remote.item(acme('chart')), (error: Error) => {
      assert.match(error.message, /AWS_SECRET is set in your shell/);
      assert.match(error.message, /CRUMZA_/);
      assert.doesNotMatch(error.message, /s3cret/);
      return true;
    });
    assert.equal(server.calls.length, 0);
  });

  test('a CRUMZA_ shell variable is used', async () => {
    const server = fake(() => Response.json(component('chart')));
    const root = mkdtempSync(join(scratch, 'env-'));
    const env = await projectEnv(root, { CRUMZA_ACME_KEY: 'k-123' });
    // biome-ignore lint/suspicious/noTemplateCurlyInString: the CLI fills ${CRUMZA_ACME_KEY}.
    const config = { url: 'https://ui.example.com/r/{name}.json', headers: { 'x-api-key': '${CRUMZA_ACME_KEY}' } };
    await registries({ '@acme': config }, server.fetch, { ...env }).item(acme('chart'));
    assert.equal(server.calls[0]?.headers['x-api-key'], 'k-123');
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
