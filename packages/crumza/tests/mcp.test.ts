import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { PassThrough } from 'node:stream';
import { describe, test } from 'node:test';
import { main, VERSION } from '../src/cli.ts';
import { serve } from '../src/mcp.ts';
import { bench } from './helpers.ts';

const { project, crumza } = bench(new Map([['button', '# Button\n\nStarts an action.']]));

interface Reply {
  readonly id: number | string | null;
  readonly result?: {
    readonly protocolVersion?: string;
    readonly capabilities?: unknown;
    readonly serverInfo?: unknown;
    readonly tools?: readonly { readonly name: string; readonly inputSchema: unknown }[];
    readonly content?: readonly { readonly type: string; readonly text: string }[];
    readonly isError?: boolean;
  };
  readonly error?: { readonly code: number };
}

/** A server on in-memory streams: send it lines, read its replies one at a time. */
function connect(cwd: string) {
  const input = new PassThrough();
  const output = new PassThrough();
  const served = serve({ input, output, cwd, version: VERSION, run: main, log: () => {} });
  const replies = createInterface({ input: output })[Symbol.asyncIterator]();
  let id = 0;
  return {
    send(line: string): void {
      input.write(`${line}\n`);
    },
    async next(): Promise<Reply> {
      const { value } = await replies.next();
      return JSON.parse(String(value)) as Reply;
    },
    async request(method: string, params?: object): Promise<Reply> {
      this.send(JSON.stringify({ jsonrpc: '2.0', id: ++id, method, ...(params ? { params } : {}) }));
      return this.next();
    },
    async call(name: string, args: object): Promise<{ text: string; isError: boolean }> {
      const { result } = await this.request('tools/call', { name, arguments: args });
      return { text: result?.content?.map((part) => part.text).join('\n') ?? '', isError: result?.isError === true };
    },
    async close(): Promise<void> {
      input.end();
      await served;
    },
  };
}

describe('the MCP server', () => {
  test('initializes, lists its tools, then searches and views', async () => {
    const server = connect(project('mcp-search', {}));
    const init = await server.request('initialize', {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 'test', version: '1' },
    });
    assert.equal(init.result?.protocolVersion, '2025-06-18');
    assert.deepEqual(init.result?.capabilities, { tools: {} });
    assert.deepEqual(init.result?.serverInfo, { name: 'crumza', version: VERSION });
    const newer = await server.request('initialize', { protocolVersion: '2099-01-01', capabilities: {} });
    assert.equal(newer.result?.protocolVersion, '2025-11-25', 'a version we do not know gets our newest');

    server.send(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }));
    const tools = await server.request('tools/list');
    assert.equal(tools.id, 3, 'the notification got no reply');
    assert.deepEqual(
      tools.result?.tools?.map((tool) => tool.name),
      ['search', 'view', 'add'],
    );

    const found = await server.call('search', { query: 'butt' });
    assert.match(found.text, /^button \(component\): Button\. Starts an action\./);
    assert.doesNotMatch(found.text, /dialog/);
    const viewed = await server.call('view', { name: 'button' });
    assert.ok(viewed.text.startsWith('# Button\n'), viewed.text);
    assert.match((await server.call('view', { name: 'nothing-here' })).text, /no Crumza item named "nothing-here"/);
    await server.close();
  });

  test('adds as `add --yes` does, once the project has a crumza.json', async () => {
    const dir = project('mcp-add', { 'index.html': '<!doctype html>' });
    const server = connect(dir);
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

  test('answers an unknown method with -32601 and a line that is not JSON with -32700', async () => {
    const server = connect(project('mcp-errors', {}));
    assert.equal((await server.request('server/discover')).error?.code, -32601);
    server.send('{"jsonrpc": "2.0", "id": 9,');
    const broken = await server.next();
    assert.equal(broken.error?.code, -32700);
    assert.equal(broken.id, null);
    assert.deepEqual((await server.request('ping')).result, {}, 'still serving');
    await server.close();
  });
});
