/*
 * What crumza.com counts about a visit, as pure functions: what an event may hold, where a visit came from, and what
 * reads the docs. Nothing here names a person. An address and a browser's name are used to tell visitors apart for one
 * day and are never kept (see `visitorId`), and searched words that could be somebody's are dropped.
 */

/** What happened: a page seen, time spent on it, an icon opened, something copied or searched for, a link out. */
const KINDS = ['view', 'stay', 'icon', 'copy', 'search', 'icon-search', 'out'] as const;
export type Kind = (typeof KINDS)[number];

export interface VisitEvent {
  readonly kind: Kind;
  readonly path: string;
  /** The icon opened, what was copied, the words searched, or the site a link went to. */
  readonly detail: string;
  /** Seconds for `stay`; for a search 1 when something matched and 0 when nothing did. */
  readonly value: number;
  /** The site a visit came from, on its first page alone. */
  readonly from: string;
  /** What a link named in `utm_source` and `utm_campaign`. */
  readonly source: string;
  readonly campaign: string;
  /** True for the first page of a visit. */
  readonly entry: boolean;
}

const text = (value: unknown, limit: number): string =>
  typeof value === 'string'
    ? value
        .replace(/[\p{Cc}\s]+/gu, ' ')
        .trim()
        .slice(0, limit)
    : '';
const number = (value: unknown, most: number): number =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(most, Math.max(0, Math.round(value))) : 0;

/** A page left open in front of nobody counts for ten minutes at most. */
const LONGEST_STAY = 600;

/** Searched words that could be somebody's: an email address, or as many digits as a phone number has. */
const personal = (words: string): boolean => words.includes('@') || words.replace(/\D/g, '').length >= 7;

/** A site's name without `www.`, and nothing for what is not a site. */
const site = (host: string): string => {
  const name = host.toLowerCase().replace(/^www\./, '');
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(name) ? name : '';
};

/** An event as a page sends it, checked and cut to size; null for anything else. */
export function readEvent(body: unknown): VisitEvent | null {
  if (typeof body !== 'object' || body === null) return null;
  const given = body as Record<string, unknown>;
  const kind = KINDS.find((one) => one === given.kind);
  const path = text(given.path, 120);
  if (!kind || !/^\/[\w\-/.]*$/.test(path)) return null;
  const detail = text(given.detail, 80);
  const typed = kind === 'search' || kind === 'icon-search';
  return {
    kind,
    path,
    detail: typed && personal(detail) ? '' : detail,
    value: number(given.value, kind === 'stay' ? LONGEST_STAY : 1),
    from: site(text(given.from, 100)),
    source: text(given.source, 40).toLowerCase(),
    campaign: text(given.campaign, 60).toLowerCase(),
    entry: given.entry === true,
  };
}

/** The sites people come from most, by what kind of site they are, with the name each goes by. */
const SITES: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  'AI assistants': {
    'chatgpt.com': 'ChatGPT',
    'openai.com': 'ChatGPT',
    'claude.ai': 'Claude',
    'perplexity.ai': 'Perplexity',
    'gemini.google.com': 'Gemini',
    'copilot.microsoft.com': 'Copilot',
    'grok.com': 'Grok',
  },
  Search: {
    'google.com': 'Google',
    'bing.com': 'Bing',
    'duckduckgo.com': 'DuckDuckGo',
    'ecosia.org': 'Ecosia',
    'yahoo.com': 'Yahoo',
    'baidu.com': 'Baidu',
    'yandex.ru': 'Yandex',
    'kagi.com': 'Kagi',
    'search.brave.com': 'Brave Search',
  },
  Code: {
    'github.com': 'GitHub',
    'gitlab.com': 'GitLab',
    'npmjs.com': 'npm',
    'stackoverflow.com': 'Stack Overflow',
    'codepen.io': 'CodePen',
    'codesandbox.io': 'CodeSandbox',
    'stackblitz.com': 'StackBlitz',
  },
  Social: {
    'x.com': 'X',
    'twitter.com': 'X',
    't.co': 'X',
    'reddit.com': 'Reddit',
    'news.ycombinator.com': 'Hacker News',
    'linkedin.com': 'LinkedIn',
    'lnkd.in': 'LinkedIn',
    'facebook.com': 'Facebook',
    'instagram.com': 'Instagram',
    'youtube.com': 'YouTube',
    'bsky.app': 'Bluesky',
    'threads.com': 'Threads',
    'threads.net': 'Threads',
    'producthunt.com': 'Product Hunt',
    'dev.to': 'DEV',
    'medium.com': 'Medium',
  },
};

export interface Source {
  readonly name: string;
  /** What kind of site it is, such as Search. */
  readonly channel: string;
}

/** Where a visit came from. What the link itself says comes before the site it was on. */
export function sourceOf(event: Pick<VisitEvent, 'from' | 'source'>): Source {
  const given = event.source || event.from;
  if (!given) return { name: 'Direct', channel: 'Direct' };
  // Google has an address in every country, and any site may have one before its own, as old.reddit.com.
  const parts = given.replace(/^(.*\.)?google(\.[a-z]{2,3}){1,2}$/, '$1google.com').split('.');
  for (const host of parts.map((_, i) => parts.slice(i).join('.'))) {
    for (const [channel, names] of Object.entries(SITES)) {
      if (Object.hasOwn(names, host)) return { name: names[host] ?? host, channel };
    }
  }
  return { name: given, channel: event.source ? 'Campaigns' : 'Other sites' };
}

/** Phone, tablet or computer, by the browser's name. An iPad calls itself a Mac, and counts as a computer. */
export function deviceOf(agent: string): string {
  if (/iPad|Tablet|PlayBook|Silk|Android(?!.*Mobile)/i.test(agent)) return 'Tablet';
  return /Mobi|iPhone|iPod/i.test(agent) ? 'Phone' : 'Computer';
}

const BROWSERS: readonly (readonly [string, RegExp])[] = [
  ['Edge', /Edg(e|A|iOS)?\//],
  ['Opera', /OPR\/|Opera/],
  ['Samsung Internet', /SamsungBrowser\//],
  ['Firefox', /Firefox\/|FxiOS\//],
  ['Chrome', /Chrome\/|CriOS\//],
  ['Safari', /Safari\//],
];
export const browserOf = (agent: string): string => BROWSERS.find(([, pattern]) => pattern.test(agent))?.[0] ?? 'Other';

/** A program rather than a person: every browser calls itself Mozilla, and crawlers and checkers say what they are. */
export const isRobot = (agent: string): boolean =>
  !agent.startsWith('Mozilla/') ||
  /bot\b|crawl|spider|slurp|headless|lighthouse|pingdom|monitor|preview|compatible;/i.test(agent);

/**
 * The networks of companies that rent out servers, by number. People do not browse from there, and programs that pass
 * for browsers do, so what comes from one is not counted as a visitor.
 */
const SERVERS: ReadonlySet<number> = new Set(
  Object.values({
    Alibaba: [45102],
    Amazon: [14618, 16509],
    Contabo: [51167],
    DigitalOcean: [14061],
    'Google Cloud': [396982],
    Hetzner: [24940, 212317, 213230],
    Linode: [63949],
    Microsoft: [8075],
    Oracle: [31898],
    OVH: [16276],
    Scaleway: [12876],
    Tencent: [132203],
    Vultr: [20473],
  }).flat(),
);
export const isServer = (network: number | undefined): boolean => network !== undefined && SERVERS.has(network);

const AGENTS: readonly (readonly [string, RegExp])[] = [
  ['Claude', /claude|anthropic/i],
  ['ChatGPT', /gptbot|chatgpt|oai-search/i],
  ['Perplexity', /perplexity/i],
  ['Gemini', /google-extended|gemini|googleother/i],
  ['Google', /googlebot/i],
  ['Copilot', /copilot|bingbot/i],
  ['Meta', /meta-external|facebookbot/i],
];

/** Who read a page written for agents: an assistant, the name another program gives itself, or a person's browser. */
export function readerOf(agent: string): string {
  const known = AGENTS.find(([, pattern]) => pattern.test(agent))?.[0];
  if (known) return known;
  const given = /compatible; ([\w.-]{2,30})/.exec(agent) ?? /^(?!Mozilla\/)([\w.-]{2,30})/.exec(agent);
  return given?.[1] ?? (isRobot(agent) ? 'No name' : 'A browser');
}

/**
 * Tells one visitor from another for a day: a hash of their address, their browser's name and a random salt that is made
 * new every day and then deleted. Without the salt nobody, us included, can work back to the address, or tell that two
 * days' visitors are one person.
 */
export async function visitorId(salt: string, address: string, agent: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${salt}\n${address}\n${agent}`);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return [...hash.subarray(0, 10)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** A row of the events table, but for when it happened. */
export interface Counted {
  readonly who: string;
  readonly kind: Kind | 'read';
  readonly path: string;
  readonly detail: string;
  readonly value: number;
  readonly source: string;
  readonly channel: string;
  readonly campaign: string;
  readonly country: string;
  readonly device: string;
  readonly browser: string;
  readonly entry: number;
}

/** What is kept of an event: where the visitor came from only with the first page of the visit. */
export function visitRow(event: VisitEvent, who: string, agent: string, country: string): Counted {
  const source = event.entry ? sourceOf(event) : { name: '', channel: '' };
  return {
    who,
    kind: event.kind,
    path: event.path,
    detail: event.detail,
    value: event.value,
    source: source.name,
    channel: source.channel,
    campaign: event.campaign,
    country,
    device: deviceOf(agent),
    browser: browserOf(agent),
    entry: Number(event.entry),
  };
}

/** An agent's read of a page written for agents. */
export const readRow = (path: string, agent: string): Counted => ({
  who: '',
  kind: 'read',
  path: path.slice(0, 120),
  detail: readerOf(agent),
  value: 1,
  source: '',
  channel: '',
  campaign: '',
  country: '',
  device: '',
  browser: '',
  entry: 0,
});
