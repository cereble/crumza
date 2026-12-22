import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { LOCAL_PASSWORD, localWorker } from '../scripts/local.ts';
import { curves } from '../src/motion/curves.ts';
import type { Elsewhere } from '../worker/index.ts';
import type { Numbers } from '../worker/stats.ts';
import { sourceOf } from '../worker/visit.ts';

// The site's Worker as it runs on Cloudflare, over a real database in memory: visits go in at /e, and what comes out at
// /stats/data is what the owner sees.
const SITE = 'https://crumza.com';
const CHROME =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/161.0.0.0 Safari/537.36';
const PHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 27_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1';

type Site = ReturnType<typeof localWorker>;
interface Who {
  readonly address?: string;
  readonly agent?: string;
  readonly network?: number;
  readonly headers?: Record<string, string>;
}

const open = (): Site => localWorker({ fetch: async () => new Response('A file') });

const send = async (site: Site, event: object, who: Who = {}): Promise<number> => {
  const { address = '203.0.113.1', agent = CHROME, network = 7922, headers = {} } = who;
  const request = new Request(`${SITE}/e`, {
    method: 'POST',
    headers: { origin: SITE, 'user-agent': agent, 'cf-connecting-ip': address, ...headers },
    body: JSON.stringify({ kind: 'view', path: '/', ...event }),
  });
  return (await site(Object.assign(request, { cf: { asn: network, country: 'US' } }))).status;
};

const signIn = (site: Site, password: string): Promise<Response> =>
  site(
    new Request(`${SITE}/stats/open`, {
      method: 'POST',
      headers: { origin: SITE },
      body: JSON.stringify({ password }),
    }),
  );

const read = async (site: Site, days = 7): Promise<Numbers & Elsewhere> => {
  const cookie = (await signIn(site, LOCAL_PASSWORD)).headers.get('set-cookie')?.split(';')[0] ?? '';
  return (await (
    await site(new Request(`${SITE}/stats/data?days=${days}`, { headers: { cookie } }))
  ).json()) as Numbers & Elsewhere;
};

/** A list as names and totals. */
const list = (numbers: Numbers, name: string): (string | number)[][] =>
  (numbers.lists[name] ?? []).map((line) => [line.name, line.total]);

test('a visit is counted as it happened: its pages, its time, what was copied and where it came from', async () => {
  const site = open();
  await send(site, { entry: true, from: 'www.google.co.in' });
  await send(site, { kind: 'stay', value: 40 });
  await send(site, { path: '/docs/components/select/' });
  await send(site, { kind: 'stay', path: '/docs/components/select/', value: 95 });
  await send(site, { kind: 'copy', path: '/docs/components/select/', detail: 'npx crumza add select' });
  await send(site, { kind: 'copy', path: '/docs/components/select/', detail: 'React code' });
  const phone = { address: '203.0.113.2', agent: PHONE };
  await send(site, { path: '/icons/', entry: true, source: 'chatgpt.com', campaign: 'Beta' }, phone);
  await send(site, { kind: 'icon', path: '/icons/', detail: 'bell' }, phone);
  await send(site, { kind: 'search', path: '/icons/', detail: 'Date picker', value: 0 }, phone);

  const numbers = await read(site);
  assert.deepEqual(numbers.now, { visitors: 2, views: 3, seconds: 135, commands: 1 });
  assert.deepEqual(numbers.steps, { came: 2, docs: 1, copied: 1, installed: 1 });
  assert.equal(numbers.here, 2);
  assert.deepEqual(list(numbers, 'sources'), [
    ['ChatGPT', 1],
    ['Google', 1],
  ]);
  assert.deepEqual(list(numbers, 'left'), [
    ['/docs/components/select/', 1],
    ['/icons/', 1],
  ]);
  assert.equal(numbers.lists.pages?.find((page) => page.name === '/docs/components/select/')?.each, 95);
  assert.deepEqual(list(numbers, 'devices'), [
    ['Computer', 1],
    ['Phone', 1],
  ]);
  assert.deepEqual(list(numbers, 'missing'), [['date picker', 1]]);
  assert.deepEqual(list(numbers, 'icons'), [['bell', 1]]);
  assert.deepEqual(list(numbers, 'campaigns'), [['beta', 1]]);
});

test('one person is one visitor all day, and nobody knows them the next', async (t) => {
  // Eleven at night in California is already the next day in UTC; the days are the owner's.
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2027-01-11T07:00:00Z') });
  const site = open();
  await send(site, {});
  t.mock.timers.setTime(Date.parse('2027-01-11T07:30:00Z'));
  await send(site, { path: '/docs/' });
  t.mock.timers.setTime(Date.parse('2027-01-11T09:00:00Z'));
  await send(site, {});
  const { now, slots } = await read(site);
  assert.equal(now.visitors, 2);
  assert.deepEqual(slots.slice(-2), [
    { slot: '2027-01-10', visitors: 1, views: 2, seconds: 0, commands: 0 },
    { slot: '2027-01-11', visitors: 1, views: 1, seconds: 0, commands: 0 },
  ]);
});

test('a time that was not counted has no numbers, and is not compared with', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2027-01-05T20:00:00Z') });
  const site = open();
  await send(site, {});
  const known = (numbers: Numbers): (string | number)[] =>
    numbers.slots.filter(({ visitors }) => visitors !== undefined).map(({ slot }) => slot);
  assert.deepEqual(known(await read(site)), ['2027-01-05']);
  // Noon in California: the afternoon is still to come.
  assert.equal(known(await read(site, 1)).at(-1), 12);

  // Two weeks later the seven days before were counted from end to end, but not the thirty.
  t.mock.timers.setTime(Date.parse('2027-01-19T20:00:00Z'));
  await send(site, {});
  assert.equal((await read(site)).before?.visitors, 0);
  assert.equal((await read(site, 30)).before, null);
});

test('counts are deleted after 25 months', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2027-01-05T20:00:00Z') });
  const site = open();
  await send(site, {});
  t.mock.timers.setTime(Date.parse('2027-01-20T20:00:00Z'));
  await send(site, {});
  t.mock.timers.setTime(Date.parse('2029-02-12T20:00:00Z'));
  await send(site, {});
  assert.equal((await read(site)).since, '2027-01-20');
});

test('only people who let us are counted', async () => {
  const site = open();
  assert.equal(await send(site, {}, { headers: { origin: 'https://example.com' } }), 403);
  await send(site, {}, { headers: { 'sec-gpc': '1' } });
  await send(site, {}, { headers: { dnt: '1' } });
  await send(site, {}, { agent: 'Mozilla/5.0 (compatible; Googlebot/2.1)' });
  await send(site, {}, { agent: CHROME.replace('Chrome', 'HeadlessChrome') });
  await send(site, {}, { agent: 'node' });
  // A program on a rented server that passes for a browser.
  await send(site, {}, { network: 16509 });
  await send(site, { kind: 'anything' });
  await send(site, { path: 'https://example.com/' });
  const numbers = await read(site);
  assert.equal(numbers.now.visitors, 0);
  assert.equal(numbers.since, null);
});

test('words that could be somebody’s are not kept', async () => {
  const site = open();
  for (const detail of ['ana@example.com', '+1 (415) 555-0100', 'tabs']) await send(site, { kind: 'search', detail });
  assert.deepEqual(list(await read(site), 'searches'), [['tabs', 1]]);
});

test('an agent’s read of a page written for agents is counted by the name it gives', async () => {
  const site = open();
  for (const [path, agent] of [
    ['/llms.txt', 'Claude-User/1.0'],
    ['/docs/components/select/index.md', 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)'],
    ['/llms-full.txt', 'curl/8.7.1'],
    ['/docs/', 'Claude-User/1.0'],
  ]) {
    await site(new Request(SITE + path, { headers: { 'user-agent': agent ?? '' } }));
  }
  const numbers = await read(site);
  assert.deepEqual(list(numbers, 'readers'), [
    ['Claude', 2],
    ['curl', 1],
  ]);
  assert.equal(numbers.now.visitors, 0);
});

test('what npm and GitHub count is asked for once an hour, and outlasts a time they do not answer', async (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2027-01-11T20:00:00Z') });
  let answers = true;
  let asked = 0;
  const downloads = [
    { day: '2026-12-30', downloads: 5 },
    { day: '2027-01-10', downloads: 7 },
  ];
  const site = localWorker({ fetch: async () => new Response('A file') }, async (address) => {
    asked += 1;
    if (!answers) return new Response(null, { status: 429 });
    return Response.json(address.includes('npmjs') ? { downloads } : { stargazers_count: 12 });
  });
  const expected = { downloads: downloads.slice(1), stars: 12 };
  const said = async (): Promise<object> => {
    const { downloads, stars } = await read(site);
    return { downloads, stars };
  };
  assert.deepEqual(await said(), expected);
  assert.deepEqual(await said(), expected);
  assert.equal(asked, 2);
  answers = false;
  t.mock.timers.setTime(Date.parse('2027-01-11T22:00:00Z'));
  assert.deepEqual(await said(), expected);
  assert.equal((await read(site, 30)).downloads.length, 2);
  assert.equal(asked, 6);
});

test('the numbers open to the password alone', async () => {
  const site = open();
  const data = (cookie: string): Promise<Response> => site(new Request(`${SITE}/stats/data`, { headers: { cookie } }));
  assert.equal((await data('')).status, 401);
  assert.equal((await signIn(site, 'guess')).status, 401);
  const cookie = (await signIn(site, LOCAL_PASSWORD)).headers.get('set-cookie') ?? '';
  assert.match(cookie, /; Path=\/stats; .*HttpOnly; SameSite=Strict; Secure$/);
  const [given = ''] = cookie.split(';');
  assert.equal((await data(given)).status, 200);
  // One that says it lasts longer is no longer signed.
  assert.equal((await data(given.replace(/=\d/, '=9'))).status, 401);
});

test('a site is called what people call it', () => {
  const from = (host: string, source = ''): string => Object.values(sourceOf({ from: host, source })).join(', ');
  assert.equal(from('google.com'), 'Google, Search');
  assert.equal(from('google.co.uk'), 'Google, Search');
  assert.equal(from('gemini.google.com'), 'Gemini, AI assistants');
  assert.equal(from('old.reddit.com'), 'Reddit, Social');
  assert.equal(from('notgoogle.com'), 'notgoogle.com, Other sites');
  assert.equal(from('t.co', 'newsletter'), 'newsletter, Campaigns');
  assert.equal(from(''), 'Direct, Direct');
});

test('the live site runs the Worker on every address it answers', () => {
  const config = readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  const patterns = /"run_worker_first": \[(.*?)\]/s.exec(config)?.[1]?.match(/[^", ]+/g) ?? [];
  const runs = (path: string): boolean =>
    patterns.some((pattern) => new RegExp(`^${pattern.replaceAll('.', '\\.').replaceAll('*', '.*')}$`).test(path));
  for (const path of ['/e', '/stats/open', '/stats/data', '/llms.txt', '/llms-full.txt', '/docs/theming/index.md']) {
    assert.ok(runs(path), path);
  }
  assert.ok(!runs('/docs/theming/'), 'a page is served as a file');
});

test('a line on the chart stays between the numbers it joins', () => {
  const heights = [40, 0, 0, 90, 30, 31, 100, 100, 5];
  for (const [i, part] of curves(heights.map((y, x) => [x * 10, y])).entries()) {
    const [, y1 = 0, , y2 = 0] = (part.match(/[\d.-]+/g) ?? []).map(Number);
    const ends = [heights[i] ?? 0, heights[i + 1] ?? 0];
    for (const y of [y1, y2]) assert.ok(y >= Math.min(...ends) - 0.01 && y <= Math.max(...ends) + 0.01, part);
  }
});
