/*
 * Draws the owner's page of numbers, and keeps it fresh while it is looked at. Every word that comes from a visitor (a
 * search, a page's address, a site's name) goes in as text, never as markup.
 */
import type { Elsewhere } from '../worker/index.ts';
import type { Line, Numbers, Totals } from '../worker/stats.ts';
import { countTo, glide, reorder, transitionPanel } from './crumza/lib/motion';
import type { SearchIndex } from './docs/layout';
import { curves } from './motion/curves';
import { lineChart, type Moment } from './motion/line-chart';

type Answer = Numbers & Elsewhere;

const whole = new Intl.NumberFormat('en');
const short = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
const percent = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 0 });
const regions = new Intl.DisplayNames('en', { type: 'region' });

const count = (value: number): string => (value < 100_000 ? whole : short).format(Math.round(value));
/** A time as a clock shows it: 2:05. */
const clock = (seconds: number): string =>
  `${Math.floor(Math.round(seconds) / 60)}:${String(Math.round(seconds) % 60).padStart(2, '0')}`;
/** A day at noon, so no time zone moves it to its neighbour. */
const date = (day: string, options: Intl.DateTimeFormatOptions): string =>
  new Date(`${day}T12:00:00`).toLocaleDateString('en', options);
const hour = (at: number): string => new Date(2026, 0, 1, at).toLocaleTimeString('en', { hour: 'numeric' });

function make<K extends keyof HTMLElementTagNameMap>(tag: K, words = ''): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.textContent = words;
  return element;
}

interface Measure {
  /** Its value over an hour, a day or the whole range. npm's downloads are not among the site's own totals. */
  readonly of?: (totals: Partial<Totals>) => number;
  readonly write: (value: number) => string;
  /** What it counts, one and many. */
  readonly unit: readonly [one: string, many: string];
}
const VISITORS: Measure = { of: ({ visitors = 0 }) => visitors, write: count, unit: ['visitor', 'visitors'] };
const MEASURES: Readonly<Record<string, Measure>> = {
  visitors: VISITORS,
  views: { of: ({ views = 0 }) => views, write: count, unit: ['page', 'pages'] },
  time: {
    of: ({ seconds = 0, visitors = 0 }) => seconds / Math.max(1, visitors),
    write: clock,
    unit: ['each', 'each'],
  },
  commands: { of: ({ commands = 0 }) => commands, write: count, unit: ['command', 'commands'] },
  downloads: { write: count, unit: ['download', 'downloads'] },
};

/** npm's downloads by day. It counts a day once that is over, so the noughts at the end are days it has not counted. */
function downloaded(answer: Answer): ReadonlyMap<string | number, number> {
  const last = answer.downloads.findLastIndex(({ downloads }) => downloads > 0);
  return new Map(answer.downloads.slice(0, last + 1).map(({ day, downloads }) => [day, downloads]));
}

/**
 * The top of the scale: a round number at or above a value that halves well (10, 20, 40, 60, 100, or whole minutes),
 * and never so low that a quiet day looks like a busy one.
 */
function topOf(value: number, { write }: Measure): number {
  const size = 10 ** Math.floor(Math.log10(Math.max(10, value)));
  const steps = write === clock ? [60, 120, 240, 600, 1200, 3600] : [1, 2, 4, 6, 10].map((step) => step * size);
  return steps.find((step) => step >= value) ?? value;
}

/** The chosen measure, hour by hour or day by day. */
function moments(answer: Answer, { of, write, unit }: Measure): Moment[] {
  const fromNpm = downloaded(answer);
  const last = answer.slots.length - 1;
  // Under the line at most eight have their names: every third hour, or days counted back from today.
  const step = Math.ceil(answer.slots.length / 8);
  return answer.slots.map(({ slot, ...totals }, i) => {
    const value = of ? (totals.visitors === undefined ? null : of(totals)) : (fromNpm.get(slot) ?? null);
    const byHour = typeof slot === 'number';
    const place = (byHour ? i : last - i) / step;
    const name = byHour ? hour(slot) : i === last ? 'Today' : date(slot, { day: 'numeric', month: 'short' });
    return {
      value,
      said: `${write(value ?? 0)} ${unit[value === 1 ? 0 : 1]}`,
      full: byHour ? name : date(slot, { weekday: 'long', day: 'numeric', month: 'long' }),
      ...(Number.isInteger(place) ? { name, spare: place % 2 === 1 } : {}),
    };
  });
}

// What is still counting up to its number, so that a number that is not known stops it.
const counting = new WeakMap<Element, () => void>();

function figures(page: HTMLElement, answer: Answer): void {
  const fromNpm = [...downloaded(answer).values()];
  for (const tile of page.querySelectorAll<HTMLElement>('[data-measure]')) {
    const measure = MEASURES[tile.dataset.measure ?? ''];
    const figure = tile.querySelector<HTMLElement>('.stats-figure');
    const change = tile.querySelector('.stats-change');
    const choice = tile.querySelector('input');
    if (!measure || !figure || !change || !choice) continue;
    const known = Boolean(measure.of) || fromNpm.length > 0;
    const value = measure.of?.(answer.now) ?? fromNpm.reduce((sum, day) => sum + day, 0);
    choice.disabled = !known;
    counting.get(figure)?.();
    if (known) counting.set(figure, countTo(figure, value, { format: measure.write }));
    else figure.textContent = '–';
    // With nothing to compare to it says nothing, rather than a rise from zero.
    const before = (answer.before && measure.of?.(answer.before)) || 0;
    const grown = before > 0 ? Math.round((value / before - 1) * 100) : 0;
    const way = grown > 0 ? '↑ ' : grown < 0 ? '↓ ' : '';
    change.textContent = before > 0 ? `${way}${Math.abs(grown)}%` : '';
    change.toggleAttribute('data-up', grown > 0);
  }
}

/** How many of the visitors went each step further, as numbers and as a stream that narrows. */
function flow(page: HTMLElement, { steps }: Answer): void {
  const names = ['came', 'docs', 'copied', 'installed'] as const;
  const shares = names.map((name) => steps[name] / Math.max(1, steps.came));
  for (const [i, name] of names.entries()) {
    const share = i > 0 ? [' ', make('small', percent.format(shares[i] ?? 0))] : [];
    page.querySelector(`[data-step="${name}"] dd`)?.replaceChildren(count(steps[name]), ...share);
  }
  // Each step holds its height across its own quarter, and the stream bends to the next one just before that begins.
  const edge = (side: 1 | -1) =>
    shares.flatMap((share, i) => [i * 25, i * 25 + (i < 3 ? 21 : 25)].map((x) => [x, 50 + side * share * 50] as const));
  const [top, bottom] = [edge(-1), edge(1).reverse()];
  const path = `M0 ${top[0]?.[1]}${curves(top).join('')}L100 ${bottom[0]?.[1]}${curves(bottom).join('')}Z`;
  page.querySelector('.stats-flow path')?.setAttribute('d', path);
}

/** What pages are called; the docs pages' names come from the list the site's search uses. */
const NAMES = new Map([
  ['/', 'Home'],
  ['/icons/', 'Icon explorer'],
  ['/showcase/', 'Showcase'],
  ['/compare/shadcn-ui/', 'Compare with shadcn/ui'],
  ['/about/', 'About'],
]);
async function learnNames(): Promise<void> {
  const response = await fetch('/search.json').catch(() => null);
  if (!response?.ok) return;
  const { groups } = (await response.json()) as SearchIndex;
  for (const { title, href } of groups.flatMap(({ pages }) => pages)) {
    NAMES.set(href, /^\/docs\/icons\/./.test(href) ? `${title} icon` : title);
  }
}

/** What a line of a list says: its name in plain words, a note beside it, and the page it is about. */
interface Said {
  readonly name: string;
  readonly note?: string | undefined;
  readonly href?: string;
}
const page = ({ name, each }: Line): Said => ({
  name: NAMES.get(name.replace(/index\.md$/, '')) ?? name,
  note: each ? `${clock(each)} each` : undefined,
  href: name,
});
const search = ({ name, kind, found }: Line): Said => ({
  name,
  note: [kind === 'icon-search' && 'icons', found === 0 && 'found nothing'].filter(Boolean).join(', '),
});
const SAY: Readonly<Record<string, (line: Line) => Said>> = {
  sources: ({ name, channel }) => ({ name, note: channel === name ? '' : channel }),
  // Cloudflare has codes of its own for an address without a country and for Tor.
  countries: ({ name }) => ({ name: /^(?!XX)[A-Z]{2}$/.test(name) ? (regions.of(name) ?? name) : 'Not known' }),
  pages: page,
  landed: page,
  left: page,
  copiedOn: page,
  read: page,
  icons: ({ name }) => ({ ...page({ name: `/docs/icons/${name}/`, total: 0 }) }),
  searches: search,
  missing: search,
};

/** Draws a list, keeping the row of a name that is still in it, so its bar grows and it moves to its new place. */
function ranked(body: HTMLTableSectionElement, lines: readonly Line[]): void {
  const say = SAY[body.dataset.list ?? ''] ?? (({ name }: Line): Said => ({ name }));
  const drawn = new Map([...body.rows].map((row) => [row.dataset.name, row]));
  const most = Math.max(1, ...lines.map(({ total }) => total));
  const rows = lines.map((line) => {
    const { name, note, href } = say(line);
    const row = drawn.get(line.name) ?? make('tr');
    const head = row.querySelector('th') ?? Object.assign(make('th'), { scope: 'row' });
    const total = row.querySelector('td') ?? make('td');
    row.dataset.name = line.name;
    head.title = name;
    head.style.setProperty('--share', String(line.total / most));
    head.replaceChildren(
      href ? Object.assign(make('a', name), { href }) : name,
      ...(note ? [' ', make('small', note)] : []),
    );
    total.textContent = count(line.total);
    if (!row.cells.length) row.append(head, total);
    return row;
  });
  if (rows.length > 0) {
    const stay = rows.filter((row) => row.isConnected);
    void reorder(stay, () => body.replaceChildren(...rows));
    return;
  }
  const none = make('tr');
  none.append(Object.assign(make('td', 'Nothing yet'), { colSpan: 2, className: 'stats-none' }));
  body.replaceChildren(none);
}

/** A panel shows one of its lists, and the head of its table says what that one counts. */
function panel(section: HTMLElement): void {
  const table = section.querySelector('table');
  const choices = [...section.querySelectorAll<HTMLInputElement>('input')];
  const [line, unit] = table?.tHead?.rows[0]?.cells ?? [];
  let shown = 0;
  section.addEventListener('change', () => {
    const next = choices.findIndex((choice) => choice.checked);
    for (const [i, body] of [...(table?.tBodies ?? [])].entries()) {
      body.hidden = i !== next;
      if (body.hidden) continue;
      if (line) line.textContent = body.dataset.line ?? '';
      if (unit) unit.textContent = body.dataset.unit ?? '';
      void transitionPanel(body, next - shown);
    }
    shown = next;
  });
}

function start(root: HTMLElement): void {
  const find = <T extends Element = HTMLElement>(selector: string): T => {
    const found = root.querySelector<T>(selector);
    if (!found) throw new Error(`The page has no ${selector}`);
    return found;
  };
  const key = find<HTMLFormElement>('[data-stats-key]');
  const password = find<HTMLInputElement>('#stats-password');
  const wrong = find('[data-stats-wrong]');
  const wait = find('[data-stats-wait]');
  const body = find('[data-stats-body]');
  const [here, stars, since] = [find('[data-stats-here]'), find('[data-stats-stars]'), find('[data-stats-since]')];
  const measures = find('.stats-measures');
  const chosen = (): HTMLInputElement | null => measures.querySelector('input:checked');
  const plate = glide(measures, { items: 'label', selected: () => chosen()?.closest('label') });
  const chart = lineChart(find('.stats-chart'));
  for (const section of root.querySelectorAll<HTMLElement>('[data-panel]')) panel(section);

  let answer: Answer | null = null;
  const show = (): void => {
    if (!answer) return;
    // A measure that this range does not have gives way to the first one.
    if (chosen()?.disabled) find<HTMLInputElement>('[name="stats-measure"]').checked = true;
    const measure = MEASURES[chosen()?.value ?? ''] ?? VISITORS;
    const line = moments(answer, measure);
    const label = chosen()?.closest('label')?.querySelector('.stats-label')?.textContent ?? '';
    chart.show(line, topOf(Math.max(...line.map(({ value }) => value ?? 0)), measure), measure.write, label);
    plate.select();
  };
  const draw = (next: Answer): void => {
    answer = next;
    figures(body, next);
    show();
    flow(body, next);
    for (const list of body.querySelectorAll('tbody')) ranked(list, next.lists[list.dataset.list ?? ''] ?? []);
    here.textContent =
      next.here === 0
        ? 'Nobody here right now'
        : `${next.here === 1 ? '1 person' : `${count(next.here)} people`} here now`;
    here.toggleAttribute('data-on', next.here > 0);
    stars.hidden = next.stars === null;
    stars.textContent = next.stars === 1 ? '1 star on GitHub' : `${count(next.stars ?? 0)} stars on GitHub`;
    // Said while the range reaches back to before there was anything to count.
    const first = next.slots[0]?.slot;
    since.textContent =
      next.since !== null && typeof first === 'string' && first < next.since
        ? `Counting since ${date(next.since, { day: 'numeric', month: 'long' })}`
        : '';
  };

  let asked = 0;
  let later = 0;
  let opening = true;
  const load = async (): Promise<void> => {
    window.clearTimeout(later);
    const mine = ++asked;
    const days = find<HTMLInputElement>('[name="stats-days"]:checked');
    const response = await fetch(`/stats/data?days=${days.value}`).catch(() => null);
    const next = response?.ok ? ((await response.json()) as Answer) : null;
    // A later choice of days answers for itself.
    if (mine !== asked) return;
    // On the very first day its hours say more than a week with one day in it.
    if (next && opening && next.since === next.slots.at(-1)?.slot) {
      opening = false;
      find<HTMLInputElement>('[name="stats-days"][value="1"]').checked = true;
      return load();
    }
    const closed = response?.status === 401;
    if (closed && key.hidden) {
      key.hidden = false;
      body.hidden = true;
      password.focus();
    }
    wait.textContent = next || closed ? '' : 'The numbers could not be read just now.';
    if (next) {
      opening = false;
      key.hidden = true;
      body.hidden = false;
      draw(next);
    }
    if (!closed) later = window.setTimeout(refresh, 30_000);
  };
  // Fresh every half minute while it is looked at, and at once when it is looked at again.
  const refresh = (): void => {
    if (document.visibilityState === 'visible' && key.hidden) void load();
  };
  document.addEventListener('visibilitychange', refresh);

  key.addEventListener('submit', async (event) => {
    event.preventDefault();
    wrong.textContent = '';
    const given = JSON.stringify({ password: password.value });
    const response = await fetch('/stats/open', { method: 'POST', body: given }).catch(() => null);
    if (response?.ok) {
      password.value = '';
      await load();
    } else wrong.textContent = response?.status === 401 ? 'That is not the password.' : 'That did not work. Try again.';
  });
  body.addEventListener('change', ({ target }) => {
    if (!(target instanceof HTMLInputElement)) return;
    if (target.name === 'stats-days') void load();
    if (target.name === 'stats-measure') show();
  });
  void learnNames().then(() => answer && draw(answer));
  void load();
}

const root = document.querySelector<HTMLElement>('[data-stats]');
if (root) start(root);
