// `crumza mcp`: a Model Context Protocol server on stdio, for coding agents. JSON-RPC 2.0, one message per line. The
// output carries protocol messages alone; anything else goes to the log, which the CLI sends to stderr.
import { createInterface } from 'node:readline';
import type { Readable, Writable } from 'node:stream';
import { stripVTControlCharacters } from 'node:util';
import { findRoot } from './project.ts';
import { Registries } from './registry.ts';
import { type CatalogEntry, ITEM_TYPES, SchemaError } from './schema.ts';
import { CliError, type Output } from './ui.ts';

/** The protocol versions this server speaks, newest first. */
export const PROTOCOL_VERSIONS: readonly string[] = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];

const PARSE_ERROR = -32700;
const INVALID_REQUEST = -32600;
const METHOD_NOT_FOUND = -32601;
const INVALID_PARAMS = -32602;
const INTERNAL_ERROR = -32603;

/** At most this many items in one search. */
const SEARCH_LIMIT = 50;

export interface ServeOptions {
  readonly input: Readable;
  readonly output: Writable;
  /** The project folder the tools work in. */
  readonly cwd: string;
  readonly version: string;
  /** Runs one crumza command as the CLI does, printing to `io`, and returns its exit code. */
  readonly run: (argv: readonly string[], io: Output) => Promise<number>;
  /** Where the server's own lines go. Never the output. */
  readonly log?: (line: string) => void;
}

type Json = Record<string, unknown>;
type Id = string | number | null;

interface ToolResult {
  readonly content: readonly { readonly type: 'text'; readonly text: string }[];
  readonly isError?: true;
}

class RpcError extends Error {
  readonly code: number;
  constructor(code: number, message: string) {
    super(message);
    this.code = code;
  }
}

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const idOf = (message: unknown): Id =>
  isObject(message) && (typeof message.id === 'string' || typeof message.id === 'number') ? message.id : null;

const failure = (id: Id, code: number, message: string): Json => ({ jsonrpc: '2.0', id, error: { code, message } });

const text = (body: string, isError = false): ToolResult => ({
  content: [{ type: 'text', text: body }],
  ...(isError ? { isError: true } : {}),
});

const INSTRUCTIONS =
  'Crumza copies motion-led UI components into this project as source, for React or plain HTML: buttons, dialogs, ' +
  'menus, tabs, form controls, overlays, desktop parts and animated icons. Before writing one by hand, search for it, ' +
  'view it for its props, HTML attributes, keys and an example, then add it.';

const TOOLS = [
  {
    name: 'search',
    description:
      'Find Crumza components, blocks and animated icons to add to this project, by words in their name, title or ' +
      'description, names first. Gives each match its name, kind, title and description.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Words to look for, such as "menu", "date" or "arrow". Leave it out to list everything.',
        },
        kind: { type: 'string', enum: [...ITEM_TYPES], description: 'Only items of this kind.' },
      },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'view',
    description:
      'How to use a Crumza item: its docs, with each React prop beside its HTML attribute, the keys and an example in ' +
      'HTML and React, then the files it brings and the items it needs. The same as `npx crumza view <name>`.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'The item, such as "dialog", "icon-bell" or "@acme/chart".' },
      },
      required: ['name'],
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'add',
    description:
      'Add Crumza items to this project, with the items they need, as `npx crumza add --yes` does: a file changed by ' +
      'hand is kept. Says what it wrote. The project needs a crumza.json, from `npx crumza init`.',
    inputSchema: {
      type: 'object',
      properties: {
        names: {
          type: 'array',
          items: { type: 'string' },
          minItems: 1,
          description: 'The items to add, such as ["dialog", "tabs"].',
        },
      },
      required: ['names'],
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true },
  },
] as const;

/** How well an item matches: every word must be in it somewhere, and a word in its name counts most. */
function relevance(entry: CatalogEntry, words: readonly string[]): number {
  if (words.length === 0) return 1;
  const slug = words.join('-');
  const title = (entry.title ?? '').toLowerCase();
  const rest = [entry.description ?? '', ...(entry.categories ?? [])].join(' ').toLowerCase();
  let score = entry.name === slug || entry.name === `icon-${slug}` ? 100 : entry.name.startsWith(slug) ? 10 : 0;
  for (const word of words) {
    if (entry.name.includes(word)) score += 4;
    else if (title.includes(word)) score += 2;
    else if (rest.includes(word)) score += 1;
    else return 0;
  }
  return score;
}

/** Crumza's own items matching the words, best first. */
async function search(args: Json, cwd: string): Promise<ToolResult> {
  const { query: asked = '', kind: wanted } = args;
  if (typeof asked !== 'string') return text('The query is text, such as "menu".', true);
  // A kind in the singular or the plural: icon or icons, component or components.
  const kind =
    typeof wanted === 'string'
      ? ITEM_TYPES.find((type) => type === wanted || `${type}s` === wanted || type === `${wanted}s`)
      : undefined;
  if (wanted !== undefined && !kind) return text(`The kind is one of ${ITEM_TYPES.join(', ')}.`, true);
  const query = asked.trim().toLowerCase();
  const words = query.split(/\s+/).filter(Boolean);
  const catalog = await new Registries({ root: cwd, env: {} }).catalog();
  const found = catalog.items
    .filter((entry) => kind === undefined || entry.type === kind)
    .map((entry, order) => ({ entry, order, score: relevance(entry, words) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order);
  if (found.length === 0) {
    return text(
      query
        ? `Nothing matches "${query}". Try another word, or leave the query out to see everything.`
        : `There are no ${kind} items yet.`,
    );
  }
  const lines = found
    .slice(0, SEARCH_LIMIT)
    .map(
      ({ entry }) => `${entry.name} (${entry.type}): ${[entry.title, entry.description].filter(Boolean).join('. ')}`,
    );
  if (found.length > SEARCH_LIMIT) {
    lines.push(`${SEARCH_LIMIT} of ${found.length} shown. Add a word or a kind to narrow it down.`);
  }
  return text(lines.join('\n'));
}

/** Runs a crumza command and answers with what it printed. */
async function cli(options: ServeOptions, argv: readonly string[]): Promise<ToolResult> {
  const lines: string[] = [];
  const io: Output = { log: (line = '') => lines.push(line), warn: (line) => lines.push(line) };
  const code = await options.run(argv, io);
  return text(stripVTControlCharacters(lines.join('\n')), code !== 0);
}

async function callTool(name: string, args: Json, options: ServeOptions): Promise<ToolResult> {
  const { cwd } = options;
  if (name === 'search') return search(args, cwd);
  if (name === 'view') {
    if (typeof args.name !== 'string' || !args.name) return text('Name the item to view, such as "dialog".', true);
    return cli(options, ['view', '--cwd', cwd, '--', args.name]);
  }
  const names = args.names;
  if (!Array.isArray(names) || names.length === 0 || !names.every((each) => typeof each === 'string')) {
    return text('Name the items to add as a list, such as ["dialog", "tabs"].', true);
  }
  if (!findRoot(cwd)) {
    return text(
      'This project has no crumza.json yet. Run "npx crumza init" in its folder first, then add again.',
      true,
    );
  }
  return cli(options, ['add', '--yes', '--cwd', cwd, '--', ...names]);
}

async function dispatch(method: string, params: unknown, options: ServeOptions): Promise<unknown> {
  if (params !== undefined && !isObject(params)) {
    throw new RpcError(INVALID_PARAMS, 'Invalid params: expected an object.');
  }
  const given = params ?? {};
  switch (method) {
    case 'initialize': {
      const asked = given.protocolVersion;
      return {
        protocolVersion: typeof asked === 'string' && PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: 'crumza', version: options.version },
        instructions: INSTRUCTIONS,
      };
    }
    case 'ping':
      return {};
    case 'tools/list':
      return { tools: TOOLS };
    case 'tools/call': {
      const name = given.name;
      if (typeof name !== 'string' || !TOOLS.some((tool) => tool.name === name)) {
        throw new RpcError(INVALID_PARAMS, `Unknown tool: ${String(name)}`);
      }
      const args = given.arguments ?? {};
      if (!isObject(args)) throw new RpcError(INVALID_PARAMS, 'Invalid params: the arguments are an object.');
      try {
        return await callTool(name, args, options);
      } catch (error) {
        if (error instanceof CliError || error instanceof SchemaError) return text(error.message, true);
        options.log?.(error instanceof Error ? (error.stack ?? error.message) : String(error));
        return text(`Something went wrong: ${error instanceof Error ? error.message : String(error)}`, true);
      }
    }
    default:
      throw new RpcError(METHOD_NOT_FOUND, `Method not found: ${method}`);
  }
}

/** The reply to one message, or nothing for a notification and for answers to requests this server never sends. */
async function handle(message: unknown, options: ServeOptions): Promise<Json | undefined> {
  if (!isObject(message) || message.jsonrpc !== '2.0') {
    return failure(idOf(message), INVALID_REQUEST, 'Invalid request: expected a JSON-RPC 2.0 message.');
  }
  const { id, method } = message;
  if (typeof method !== 'string') {
    if ('result' in message || 'error' in message) return undefined;
    return failure(idOf(message), INVALID_REQUEST, 'Invalid request: no method.');
  }
  if (id === undefined) return undefined;
  if (typeof id !== 'string' && typeof id !== 'number') {
    return failure(null, INVALID_REQUEST, 'Invalid request: the id is a string or a number.');
  }
  try {
    return { jsonrpc: '2.0', id, result: await dispatch(method, message.params, options) };
  } catch (error) {
    if (error instanceof RpcError) return failure(id, error.code, error.message);
    options.log?.(error instanceof Error ? (error.stack ?? error.message) : String(error));
    return failure(id, INTERNAL_ERROR, 'Internal error.');
  }
}

/** Answers one line: a message, or a batch of them. */
async function answer(line: string, options: ServeOptions): Promise<Json | Json[] | undefined> {
  let message: unknown;
  try {
    message = JSON.parse(line);
  } catch {
    return failure(null, PARSE_ERROR, 'Parse error: the line is not JSON.');
  }
  if (!Array.isArray(message)) return handle(message, options);
  if (message.length === 0) return failure(null, INVALID_REQUEST, 'Invalid request: the batch is empty.');
  const replies: Json[] = [];
  for (const each of message) {
    const reply = await handle(each, options);
    if (reply) replies.push(reply);
  }
  return replies.length > 0 ? replies : undefined;
}

/** Serves until the input ends, one message at a time, in the order they came. */
export async function serve(options: ServeOptions): Promise<void> {
  options.log?.(`crumza ${options.version}: MCP server on stdio, in ${options.cwd}`);
  for await (const line of createInterface({ input: options.input, crlfDelay: Number.POSITIVE_INFINITY })) {
    if (line.trim() === '') continue;
    const reply = await answer(line, options);
    if (reply !== undefined) options.output.write(`${JSON.stringify(reply)}\n`);
  }
}
