/*
 * What /stats shows: the questions asked of the counted visits, and their answers as the page draws them. The days are
 * the owner's, and every range ends now, so today is in it as far as it has come.
 */
import type { Counted } from './visit.ts';

const ZONE = 'America/Los_Angeles';
const DAY = 86_400;

/** The ranges the page offers, in days. One is today, hour by hour. */
export const RANGES = [1, 7, 30, 90] as const;
export type Range = (typeof RANGES)[number];

/** How many rows a list shows. */
const MANY = 8;

const local = new Intl.DateTimeFormat('en-CA', {
  timeZone: ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  hourCycle: 'h23',
});

/** A moment where the owner is: its day, as 2026-12-22, and its hour, 0 to 23. */
export function localTime(when: Date): { readonly day: string; readonly hour: number } {
  const parts = Object.fromEntries(local.formatToParts(when).map(({ type, value }) => [type, value]));
  return { day: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

/** The day so many days after another, or before it, by the calendar: a day of 23 or 25 hours is one day too. */
export const shiftDay = (day: string, days: number): string =>
  new Date(Date.parse(day) + days * DAY * 1000).toISOString().slice(0, 10);

export interface Question {
  readonly sql: string;
  readonly values: readonly (string | number)[];
}

/** Writes what happened, and when, as a new row. */
export function insertion(row: Counted, when: Date): Question {
  const all = { at: Math.floor(when.getTime() / 1000), ...localTime(when), ...row };
  const names = Object.keys(all);
  return {
    sql: `INSERT INTO events (${names.join(', ')}) VALUES (${names.map((_, i) => `?${i + 1}`).join(', ')})`,
    values: Object.values(all),
  };
}

/** How long the counts are kept, in months: two years, and the month to compare with. */
const KEPT = 25;

/** Deletes what has been kept for long enough. */
export function expiry(now: Date): Question {
  const last = new Date(now);
  last.setUTCMonth(last.getUTCMonth() - KEPT);
  return { sql: 'DELETE FROM events WHERE day < ?1', values: [last.toISOString().slice(0, 10)] };
}

export interface Totals {
  readonly visitors: number;
  /** Pages seen. */
  readonly views: number;
  /** How long pages were in front, all together. */
  readonly seconds: number;
  /** Commands copied that install Crumza or a part of it. */
  readonly commands: number;
}

const PEOPLE = 'COUNT(DISTINCT who)';
const INSTALLS = `kind = 'copy' AND (detail LIKE 'npx crumza%' OR detail LIKE 'npm i crumza%')`;
const TOTALS = `${PEOPLE} AS visitors,
  COUNT(*) FILTER (WHERE kind = 'view') AS views,
  COALESCE(SUM(value) FILTER (WHERE kind = 'stay'), 0) AS seconds,
  COUNT(*) FILTER (WHERE ${INSTALLS}) AS commands`;

/** A line of a ranked list: a name, what it counts, and what else there is to say of it. */
export interface Line {
  readonly name: string;
  readonly total: number;
  /** What kind of site a source is. */
  readonly channel?: string;
  /** How long each view of a page lasted, in seconds. */
  readonly each?: number;
  /** Whether a search found anything, 1 or 0, and which search it was. */
  readonly found?: number;
  readonly kind?: string;
}

/** The ranked lists, by name. */
function lists(first: string): Readonly<Record<string, Question>> {
  const list = (name: string, where: string, total = PEOPLE, more = ''): Question => ({
    sql: `SELECT ${name} AS name, ${total} AS total${more} FROM events WHERE day >= ?1 AND ${where} AND ${name} != ''
      GROUP BY ${name} ORDER BY total DESC, name LIMIT ${MANY}`,
    values: [first],
  });
  const words = `kind IN ('search', 'icon-search')`;
  return {
    sources: list('source', `kind = 'view'`, PEOPLE, ', channel'),
    channels: list('channel', `kind = 'view'`),
    countries: list('country', `kind = 'view'`),
    campaigns: list('campaign', `kind = 'view'`),
    pages: list(
      'path',
      `kind IN ('view', 'stay')`,
      PEOPLE,
      `, SUM(value) FILTER (WHERE kind = 'stay') / MAX(1, COUNT(*) FILTER (WHERE kind = 'view')) AS each`,
    ),
    landed: list('path', `kind = 'view' AND entry = 1`),
    left: {
      sql: `SELECT path AS name, COUNT(*) AS total FROM
        (SELECT path, MAX(rowid) FROM events WHERE day >= ?1 AND kind = 'view' GROUP BY who)
        GROUP BY path ORDER BY total DESC, name LIMIT ${MANY}`,
      values: [first],
    },
    icons: list('detail', `kind = 'icon'`),
    copied: list('detail', `kind = 'copy'`, 'COUNT(*)'),
    copiedOn: list('path', `kind = 'copy'`, 'COUNT(*)'),
    out: list('detail', `kind = 'out'`),
    searches: list('LOWER(detail)', words, 'COUNT(*)', ', MAX(value) AS found, MAX(kind) AS kind'),
    missing: {
      sql: `SELECT LOWER(detail) AS name, COUNT(*) AS total, MAX(kind) AS kind FROM events
        WHERE day >= ?1 AND ${words} AND detail != ''
        GROUP BY LOWER(detail) HAVING MAX(value) = 0 ORDER BY total DESC, name LIMIT ${MANY}`,
      values: [first],
    },
    devices: list('device', `kind = 'view'`),
    browsers: list('browser', `kind = 'view'`),
    readers: list('detail', `kind = 'read'`, 'COUNT(*)'),
    read: list('path', `kind = 'read'`, 'COUNT(*)'),
  };
}

/** Where a range begins, and the same stretch of time before it, up to the same hour of its last day. */
function stretch(
  range: Range,
  now: Date,
): { readonly first: string; readonly earlier: string; readonly until: number } {
  const first = shiftDay(localTime(now).day, 1 - range);
  return { first, earlier: shiftDay(first, -range), until: Math.floor(now.getTime() / 1000) - range * DAY };
}

/** Every question of the page, by name. */
export function questions(range: Range, now: Date): Readonly<Record<string, Question>> {
  const { first, earlier, until } = stretch(range, now);
  const people = `FROM events WHERE kind != 'read' AND day >= ?1`;
  const lately = Math.floor(now.getTime() / 1000) - 5 * 60;
  return {
    since: { sql: 'SELECT MIN(day) AS day FROM events', values: [] },
    here: { sql: `SELECT ${PEOPLE} AS visitors ${people} AND at >= ?2`, values: [shiftDay(first, -1), lately] },
    now: { sql: `SELECT ${TOTALS} ${people}`, values: [first] },
    before: { sql: `SELECT ${TOTALS} ${people} AND at <= ?2`, values: [earlier, until] },
    slots: {
      sql: `SELECT ${range === 1 ? 'hour' : 'day'} AS slot, ${TOTALS} ${people} GROUP BY slot`,
      values: [first],
    },
    steps: {
      sql: `SELECT COUNT(*) AS came, SUM(docs) AS docs, SUM(copied) AS copied, SUM(installed) AS installed FROM (
        SELECT MAX(kind = 'view' AND path LIKE '/docs/%') AS docs, MAX(kind = 'copy') AS copied, MAX(${INSTALLS}) AS installed
        ${people} GROUP BY who)`,
      values: [first],
    },
    ...lists(first),
  };
}

/** An hour or a day of the chart. One that has not come yet, or came before anything was counted, has no numbers. */
export interface Slot extends Partial<Totals> {
  /** The hour, 0 to 23, or the day, as 2026-12-22. */
  readonly slot: number | string;
}

export interface Numbers {
  readonly range: Range;
  /** The first day that was counted; null before the first visit. */
  readonly since: string | null;
  /** Visitors in the last five minutes. */
  readonly here: number;
  readonly now: Totals;
  /** The same stretch of time before; null unless every day of it was counted. */
  readonly before: Totals | null;
  readonly slots: readonly Slot[];
  readonly steps: Readonly<Record<'came' | 'docs' | 'copied' | 'installed', number>>;
  readonly lists: Readonly<Record<string, readonly Line[]>>;
}

type Row = Readonly<Record<string, unknown>>;
const NONE: Totals = { visitors: 0, views: 0, seconds: 0, commands: 0 };

/** The answers put together, each question's rows under its name. */
export function numbers(range: Range, now: Date, answers: Readonly<Record<string, readonly Row[]>>): Numbers {
  const { first, earlier } = stretch(range, now);
  const one = (name: string): Row => answers[name]?.[0] ?? {};
  const since = (one('since').day as string | null) ?? null;
  const counted = new Map((answers.slots ?? []).map(({ slot, ...totals }) => [slot, totals]));
  const { hour } = localTime(now);
  const slots =
    range === 1
      ? Array.from({ length: 24 }, (_, slot) => (slot > hour ? { slot } : { slot, ...NONE, ...counted.get(slot) }))
      : Array.from({ length: range }, (_, i) => {
          const slot = shiftDay(first, i);
          return since === null || slot < since ? { slot } : { slot, ...NONE, ...counted.get(slot) };
        });
  const steps = one('steps') as Partial<Numbers['steps']>;
  return {
    range,
    since,
    here: Number(one('here').visitors ?? 0),
    now: { ...NONE, ...one('now') },
    before: since !== null && since < earlier ? { ...NONE, ...one('before') } : null,
    slots,
    steps: {
      came: steps.came ?? 0,
      docs: steps.docs ?? 0,
      copied: steps.copied ?? 0,
      installed: steps.installed ?? 0,
    },
    lists: Object.fromEntries(
      Object.keys(lists(first)).map((name) => [name, (answers[name] ?? []) as unknown as Line[]]),
    ),
  };
}
