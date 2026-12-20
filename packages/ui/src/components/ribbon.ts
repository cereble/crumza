import { closest, combine, composing, emit, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { transitionPanel } from '../lib/motion/transitions.ts';
import { claimEscape } from '../lib/overlays.ts';

/**
 * A ribbon (`.cz-ribbon` with `.cz-ribbon-tabs` of `[role=tab]` buttons and `.cz-ribbon-panel` panels named by
 * `aria-controls`). Choosing a tab slides its panel in from that side and glides the plate to the tab; the arrows
 * move between tabs. Double-clicking a tab, or a button with `data-ribbon-fold`, folds the ribbon to its tabs; folded,
 * a tab opens its panel over the page until a command runs, Escape closes it (focus goes back to its tab), focus
 * moves out of the ribbon, or you click elsewhere. The fold button shows its state in `aria-pressed`, and folded, the
 * chosen tab tells whether its panel is open in `aria-expanded`. The arrows pass over hidden and disabled tabs, and
 * one tab is the Tab stop however the page adds, hides or takes away tabs. Fires `cz:change` with the tab. The
 * disposer puts back every attribute the ribbon wrote.
 */
export function ribbon(root: HTMLElement): Disposer {
  const strip = root.querySelector<HTMLElement>('.cz-ribbon-tabs');
  if (!strip) return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const tabs = (): HTMLElement[] => [...strip.querySelectorAll<HTMLElement>('[role="tab"]')];
  const current = (): HTMLElement | null => strip.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
  // The tabs the arrows move among: shown and enabled. A contextual tab the page hides is out of the ring.
  const ring = (): HTMLElement[] =>
    tabs().filter(
      (tab) => !tab.hidden && !tab.matches(':disabled, [aria-disabled="true"]') && tab.getClientRects().length > 0,
    );
  /** One tab is the Tab stop: the chosen one when the arrows can reach it, else the first they can. */
  const rove = (): void => {
    const all = tabs();
    const reach = ring();
    const chosen = current();
    const stop = (chosen && reach.includes(chosen) ? chosen : reach[0]) ?? chosen ?? all[0];
    for (const tab of all) {
      const want = tab === stop ? '0' : '-1';
      if (tab.getAttribute('tabindex') !== want) t.attr(tab, 'tabindex', want);
    }
  };
  const plate = glide(strip, { items: '[role="tab"]', selected: current, hover: true });
  const panelOf = (tab: Element): HTMLElement | null => {
    const id = tab.getAttribute('aria-controls');
    return id ? document.getElementById(id) : null;
  };
  const folded = (): boolean => root.hasAttribute('data-folded');
  const peeking = (): boolean => root.hasAttribute('data-peek');
  /** Writes the states the ribbon owns: the fold buttons' pressed state, and folded, whether the open panel shows. */
  const states = (): void => {
    for (const button of root.querySelectorAll('[data-ribbon-fold]')) t.attr(button, 'aria-pressed', String(folded()));
    const chosen = current();
    for (const tab of tabs()) {
      t.attr(tab, 'aria-expanded', folded() && tab === chosen ? String(peeking()) : null);
    }
  };
  // Folded, the open panel is a light overlay on the page's stack: Escape closes it, unless something opened over it
  // since, and hands focus back to its tab.
  let unclaim: (() => void) | null = null;
  const peek = (open: boolean): void => {
    t.attr(root, 'data-peek', open ? '' : null);
    if (open && !unclaim && !signal.aborted) {
      unclaim = claimEscape(root, () => {
        unclaim = null;
        peek(false);
        current()?.focus();
      });
    } else if (!open && unclaim) {
      const release = unclaim;
      unclaim = null;
      release();
    }
    states();
  };
  for (const tab of tabs()) {
    const on = tab.getAttribute('aria-selected') === 'true';
    const panel = panelOf(tab);
    if (panel) t.attr(panel, 'hidden', on ? null : '');
  }
  rove();
  states();
  // Tabs the page adds, takes away, hides, shows, turns off or chooses keep one Tab stop between them.
  const changed = new MutationObserver(rove);
  changed.observe(strip, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['hidden', 'disabled', 'aria-disabled', 'aria-selected', 'role'],
  });

  const choose = (tab: HTMLElement, focus = false): void => {
    const before = current();
    if (before === tab) {
      if (folded()) peek(!peeking());
      return;
    }
    const list = tabs();
    const from = before ? list.indexOf(before) : -1;
    const to = list.indexOf(tab);
    for (const other of list) {
      const on = other === tab;
      t.attr(other, 'aria-selected', String(on));
      const panel = panelOf(other);
      if (panel) t.attr(panel, 'hidden', on ? null : '');
    }
    rove();
    const panel = panelOf(tab);
    if (panel) void transitionPanel(panel, to - from);
    if (folded()) peek(true);
    else states();
    plate.select();
    if (focus) tab.focus();
    emit(tab, 'cz:change', { item: tab, value: tab.dataset.value ?? tab.textContent?.trim() ?? '' });
  };
  const fold = (fold = !folded()): void => {
    t.attr(root, 'data-folded', fold ? '' : null);
    peek(false);
  };

  strip.addEventListener(
    'click',
    (event) => {
      const tab = closest(event.target, '[role="tab"]');
      if (tab && strip.contains(tab)) choose(tab);
    },
    { signal },
  );
  strip.addEventListener(
    'dblclick',
    (event) => {
      if (closest(event.target, '[role="tab"]')) fold();
    },
    { signal },
  );
  strip.addEventListener(
    'keydown',
    (event) => {
      const tab = closest(event.target, '[role="tab"]');
      if (!tab || composing(event)) return;
      const list = ring();
      if (list.length === 0) return;
      const index = list.indexOf(tab);
      const forward = rtl(root) ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl(root) ? 'ArrowRight' : 'ArrowLeft';
      const next =
        event.key === forward
          ? list[(index + 1) % list.length]
          : event.key === back
            ? list.at(index < 0 ? -1 : index - 1)
            : event.key === 'Home'
              ? list[0]
              : event.key === 'End'
                ? list.at(-1)
                : undefined;
      if (!next) return;
      event.preventDefault();
      choose(next, true);
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      if (closest(event.target, '[data-ribbon-fold]')) {
        fold();
        return;
      }
      // Folded, a command closes the panel that opened over the page.
      if (peeking() && closest(event.target, '.cz-ribbon-panel button')) peek(false);
    },
    { signal },
  );
  // Focus that moves on out of the ribbon closes it too; focus that leaves the window, or goes into a menu a command in
  // the panel opened, does not.
  const ours = (node: Node): boolean => {
    if (root.contains(node)) return true;
    const popover = node instanceof Element ? node.closest<HTMLElement>('[popover]') : null;
    return Boolean(popover?.id && root.querySelector(`[popovertarget="${CSS.escape(popover.id)}"]`));
  };
  root.addEventListener(
    'focusout',
    (event) => {
      if (!peeking()) return;
      const to = event.relatedTarget;
      if (to instanceof Node) {
        if (!ours(to)) peek(false);
        return;
      }
      // Focus going nowhere yet (to another window, or blurred by a script that focuses something next): look again
      // once it has landed, and close only when it landed on the page outside the ribbon.
      window.setTimeout(() => {
        const now = document.activeElement;
        if (signal.aborted || !peeking() || !document.hasFocus() || !now || now === document.body) return;
        if (!ours(now)) peek(false);
      });
    },
    { signal },
  );
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (peeking() && !(event.target instanceof Node && root.contains(event.target))) peek(false);
    },
    { signal },
  );
  return combine([() => unclaim?.(), () => changed.disconnect(), () => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-ribbon', attach: ribbon };
