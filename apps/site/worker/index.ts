/*
 * What runs before crumza.com's static files, on a few addresses alone: /e counts a visit, /stats shows the counts to
 * whoever holds the password, and the pages written for coding agents note who reads them. Every other address is a
 * file and never comes here.
 */
import { holdsSession, openSession } from './session.ts';
import { expiry, insertion, localTime, numbers, type Question, questions, RANGES, shiftDay } from './stats.ts';
import { type Counted, isRobot, isServer, readEvent, readRow, visitorId, visitRow } from './visit.ts';

interface Statement {
  bind(...values: (string | number)[]): Statement;
  run(): Promise<unknown>;
}

/** What the Worker is given, the parts of Cloudflare's own types that it uses. wrangler.jsonc names each. */
export interface Env {
  readonly ASSETS: { fetch(request: Request): Promise<Response> };
  readonly DB: {
    prepare(sql: string): Statement;
    batch(statements: Statement[]): Promise<{ results: Record<string, unknown>[] }[]>;
  };
  /** Holds the days' salts, and what npm and GitHub last said. */
  readonly KEPT: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string, options?: { expirationTtl: number }): Promise<void>;
  };
  readonly LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  readonly STATS_PASSWORD?: string;
}

export interface Context {
  waitUntil(work: Promise<unknown>): void;
}

/** What others count: downloads on npm, day by day, and stars on GitHub. */
export interface Elsewhere {
  readonly downloads: readonly { readonly day: string; readonly downloads: number }[];
  readonly stars: number | null;
}

export type Fetch = (address: string, options: RequestInit) => Promise<Response>;

const PRIVATE = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff' };
const nothing = (status = 204): Response => new Response(null, { status, headers: PRIVATE });
const json = (body: unknown, status = 200, more: Record<string, string> = {}): Response =>
  Response.json(body, { status, headers: { ...PRIVATE, ...more } });

const prepare = (env: Env, { sql, values }: Question): Statement => env.DB.prepare(sql).bind(...values);
const addressOf = (request: Request): string => request.headers.get('cf-connecting-ip') ?? '';

/** From one of our own pages, and from an address that has not sent more in a minute than people do. */
async function welcome(request: Request, env: Env): Promise<boolean> {
  const { origin, pathname } = new URL(request.url);
  if (request.method !== 'POST' || request.headers.get('origin') !== origin) return false;
  return (await env.LIMIT.limit({ key: `${pathname} ${addressOf(request)}` })).success;
}

/** What a page sent, or null for anything longer than ours are or not in our form. */
async function sentBy(request: Request): Promise<unknown> {
  const body = await request.text();
  try {
    return body.length > 2000 ? null : JSON.parse(body);
  } catch {
    return null;
  }
}

/** Counting never gets in a visitor's way: it goes on after the answer, and what goes wrong with it is only logged. */
const keep = (env: Env, context: Context, row: Counted): void =>
  context.waitUntil(prepare(env, insertion(row, new Date())).run().catch(console.error));

let held = { day: '', salt: '', until: 0 };
/**
 * The day's salt, made by its first visit and gone two days later. Two places can each make one as a day begins, and
 * the later one stands; what is held here is read again every minute, so all soon agree on it. That first visit also
 * clears away the counts that are old enough.
 */
async function saltOf(env: Env, now: Date): Promise<string> {
  const { day } = localTime(now);
  if (held.day === day && now.getTime() < held.until) return held.salt;
  let salt = await env.KEPT.get(day);
  if (!salt) {
    salt = crypto.randomUUID() + crypto.randomUUID();
    await env.KEPT.put(day, salt, { expirationTtl: 2 * 86_400 });
    await prepare(env, expiry(now)).run();
  }
  held = { day, salt, until: now.getTime() + 60_000 };
  return salt;
}

async function count(request: Request, env: Env, context: Context): Promise<Response> {
  if (!(await welcome(request, env))) return nothing(403);
  const agent = request.headers.get('user-agent') ?? '';
  const { asn, country } = (request as { cf?: { asn?: number; country?: string } }).cf ?? {};
  const asked = request.headers.get('sec-gpc') === '1' || request.headers.get('dnt') === '1';
  const event = asked || isRobot(agent) || isServer(asn) ? null : readEvent(await sentBy(request));
  if (event) {
    const who = await visitorId(await saltOf(env, new Date()), addressOf(request), agent);
    keep(env, context, visitRow(event, who, agent, country ?? ''));
  }
  return nothing();
}

/** What others count, as they said within the last hour, or the last time they answered. */
async function elsewhere(env: Env, ask: Fetch, now: number): Promise<Elsewhere> {
  const known = JSON.parse((await env.KEPT.get('elsewhere')) ?? 'null') as (Elsewhere & { asked: number }) | null;
  if (known && now - known.asked < 3_600_000) return known;
  const read = async <T>(address: string): Promise<T | null> => {
    const response = await ask(address, { headers: { 'user-agent': 'crumza.com' } }).catch(() => null);
    return response?.ok ? ((await response.json()) as T) : null;
  };
  const day = (back: number): string => new Date(now - back * 86_400_000).toISOString().slice(0, 10);
  const [npm, github] = await Promise.all([
    read<Pick<Elsewhere, 'downloads'>>(
      `https://api.npmjs.org/downloads/range/${day(Math.max(...RANGES))}:${day(0)}/crumza`,
    ),
    read<{ stargazers_count: number }>('https://api.github.com/repos/cereble/crumza'),
  ]);
  const said = {
    downloads: npm?.downloads ?? known?.downloads ?? [],
    stars: github?.stargazers_count ?? known?.stars ?? null,
    // Whoever did not answer is asked again the next time.
    asked: npm && github ? now : 0,
  };
  await env.KEPT.put('elsewhere', JSON.stringify(said));
  return said;
}

async function data(request: Request, env: Env, ask: Fetch): Promise<Response> {
  const asked = Number(new URL(request.url).searchParams.get('days'));
  const range = RANGES.find((days) => days === asked) ?? 7;
  const now = new Date();
  const all = Object.entries(questions(range, now));
  const [answers, { downloads, stars }] = await Promise.all([
    env.DB.batch(all.map(([, question]) => prepare(env, question))),
    elsewhere(env, ask, now.getTime()),
  ]);
  const rows = Object.fromEntries(all.map(([name], i) => [name, answers[i]?.results ?? []]));
  const first = shiftDay(localTime(now).day, 1 - range);
  return json({ ...numbers(range, now, rows), downloads: downloads.filter(({ day }) => day >= first), stars });
}

async function stats(request: Request, env: Env, path: string, ask: Fetch): Promise<Response> {
  if (path === '/stats/open') {
    if (!(await welcome(request, env))) return nothing(403);
    const { password } = ((await sentBy(request)) ?? {}) as { password?: unknown };
    const given = typeof password === 'string' ? password : '';
    const cookie = await openSession(env.STATS_PASSWORD, given, Date.now(), request.url.startsWith('https:'));
    return cookie ? json({}, 200, { 'set-cookie': cookie }) : json({}, 401);
  }
  if (path === '/stats/data') {
    const mine = await holdsSession(env.STATS_PASSWORD, request.headers.get('cookie'), Date.now());
    return mine ? data(request, env, ask) : json({}, 401);
  }
  return env.ASSETS.fetch(request);
}

/** The Worker. It asks npm and GitHub for their counts through `ask`. */
export const site = (ask: Fetch) => ({
  async fetch(request: Request, env: Env, context: Context): Promise<Response> {
    const path = new URL(request.url).pathname;
    if (path === '/e') return count(request, env, context);
    if (path.startsWith('/stats/')) return stats(request, env, path, ask);
    const response = await env.ASSETS.fetch(request);
    if (response.ok && request.method === 'GET' && /^\/llms(-full)?\.txt$|^\/docs\/.*\.md$/.test(path)) {
      keep(env, context, readRow(path, request.headers.get('user-agent') ?? ''));
    }
    return response;
  },
});

export default site((address, options) => fetch(address, options));
