import { closest, combine, emit, noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, calm, type Disposer } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { tooltips } from '../lib/motion/tooltips.ts';

/** The side nav's two lasting states: open, or folded to a rail of icons. */
export type Sidenav = 'open' | 'rail';

export interface ShellOptions {
  /** Where the choice is remembered in localStorage. Default: the app's `data-cz-sidenav-key`, else `cz-sidenav`. */
  readonly key?: string;
  /** How long the pointer rests on the rail before it peeks, in milliseconds. Default 100. */
  readonly delay?: number;
}

/** Tablet widths, where the side nav starts as a rail until someone chooses otherwise. */
const TABLET = '(min-width: 720px) and (max-width: 1023.98px)';

const CURRENT = '.cz-nav-item[aria-current]:not([aria-current="false"])';

// Tooltips name the items only while the rail shows icons alone.
const RAIL_ITEMS = '.cz-app[data-cz-sidenav="rail"]:not([data-cz-peek]) > .cz-sidenav :is(.cz-nav-item, .cz-switcher)';

const parse = (value: string | null | undefined): Sidenav | null =>
  value === 'open' || value === 'rail' ? value : null;

const recall = (key: string): Sidenav | null => {
  try {
    return parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};

const remember = (key: string, value: Sidenav): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private windows and blocked storage: the choice simply is not remembered.
  }
};

const hasIcon = (item: Element): boolean => item.querySelector(':scope > svg, :scope > .cz-avatar') !== null;

const nameOf = (item: HTMLElement): string =>
  item.dataset.tip || item.querySelector('.cz-nav-label')?.textContent?.trim() || item.getAttribute('aria-label') || '';

const runs = new WeakMap<HTMLElement, number>();

/**
 * Keeps a press on an item marked aria-disabled from going anywhere: a link with aria-disabled stays focusable, so it
 * can be found, but it is no way to its page. Caught on the way down, before a router's own click handler sees it.
 */
function holdDisabled(root: HTMLElement, items: string, signal: AbortSignal): void {
  root.addEventListener(
    'click',
    (event) => {
      if (!closest(event.target, `:is(${items})[aria-disabled="true"]`)) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, signal },
  );
}

/** Runs `change` with the app's transitions off, so it lands at once, then lets motion back in. */
function instantly(app: HTMLElement, change: () => void): void {
  const run = (runs.get(app) ?? 0) + 1;
  runs.set(app, run);
  app.dataset.czInstant = '';
  change();
  void app.offsetWidth;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (runs.get(app) === run) delete app.dataset.czInstant;
    }),
  );
}

/**
 * An app shell: `.cz-app` with a `.cz-sidenav`. The collapse button (`.cz-sidenav-toggle`, first in the top bar or in
 * the side nav; its words for each state in `data-label-open` and `data-label-rail`) folds the side nav to a rail and
 * back, and the choice is remembered.
 * Tablets start in the rail until someone chooses. Resting on the rail, or Tabbing into it, peeks it open over the main
 * area; leaving folds it again. In the rail each item names itself in a tooltip on its end side. One plate rests on the
 * current item and follows the pointer. The state shows on the app as `data-cz-sidenav`, and changes fire
 * `cz:sidenav`.
 */
export function shell(app: HTMLElement, options: ShellOptions = {}): Disposer {
  const sidenav = app.querySelector<HTMLElement>(':scope > .cz-sidenav');
  if (!sidenav) return noop;
  const key = options.key ?? app.dataset.czSidenavKey ?? 'cz-sidenav';
  const delay = options.delay ?? 100;
  // The page's own default for wide screens. The attribute then shows the live state, and goes back on dispose.
  const authored = app.getAttribute('data-cz-sidenav');
  const fallback = parse(authored) ?? 'open';
  const tablet = matchMedia(TABLET);
  const body = sidenav.querySelector<HTMLElement>('.cz-sidenav-body');
  const toggles = [...app.querySelectorAll<HTMLElement>(':scope > :is(.cz-sidenav, .cz-topbar) .cz-sidenav-toggle')];

  let state: Sidenav = fallback;
  let hovered = false;
  let keyed = false;
  // Folded with the pointer or the keyboard focus on it, the rail stays folded until they leave.
  let quietPointer = false;
  let quietFocus = false;
  let wait = 0;

  const folded = (): boolean => state === 'rail';
  const peeking = (): boolean => app.hasAttribute('data-cz-peek');
  // A menu opened from the side nav keeps it peeking while the menu is open.
  const menuOpen = (): boolean =>
    [...sidenav.querySelectorAll('[popovertarget]')].some(
      (button) =>
        document.getElementById(button.getAttribute('popovertarget') ?? '')?.matches(':popover-open') ?? false,
    );
  // The plate rests on the deepest current item that shows: in the rail, a sub-item's own group.
  const current = (): Element | undefined =>
    [...(body?.querySelectorAll(CURRENT) ?? [])].filter((item) => !folded() || hasIcon(item)).at(-1);
  const plate: Glide | null = body ? glide(body, { items: '.cz-nav-item', selected: current, hover: true }) : null;
  const observer = new MutationObserver(() => plate?.select());
  if (body) observer.observe(body, { subtree: true, attributeFilter: ['aria-current'] });

  const controller = new AbortController();
  const { signal } = controller;
  // What the shell writes into the page's own markup goes back on dispose.
  const t = track(signal);
  // The words a toggle shows sit in a text node of the shell's own, which takes the label's own text out of the page
  // until dispose puts it back.
  const shown = new Map<Element, Text>();
  const name = (): void => {
    for (const toggle of toggles) {
      const words = folded() ? toggle.dataset.labelRail : toggle.dataset.labelOpen;
      if (!words) continue;
      const text = toggle.querySelector('.cz-nav-label');
      if (!text) {
        t.attr(toggle, 'aria-label', words);
        continue;
      }
      let node = shown.get(text);
      if (!node) {
        for (const child of [...text.childNodes]) t.place(child, null);
        node = t.made(document.createTextNode(''));
        text.append(node);
        shown.set(text, node);
      }
      node.data = words;
    }
  };
  const peek = (keys: boolean): void => {
    const want = folded() && ((hovered && !quietPointer) || (keyed && !quietFocus) || menuOpen());
    if (want === peeking()) return;
    const change = (): void => {
      app.toggleAttribute('data-cz-peek', want);
    };
    if (keys) instantly(app, change);
    else change();
    tips.hide();
  };
  const set = (next: Sidenav, smooth: boolean): void => {
    const change = (): void => {
      state = next;
      app.dataset.czSidenav = next;
      if (next === 'open') app.removeAttribute('data-cz-peek');
      name();
    };
    const keys = !smooth || byKeyboard() || calm(app);
    if (keys) instantly(app, change);
    else change();
    tips.hide();
    plate?.select({ instant: keys });
  };

  holdDisabled(app, '.cz-nav-item, .cz-tabbar-item', signal);
  sidenav.addEventListener(
    'pointerenter',
    (event) => {
      if (event.pointerType === 'touch') return;
      window.clearTimeout(wait);
      wait = window.setTimeout(() => {
        hovered = true;
        peek(false);
      }, delay);
    },
    { signal },
  );
  sidenav.addEventListener(
    'pointerleave',
    (event) => {
      window.clearTimeout(wait);
      if (event.pointerType === 'touch') return;
      hovered = false;
      quietPointer = false;
      peek(false);
    },
    { signal },
  );
  // Focus that shows (keys, a screen reader) peeks the rail; focus from a click leaves it to the pointer.
  sidenav.addEventListener(
    'focusin',
    (event) => {
      keyed = event.target instanceof Element && event.target.matches(':focus-visible');
      if (keyed) peek(true);
    },
    { signal },
  );
  sidenav.addEventListener(
    'focusout',
    (event) => {
      if (event.relatedTarget instanceof Node && sidenav.contains(event.relatedTarget)) return;
      keyed = false;
      quietFocus = false;
      peek(true);
    },
    { signal },
  );
  sidenav.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || !peeking() || menuOpen()) return;
      quietFocus = keyed;
      quietPointer = hovered;
      peek(true);
    },
    { signal },
  );
  // A menu closing may end the peek; toggle events do not bubble, so they are caught on the way down.
  document.addEventListener('toggle', () => peek(false), { capture: true, signal });
  for (const toggle of toggles) {
    toggle.addEventListener(
      'click',
      () => {
        const next: Sidenav = folded() ? 'open' : 'rail';
        if (next === 'rail') {
          quietPointer = sidenav.matches(':hover');
          quietFocus = keyed;
        }
        remember(key, next);
        set(next, true);
        emit(app, 'cz:sidenav', { state: next });
      },
      { signal },
    );
  }
  tablet.addEventListener(
    'change',
    () => {
      if (recall(key) === null) set(tablet.matches ? 'rail' : fallback, false);
    },
    { signal },
  );

  // Created after the listeners above, so a peek starts before a tooltip would show.
  const tips = tooltips(sidenav, { selector: RAIL_ITEMS, side: 'end', describe: false, text: nameOf });
  set(recall(key) ?? (tablet.matches ? 'rail' : fallback), false);

  return combine([
    plate?.destroy ?? noop,
    tips.destroy,
    () => {
      controller.abort();
      observer.disconnect();
      window.clearTimeout(wait);
      app.removeAttribute('data-cz-peek');
      if (authored === null) app.removeAttribute('data-cz-sidenav');
      else app.setAttribute('data-cz-sidenav', authored);
    },
  ]);
}

const TABBAR_CURRENT = '.cz-tabbar-item[aria-current]:not([aria-current="false"])';

/**
 * A tab bar (`.cz-tabbar` of `.cz-tabbar-item` places): one plate rests on the current place (`aria-current`, any
 * value but "false") and glides to the next one the moment it becomes current, by a router or a page transition. It
 * lands without motion on first paint, and at once from the keys or under reduced motion; a finger never drags it.
 */
export function tabbar(bar: HTMLElement): Disposer {
  const plate = glide(bar, {
    items: '.cz-tabbar-item',
    selected: () => bar.querySelector(TABBAR_CURRENT),
    hover: true,
  });
  const observer = new MutationObserver(() => plate.select());
  observer.observe(bar, { subtree: true, attributeFilter: ['aria-current'] });
  const controller = new AbortController();
  holdDisabled(bar, '.cz-tabbar-item', controller.signal);
  return combine([() => controller.abort(), () => observer.disconnect(), plate.destroy]);
}

/** Wires this component for `enhance()`: the shell, and its tab bar. */
export const behavior: readonly Behavior[] = [
  { selector: '.cz-app', attach: (element) => shell(element) },
  { selector: '.cz-tabbar', attach: tabbar },
];
