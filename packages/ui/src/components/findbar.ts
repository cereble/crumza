import { closest, composing, emit, label, reveal, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { roll } from '../lib/motion/effects.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { edgePlate } from '../lib/motion/plate.ts';

/** What `cz:find` carries after a search: how many matches, and which one is current (from 0, or -1). */
export interface FindDetail {
  readonly query: string;
  readonly count: number;
  readonly index: number;
}

/** A CSS custom highlight: the set of ranges the page paints under one name. */
interface Lit {
  add(range: Range): unknown;
  delete(range: Range): boolean;
  readonly size: number;
}
type Highlights = Map<string, unknown> & { set(name: string, value: unknown): unknown };
const highlights = (): Highlights | null =>
  typeof CSS !== 'undefined' && 'highlights' in CSS ? (CSS as unknown as { highlights: Highlights }).highlights : null;
const Highlight = (globalThis as { Highlight?: new (...ranges: Range[]) => Lit }).Highlight;

// The names the stylesheet paints matches under: every match, and the current one where the plate cannot be seen.
// Every find bar on the page shares the highlights they name, and adds and takes away only its own ranges, so two
// bars never clear each other's matches.
const NAME = 'cz-find';
const CURRENT = 'cz-find-current';

/** Lights `ranges` under `name` for one bar in place of what it lit before, leaving every other bar's ranges lit. */
function light(name: string, before: readonly Range[], ranges: readonly Range[]): void {
  const store = highlights();
  if (!store || !Highlight) return;
  let lit = store.get(name) as Lit | undefined;
  if (!lit && ranges.length === 0) return;
  if (!lit) {
    lit = new Highlight();
    store.set(name, lit);
  }
  for (const range of before) lit.delete(range);
  for (const range of ranges) lit.add(range);
  if (lit.size === 0) store.delete(name);
}

/**
 * Whether something opaque lies between the plate, at the bottom of `host`, and the match in `holder`: any element
 * from the one that holds the match up to the host, the host left out, that paints a colour or an image of its own,
 * such as a table cell.
 */
function covered(holder: Element | null, host: HTMLElement): boolean {
  for (let at = holder; at && at !== host; at = at.parentElement) {
    const style = getComputedStyle(at);
    // Transparent in any notation: the keyword, or a colour whose alpha is 0.
    const clear = style.backgroundColor === 'transparent' || /(?:,|\/)\s*0\)$/.test(style.backgroundColor);
    if (!clear || style.backgroundImage !== 'none') return true;
  }
  return false;
}

/**
 * A find bar (`.cz-findbar`, hidden at first, searching the element named by `data-target`). Cmd or Ctrl F inside
 * that element, or a `cz:find-open` event on the bar, slides it down; Escape slides it back and returns focus.
 * Typing finds as you go: matches light up in place and a plate glides to the current one, which Enter and
 * Shift Enter step through (the `[data-find="next"]` and `"prev"` buttons too). `[data-find-option]` toggles (case,
 * word, regex) refine it; `[data-find="replace"]` and `"all"` replace with the `[data-replace]` field's words.
 * The count is a status region, its words from `data-label-count` ("{n} of {total}") and `data-label-empty` on the
 * bar. Fires `cz:find` with a `FindDetail`.
 */
export function findbar(root: HTMLElement): Disposer {
  const target = (): HTMLElement | null => document.getElementById(root.dataset.target ?? '');
  const field = root.querySelector<HTMLInputElement>('.cz-findbar-input[data-find]');
  const replaceField = root.querySelector<HTMLInputElement>('.cz-findbar-input[data-replace]');
  const counter = root.querySelector<HTMLElement>('[data-find-count]');
  if (!field) return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  let ranges: Range[] = [];
  let index = -1;
  let returnTo: HTMLElement | null = null;
  // The ranges this bar has lit, so it takes away only its own: its matches, and its current one when covered.
  let mine: Range[] = [];
  const show = (next: Range[]): void => {
    light(NAME, mine, next);
    mine = next;
  };
  let lead: Range[] = [];
  const showCurrent = (next: Range[]): void => {
    light(CURRENT, lead, next);
    lead = next;
  };

  const plate = t.made(document.createElement('span'));
  plate.className = 'cz-find-plate';
  plate.setAttribute('aria-hidden', 'true');
  // The plate sits behind the matches' words, inside the searched element, which becomes a layer of its own for it.
  // That is done once, as the bar is wired, and undone with it, so no search ever moves the page.
  let prepared: HTMLElement | null = null;
  const prepare = (host: HTMLElement): void => {
    if (prepared === host) return;
    prepared = host;
    if (getComputedStyle(host).position === 'static') t.style(host, 'position', 'relative');
    t.style(host, 'isolation', 'isolate');
    t.place(plate, host);
  };
  const glide = edgePlate(plate);

  const option = (name: string): boolean =>
    root.querySelector(`[data-find-option="${name}"]`)?.getAttribute('aria-pressed') === 'true';
  // Whole words in every script: a match may not touch a letter, a digit or an underscore on either side, which
  // `\b` knows only in Latin letters.
  const pattern = (): RegExp | null => {
    const query = field.value;
    if (!query) return null;
    try {
      const source = option('regex') ? query : query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const word = option('word');
      const flags = `g${option('case') ? '' : 'i'}${word ? 'u' : ''}`;
      return new RegExp(word ? `(?<![\\p{L}\\p{N}_])(?:${source})(?![\\p{L}\\p{N}_])` : source, flags);
    } catch {
      return null;
    }
  };
  const textNodes = (host: HTMLElement): Text[] => {
    const out: Text[] = [];
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) =>
        node.parentElement?.closest('.cz-findbar, script, style, [aria-hidden="true"]')
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) out.push(node as Text);
    return out;
  };

  // The count is a status region, read out when it changes. While it rolls it is busy, so its words are read once,
  // as they land, and not again for each step of the roll.
  const counterNodes = counter ? [...counter.childNodes] : [];
  if (counter) {
    if (!counter.hasAttribute('role')) t.attr(counter, 'role', 'status');
    t.attr(counter, 'data-value', counter.getAttribute('data-value'));
    t.toggle(counter, 'cz-roll', counter.classList.contains('cz-roll'));
  }
  let shown = '';
  let rolling = 0;
  const count = (text: string): void => {
    if (!counter || text === shown) return;
    shown = text;
    if (calm(root)) {
      counter.textContent = text;
      return;
    }
    rolling += 1;
    t.attr(counter, 'aria-busy', 'true');
    void roll(counter, text).finally(() => {
      rolling -= 1;
      if (rolling === 0) t.attr(counter, 'aria-busy', null);
    });
  };
  const counted = (): string => label(root, 'count', { n: index + 1, total: ranges.length });
  const none = (): string => label(root, 'empty');
  const place = (instant: boolean): void => {
    const host = target();
    const range = ranges[index];
    if (!host || !range) {
      delete plate.dataset.shown;
      showCurrent([]);
      return;
    }
    prepare(host);
    if (plate.parentElement !== host) host.append(plate);
    const holder = range.startContainer.parentElement;
    // Every match but the current one keeps the light tint.
    show(ranges.filter((other) => other !== range));
    if (covered(holder, host)) {
      // A cell or any part with its own background would hide the plate: the current match is lit in place instead.
      delete plate.dataset.shown;
      showCurrent([range]);
      if (holder) reveal(holder);
      return;
    }
    showCurrent([]);
    const rect = range.getClientRects()[0] ?? range.getBoundingClientRect();
    const outer = host.getBoundingClientRect();
    const at = {
      l: rect.left - outer.left + host.scrollLeft - 1,
      t: rect.top - outer.top + host.scrollTop,
      r: rect.right - outer.left + host.scrollLeft + 1,
      b: rect.bottom - outer.top + host.scrollTop,
    };
    const first = !('shown' in plate.dataset);
    glide.move(at, { instant: instant || first || calm(root) });
    // The current match shows the plate under it.
    plate.dataset.shown = '';
    if (holder) reveal(holder);
  };
  const search = (keep = true): void => {
    const host = target();
    const regex = pattern();
    const before = ranges[index];
    ranges = [];
    if (host && regex) {
      for (const node of textNodes(host)) {
        for (const match of node.data.matchAll(regex)) {
          if (!match[0]) continue;
          const range = document.createRange();
          range.setStart(node, match.index ?? 0);
          range.setEnd(node, (match.index ?? 0) + match[0].length);
          ranges.push(range);
        }
      }
    }
    // Stay on the match that was current when it is still there, else the first one after it.
    if (keep && before) {
      const next = ranges.findIndex((range) => range.compareBoundaryPoints(Range.START_TO_START, before) >= 0);
      index = next >= 0 ? next : ranges.length > 0 ? 0 : -1;
    } else index = ranges.length > 0 ? 0 : -1;
    show(ranges);
    // A query that finds nothing, or a pattern that cannot be read, marks the field invalid.
    t.attr(field, 'aria-invalid', field.value && ranges.length === 0 ? 'true' : null);
    count(!field.value ? '' : ranges.length === 0 ? none() : counted());
    place(true);
    const detail: FindDetail = { query: field.value, count: ranges.length, index };
    emit(root, 'cz:find', detail);
  };
  const step = (by: number): void => {
    if (ranges.length === 0) return;
    index = (index + by + ranges.length) % ranges.length;
    count(counted());
    place(false);
  };
  const clear = (): void => {
    ranges = [];
    index = -1;
    show([]);
    showCurrent([]);
    delete plate.dataset.shown;
  };
  const open = (): void => {
    if (root.hidden) returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    root.hidden = false;
    // Whatever is selected in the document is the first thing to find.
    const selection = window.getSelection()?.toString().trim();
    if (selection && selection.length < 80 && !selection.includes('\n')) field.value = selection;
    field.focus();
    field.select();
    search(false);
  };
  const close = (): void => {
    root.hidden = true;
    clear();
    (returnTo ?? target())?.focus({ preventScroll: true });
    returnTo = null;
  };

  let timer = 0;
  field.addEventListener(
    'input',
    () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => search(false), 60);
    },
    { signal },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (event.key === 'Enter' && event.target === field) {
        event.preventDefault();
        step(event.shiftKey ? -1 : 1);
      }
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, 'button');
      if (!button) return;
      if (button.dataset.findOption) {
        button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
        search(false);
        return;
      }
      const action = button.dataset.find;
      if (action === 'next') step(1);
      else if (action === 'prev') step(-1);
      else if (action === 'close') close();
      else if (action === 'toggle-replace') {
        const row = root.querySelector<HTMLElement>('.cz-findbar-row[data-row="replace"]');
        if (row) row.hidden = !row.hidden;
        button.setAttribute('aria-pressed', String(!row?.hidden));
      } else if ((action === 'replace' || action === 'all') && ranges.length > 0) {
        const words = replaceField?.value ?? '';
        const chosen = action === 'all' ? [...ranges].reverse() : [ranges[index]].filter((r): r is Range => !!r);
        // The page may have changed since the last search, which runs a moment after a change: a range that no
        // longer holds a whole match is left alone. Only the elements whose text was replaced are joined up again,
        // so text nodes elsewhere, which a framework or an editor may hold, stay as they are.
        const host = target();
        const regex = pattern();
        const touched = new Set<Node>();
        for (const range of chosen) {
          const text = range.toString();
          if (!host?.contains(range.commonAncestorContainer) || !regex) continue;
          const whole = [...text.matchAll(regex)].some((match) => match.index === 0 && match[0] === text);
          if (!whole) continue;
          range.deleteContents();
          const replaced = document.createTextNode(words);
          range.insertNode(replaced);
          if (replaced.parentNode) touched.add(replaced.parentNode);
        }
        for (const parent of touched) parent.normalize();
        search(action === 'replace');
      }
    },
    { signal },
  );
  root.addEventListener('cz:find-open', open, { signal });
  document.addEventListener(
    'keydown',
    (event) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'f' || event.altKey) return;
      const host = target();
      const inside = event.target instanceof Node && (host?.contains(event.target) || root.contains(event.target));
      if (!inside) return;
      event.preventDefault();
      open();
    },
    { signal },
  );
  const watcher = new MutationObserver((records) => {
    const own = (record: MutationRecord): boolean =>
      record.target === plate ||
      ([...record.addedNodes, ...record.removedNodes].every((node) => node === plate) && record.type === 'childList');
    if (root.hidden || records.every(own)) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => search(true), 120);
  });
  const host = target();
  if (host) {
    prepare(host);
    watcher.observe(host, { subtree: true, characterData: true, childList: true });
  }
  return () => {
    counter?.replaceChildren(...counterNodes);
    controller.abort();
    watcher.disconnect();
    window.clearTimeout(timer);
    glide.stop();
    clear();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-findbar', attach: findbar };
