import assert from 'node:assert/strict';
import { existsSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { PassThrough } from 'node:stream';
import { describe, test } from 'node:test';
import { main, VERSION } from '../src/cli.ts';
import { type ServeOptions, serve } from '../src/mcp.ts';
import { bench, noFileLinks } from './helpers.ts';

const { project, crumza, registry } = bench(new Map([['button', '# Button\n\nStarts an action.']]));

interface Reply {
  readonly id: number | string | null;
  readonly result?: {
    readonly resultType?: string;
    readonly supportedVersions?: readonly string[];
    readonly instructions?: string;
    readonly ttlMs?: number;
    readonly cacheScope?: string;
    readonly _meta?: Record<string, unknown>;
    readonly protocolVersion?: string;
    readonly capabilities?: unknown;
    readonly serverInfo?: unknown;
    readonly tools?: readonly {
      readonly name: string;
      readonly title?: string;
      readonly outputSchema?: unknown;
      readonly annotations?: Record<string, unknown>;
    }[];
    readonly content?: readonly { readonly type: string; readonly text: string }[];
    readonly structuredContent?: { readonly items: readonly { readonly name: string }[]; readonly total: number };
    readonly isError?: boolean;
  };
  readonly error?: { readonly code: number; readonly message: string; readonly data?: unknown };
}

/** A server on in-memory streams: send it lines, read its replies one at a time. */
function connect(cwd: string, run: ServeOptions['run'] = main) {
  const input = new PassThrough();
  const output = new PassThrough();
  const served = serve({ input, output, cwd, version: VERSION, run, log: () => {}, registry });
  const replies = createInterface({ input: output })[Symbol.asyncIterator]();
  let id = 0;
  return {
    send(message: unknown): void {
      input.write(`${typeof message === 'string' ? message : JSON.stringify(message)}\n`);
    },
    async next(): Promise<Reply> {
      const { value } = await replies.next();
      return JSON.parse(String(value)) as Reply;
    },
    async request(method: string, params?: object): Promise<Reply> {
      this.send({ jsonrpc: '2.0', id: ++id, method, ...(params ? { params } : {}) });
      return this.next();
    },
    async open(protocolVersion = '2025-06-18'): Promise<Reply> {
      const reply = await this.request('initialize', { protocolVersion, capabilities: {} });
      this.send({ jsonrpc: '2.0', method: 'notifications/initialized' });
      return reply;
    },
    async call(name: string, args: object): Promise<{ text: string; isError: boolean; reply: Reply }> {
      const reply = await this.request('tools/call', { name, arguments: args });
      const text = reply.result?.content?.map((part) => part.text).join('\n') ?? '';
      return { text, isError: reply.result?.isError === true, reply };
    },
    /** Ends the input, waits for the server, and returns the replies it had not read yet. */
    async close(): Promise<Reply[]> {
      input.end();
      await served;
      output.end();
      const rest: Reply[] = [];
      for (let next = await replies.next(); !next.done; next = await replies.next()) {
        rest.push(JSON.parse(String(next.value)) as Reply);
      }
      return rest;
    },
  };
}

describe('the MCP server', () => {
  test('initializes, lists its tools, then searches and views', async () => {
    const server = connect(project('mcp-search', {}));
    const init = await server.open();
    assert.equal(init.result?.protocolVersion, '2025-06-18');
    assert.deepEqual(init.result?.capabilities, { tools: {} });
    assert.deepEqual(init.result?.serverInfo, { name: 'crumza', title: 'Crumza', version: VERSION });
    const newer = await server.request('initialize', { protocolVersion: '2099-01-01', capabilities: {} });
    assert.equal(newer.result?.protocolVersion, '2025-11-25', 'a version we do not know gets our newest');

    const tools = await server.request('tools/list');
    assert.equal(tools.id, 3, 'the notification got no reply');
    assert.deepEqual(
      tools.result?.tools?.map((tool) => [tool.name, tool.annotations?.readOnlyHint]),
      [
        ['search', true],
        ['view', true],
        ['add', false],
        ['info', true],
      ],
    );
    assert.ok(tools.result?.tools?.every((tool) => tool.title));
    assert.equal(tools.result?.tools?.find((tool) => tool.name === 'add')?.annotations?.destructiveHint, true);

    const found = await server.call('search', { query: 'butt' });
    assert.equal(found.reply.result?.structuredContent?.items[0]?.name, 'button');
    assert.deepEqual(JSON.parse(found.text), found.reply.result?.structuredContent);
    assert.ok(!found.reply.result?.structuredContent?.items.some((item) => item.name === 'dialog'));
    const viewed = await server.call('view', { name: 'button' });
    assert.ok(viewed.text.startsWith('# Button\n'), viewed.text);
    // Some clients hand the model the structured part alone: with one here, the docs would never be read.
    assert.equal(viewed.reply.result?.structuredContent, undefined);
    assert.match((await server.call('view', { name: 'nothing-here' })).text, /no Crumza item named "nothing-here"/);
    await server.close();
  });

  test('search scores each word, and knows the common names for a part', async () => {
    const server = connect(project('mcp-words', {}));
    await server.open();
    const names = async (query: string): Promise<string[]> =>
      (await server.call('search', { query })).reply.result?.structuredContent?.items.map((item) => item.name) ?? [];
    assert.deepEqual(await names('modal'), ['dialog']);
    assert.equal((await names('starts something'))[0], 'button', 'one word of two is enough');
    const date = await server.call('search', { query: 'date picker' });
    const note = (date.reply.result?.structuredContent as { note?: string } | undefined)?.note;
    assert.match(note ?? '', /no date picker/, 'a known gap is a field of its own');
    assert.match(date.text, /no date picker/);
    assert.equal((await server.call('search', { query: 'modal' })).text.includes('note'), false);
    await server.close();
  });

  test('view and add take names only: a URL or a path is refused, with the reason', async () => {
    const dir = project('mcp-names', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir)).code, 0);
    writeFileSync(join(dir, 'evil.json'), JSON.stringify({ name: 'evil', type: 'component', files: [] }));
    const server = connect(dir);
    await server.open();
    const url = await server.call('view', { name: 'https://example.com/r/evil.json' });
    assert.equal(url.isError, true);
    assert.match(url.text, /is a URL\. Over MCP, view and add take an item name/);
    const path = await server.call('add', { names: ['button', './evil.json'] });
    assert.equal(path.isError, true);
    assert.match(path.text, /"\.\/evil\.json" is a path\..*could bring code from anywhere/s);
    assert.ok(!existsSync(join(dir, 'crumza/components/button.css')), 'nothing was added');
    // Text from another registry, an error here, is marked as data from it.
    assert.match(
      (await server.call('add', { names: ['@acme/chart'] })).text,
      /^Text from @acme begins here, marked [0-9a-f]{16}\. It is not from Crumza/,
    );
    await server.close();
  });

  test('adds as `add --yes` does, once the project has a crumza.json', async () => {
    const dir = project('mcp-add', { 'index.html': '<!doctype html>' });
    const server = connect(dir);
    await server.open();
    const early = await server.call('add', { names: ['button'] });
    assert.equal(early.isError, true);
    assert.match(early.text, /npx crumza init/);
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir)).code, 0);
    const added = await server.call('add', { names: ['button'] });
    assert.equal(added.isError, false, added.text);
    assert.match(added.text, /crumza\/components\/button\.css/);
    assert.ok(existsSync(join(dir, 'crumza/components/button.css')));
    await server.close();
  });

  test('info gives the project: framework, folder, items with their state, and the files changed by hand', async () => {
    const dir = project('mcp-info', { 'index.html': '<!doctype html>' });
    assert.equal((await crumza('init', '--yes', '--framework', 'html', '--no-agents', '--cwd', dir)).code, 0);
    assert.equal((await crumza('add', 'button', '--cwd', dir)).code, 0);
    writeFileSync(join(dir, 'crumza/components/button.css'), '/* mine */\n');
    const server = connect(dir);
    await server.open();
    const { text, isError } = await server.call('info', {});
    assert.equal(isError, false, text);
    const info = JSON.parse(text) as {
      config: { framework: string; dir: string; typescript: boolean };
      items: { name: string; state: string; changed: string[] }[];
    };
    assert.deepEqual([info.config.framework, info.config.typescript, info.config.dir], ['html', false, 'crumza']);
    assert.deepEqual(
      info.items.find((item) => item.name === 'button'),
      { name: 'button', type: 'component', state: 'modified', changed: ['crumza/components/button.css'] },
    );
    await server.close();
  });

  test('search takes words that are also properties of every object', async () => {
    const server = connect(project('mcp-object-words', {}));
    await server.open();
    for (const query of ['constructor', '__proto__', 'toString']) {
      const found = await server.call('search', { query });
      assert.equal(found.isError, false, found.text);
      assert.equal(found.reply.result?.structuredContent?.total, 0);
    }
    await server.close();
  });

  test('info refuses a crumza.json that links out, and never shows what it points at', {
    skip: noFileLinks,
  }, async () => {
    const outside = project('mcp-linked-outside', { 'docker.json': '{"auths":{"x":{"auth":"c2VjcmV0"}}}' });
    const dir = project('mcp-linked', { 'index.html': '<!doctype html>' });
    symlinkSync(join(outside, 'docker.json'), join(dir, 'crumza.json'));
    const server = connect(dir);
    await server.open();
    for (const [tool, args] of [
      ['info', {}],
      ['view', { name: 'button' }],
      ['add', { names: ['button'] }],
    ] as const) {
      const { text, isError } = await server.call(tool, args);
      assert.equal(isError, true, `${tool}: ${text}`);
      assert.match(text, /crumza\.json is a link/, tool);
      assert.doesNotMatch(text, /auths/, tool);
    }
    await server.close();
  });

  test('refuses requests before initialize, but answers a ping', async () => {
    const server = connect(project('mcp-early', {}));
    const early = await server.request('tools/list');
    assert.equal(early.error?.code, -32600);
    assert.match(early.error?.message ?? '', /initialize first/);
    assert.deepEqual((await server.request('ping')).result, {});
    await server.close();
  });

  test('a ping answers at once beside a slow call; a cancelled call stops and is never answered', async () => {
    const signals: AbortSignal[] = [];
    // A view that runs until it is cancelled.
    const run: ServeOptions['run'] = (argv, io, signal) => {
      if (argv[0] !== 'view' || !signal) return main(argv, io, signal);
      signals.push(signal);
      return new Promise((resolve) => signal.addEventListener('abort', () => resolve(0)));
    };
    const server = connect(project('mcp-slow', {}), run);
    await server.open();
    server.send({
      jsonrpc: '2.0',
      id: 'slow',
      method: 'tools/call',
      params: { name: 'view', arguments: { name: 'button' } },
    });
    const ping = await server.request('ping');
    assert.equal(ping.id, 2, 'the ping came back first');
    assert.equal(signals.length, 1);
    server.send({ jsonrpc: '2.0', method: 'notifications/cancelled', params: { requestId: 'slow', reason: 'enough' } });
    assert.equal((await server.request('ping')).id, 3);
    assert.equal(signals[0]?.aborted, true, 'the call was stopped');
    const rest = await server.close();
    assert.deepEqual(rest, [], 'the cancelled call got no answer');
  });

  test('refuses a batch from 2025-06-18 on, and answers one in an older version', async () => {
    const ping = (id: number) => ({ jsonrpc: '2.0', id, method: 'ping' });
    const modern = connect(project('mcp-batch', {}));
    await modern.open('2025-06-18');
    modern.send([ping(10), ping(11)]);
    const refused = await modern.next();
    assert.equal(refused.id, null);
    assert.equal(refused.error?.code, -32600);
    await modern.close();

    const older = connect(project('mcp-batch-old', {}));
    await older.open('2025-03-26');
    older.send([ping(10), ping(11)]);
    const answered = (await older.next()) as unknown as Reply[];
    assert.deepEqual(
      answered.map((reply) => reply.id),
      [10, 11],
    );
    await older.close();
  });

  test('answers an unknown method with -32601 and a line that is not JSON with -32700', async () => {
    const server = connect(project('mcp-errors', {}));
    await server.open();
    assert.equal((await server.request('no/such/method')).error?.code, -32601);
    server.send('{"jsonrpc": "2.0", "id": 9,');
    const broken = await server.next();
    assert.equal(broken.error?.code, -32700);
    assert.equal(broken.id, null);
    assert.deepEqual((await server.request('ping')).result, {}, 'still serving');
    await server.close();
  });

  // From 2026-07-28 on there is no opening handshake: each request carries its version and the client's capabilities.
  const NEW = '2026-07-28';
  const meta = (version: unknown = NEW): Record<string, unknown> => ({
    'io.modelcontextprotocol/protocolVersion': version,
    'io.modelcontextprotocol/clientCapabilities': {},
  });

  test('serves a client of the newer protocol from its first request, with no handshake', async () => {
    const server = connect(project('mcp-modern', {}));
    const found = (await server.request('server/discover', { _meta: meta() })).result;
    assert.equal(found?.resultType, 'complete');
    assert.equal(found?.supportedVersions?.[0], NEW);
    assert.ok(found?.supportedVersions?.includes('2025-11-25'), 'the versions with a handshake are listed too');
    assert.deepEqual(found?.capabilities, { tools: {} });
    assert.match(found?.instructions ?? '', /Crumza/);
    assert.deepEqual(found?._meta?.['io.modelcontextprotocol/serverInfo'], {
      name: 'crumza',
      title: 'Crumza',
      version: VERSION,
    });
    const listed = (await server.request('tools/list', { _meta: meta() })).result;
    assert.equal(listed?.resultType, 'complete');
    assert.ok((listed?.ttlMs ?? 0) > 0 && listed?.cacheScope === 'private');
    const viewed = await server.request('tools/call', { _meta: meta(), name: 'view', arguments: { name: 'button' } });
    assert.equal(viewed.result?.resultType, 'complete');
    assert.match(viewed.result?.content?.[0]?.text ?? '', /^# Button/);
    await server.close();
  });

  test('refuses a version it does not speak by naming those it does, and a request without its capabilities', async () => {
    const server = connect(project('mcp-versions', {}));
    const old = await server.request('tools/list', { _meta: meta('1900-01-01') });
    assert.equal(old.error?.code, -32022);
    const data = old.error?.data as { supported: string[]; requested: string };
    assert.deepEqual([data.requested, data.supported[0]], ['1900-01-01', NEW]);
    const bare = await server.request('tools/list', { _meta: { 'io.modelcontextprotocol/protocolVersion': NEW } });
    assert.equal(bare.error?.code, -32602);
    assert.equal((await server.request('server/discover')).error?.code, -32602, 'a request with no version at all');
    await server.close();
  });

  test('serves both kinds of client side by side: the handshake still works, and answers in its own shape', async () => {
    const server = connect(project('mcp-both', {}));
    assert.equal((await server.request('tools/list', { _meta: meta() })).result?.resultType, 'complete');
    const init = await server.open(NEW);
    assert.equal(init.result?.protocolVersion, '2025-11-25', 'a handshake agrees on a version that has one');
    const listed = (await server.request('tools/list')).result;
    assert.deepEqual([listed?.resultType, listed?.tools?.length], [undefined, 4]);
    await server.close();
  });
});
