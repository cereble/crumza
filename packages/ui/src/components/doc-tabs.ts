import { announce } from '../lib/announce.ts';
import { closest, emit, label, labelOf, reveal, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import { calm, capture, type Disposer, dragHold, swallowClick } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, Spring, springEasing } from '../lib/motion/spring.ts';
import { transitionPanel } from '../lib/motion/transitions.ts';
import { moveIndex, planDrag, wheelShift } from '../lib/reorder.ts';
import { rove } from '../lib/roving.ts';

/** What `cz:select` and `cz:close` carry from document tabs. Cancel `cz:close` to keep the tab (say, to ask first). */
export interface DocTabDetail {
  readonly item: HTMLElement;
  readonly value: string;
  readonly label: string;
}
/** What `cz:reorder` carries: the tab that moved and where it landed. */
export interface DocTabReorderDetail {
  readonly item: HTMLElement;
  readonly index: number;
}

const TAB = '.cz-doctab';
const detailOf = (tab: HTMLElement): DocTabDetail => {
  const label = tab.querySelector('.cz-doctab-label')?.textContent?.trim() ?? labelOf(tab);
  return { item: tab, value: tab.dataset.value ?? label, label };
};
/** A tab with `aria-disabled="true"` is never chosen, closed or dragged, and the arrows pass over it. */
const usable = (tab: HTMLElement): boolean => tab.getAttribute('aria-disabled') !== 'true';

/**
 * Document tabs (`[role=tablist]` of `.cz-doctab` tabs). Pressing a tab chooses it, its panel (`aria-controls`)
 * shows and the page-toned plate glides to it. The close mark, a middle click or Delete closes a tab (`cz:close`,
 * cancelable): it folds away while its neighbours slide in, and a chosen tab hands over to its neighbour. A tab
 * added to the strip grows in. Tabs drag along the strip with the others parting for them (`cz:reorder`), and Alt with
 * an arrow along the strip moves the focused tab, said aloud from `data-label-moved`. On a touch screen a tap chooses,
 * a swipe scrolls the strip, and a finger that rests on a tab takes it to drag. The arrows, Home and End move between
 * tabs, passing over disabled ones (`aria-disabled="true"`); a wheel scrolls the strip sideways. To choose a tab from
 * a script, dispatch `cz:activate` on it.
 */
export function docTabs(root: HTMLElement): Disposer {
  const tabs = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>(`:scope > ${TAB}`)];
  const current = (): HTMLElement | null => root.querySelector<HTMLElement>(`:scope > ${TAB}[aria-selected="true"]`);
  const controller = new AbortController();
  const { signal } = controller;
  // What wiring sets, put back when the strip is disposed.
  const t = track(signal);
  const plate = glide(root, { items: TAB, selected: current, hover: false, press: false });
  if (!root.hasAttribute('role')) t.attr(root, 'role', 'tablist');
  // A drag in progress or settling, and tabs folding away, end here when the strip is disposed.
  const drags = new Set<Disposer>();
  const folds = new Set<Disposer>();
  // The tabs set up so far: a tab that moves is not new, and a tab added later is.
  const known = new WeakSet<HTMLElement>();

  const panelOf = (tab: HTMLElement): HTMLElement | null => {
    const id = tab.getAttribute('aria-controls');
    return id ? document.getElementById(id) : null;
  };
  const setup = (tab: HTMLElement): void => {
    known.add(tab);
    const on = tab.getAttribute('aria-selected') === 'true';
    t.attr(tab, 'role', 'tab');
    if (!tab.hasAttribute('aria-selected')) t.attr(tab, 'aria-selected', 'false');
    t.attr(tab, 'aria-keyshortcuts', 'Delete');
    t.attr(tab, 'tabindex', on ? '0' : '-1');
    const mark = tab.querySelector('.cz-doctab-close');
    if (mark) t.attr(mark, 'aria-hidden', 'true');
    const panel = panelOf(tab);
    if (panel) t.attr(panel, 'hidden', on ? null : '');
  };
  for (const tab of tabs()) setup(tab);
  // The choice, and the plate with it, rests on a usable tab: the first one when none is chosen or a disabled one is.
  const chosen = current();
  const first = tabs().find(usable);
  if (first && (!chosen || !usable(chosen))) {
    if (chosen) t.attr(chosen, 'aria-selected', 'false');
    t.attr(first, 'aria-selected', 'true');
    for (const tab of [first, chosen]) if (tab) setup(tab);
  }
  plate.select({ instant: true });

  /** Keeps the plate on the chosen tab while the tabs around it move. */
  let following = 0;
  const follow = (ms: number): void => {
    const until = performance.now() + ms;
    cancelAnimationFrame(following);
    const step = (): void => {
      plate.select();
      if (performance.now() < until) following = requestAnimationFrame(step);
    };
    following = requestAnimationFrame(step);
  };

  const select = (tab: HTMLElement, focus = false): void => {
    if (!usable(tab)) return;
    if (tab.getAttribute('aria-selected') !== 'true') {
      const choices = tabs();
      const from = choices.findIndex((other) => other.getAttribute('aria-selected') === 'true');
      for (const other of choices) {
        const on = other === tab;
        other.setAttribute('aria-selected', String(on));
        other.tabIndex = on ? 0 : -1;
        const panel = panelOf(other);
        if (panel) panel.hidden = !on;
      }
      const panel = panelOf(tab);
      if (panel) void transitionPanel(panel, choices.indexOf(tab) - from);
      plate.select();
      emit(tab, 'cz:select', detailOf(tab));
    }
    if (focus) tab.focus({ preventScroll: true });
    reveal(tab, root);
  };

  const close = (tab: HTMLElement): void => {
    if (!usable(tab)) return;
    const accepted = tab.dispatchEvent(
      new CustomEvent<DocTabDetail>('cz:close', { bubbles: true, cancelable: true, detail: detailOf(tab) }),
    );
    if (!accepted) return;
    const list = tabs();
    const index = list.indexOf(tab);
    const wasFocused = tab.contains(document.activeElement);
    if (tab.getAttribute('aria-selected') === 'true') {
      const next = list.slice(index + 1).find(usable) ?? list.slice(0, index).reverse().find(usable);
      if (next) select(next, wasFocused);
    }
    const panel = panelOf(tab);
    if (panel) panel.hidden = true;
    tab.removeAttribute('role');
    tab.style.pointerEvents = 'none';
    if (calm(root)) {
      tab.remove();
      known.delete(tab);
      plate.select({ instant: true });
      return;
    }
    const { duration, easing } = springEasing(SPRING.snappy);
    const width = tab.offsetWidth;
    const fold = tab.animate(
      [
        { width: `${width}px`, opacity: 1 },
        { width: '0px', opacity: 0, paddingInline: '0px', marginInline: '0px' },
      ],
      { duration, easing, fill: 'forwards' },
    );
    // A strip disposed while the tab folds takes it away at once: closing it was already agreed.
    const gone = (): void => {
      folds.delete(gone);
      fold.cancel();
      tab.remove();
      known.delete(tab);
    };
    folds.add(gone);
    fold.finished.then(gone, gone);
    follow(duration + 40);
  };

  /** A tab added later grows in from nothing; one added already chosen takes the choice. */
  const grow = (tab: HTMLElement): void => {
    const chosen = tab.getAttribute('aria-selected') === 'true';
    if (chosen) tab.setAttribute('aria-selected', 'false');
    setup(tab);
    if (chosen) select(tab);
    if (calm(root)) return;
    const width = tab.offsetWidth;
    const { duration, easing } = springEasing(SPRING.smooth);
    tab.animate(
      [
        { width: '0px', opacity: 0, paddingInline: '0px', marginInline: '0px' },
        { width: `${width}px`, opacity: 1 },
      ],
      { duration, easing },
    );
    follow(duration);
  };
  // A tab already set up that comes back was moved, by a drag, the keys or the page, and does not grow.
  const watcher = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof HTMLElement && node.parentElement === root && node.matches(TAB) && !known.has(node)) {
          grow(node);
        }
      }
    }
  });
  watcher.observe(root, { childList: true });

  /** Moves a tab to `to` from the keyboard: it lands at once, keeps focus, and the move is said aloud. */
  const moveTo = (tab: HTMLElement, to: number): void => {
    const list = tabs();
    const from = list.indexOf(tab);
    const anchor = list[to];
    if (!anchor || to === from) return;
    if (to > from) anchor.after(tab);
    else anchor.before(tab);
    tab.focus({ preventScroll: true });
    reveal(tab, root);
    plate.select({ instant: true });
    const detail: DocTabReorderDetail = { item: tab, index: tabs().indexOf(tab) };
    emit(tab, 'cz:reorder', detail);
    const words = label(root, 'moved', { name: detailOf(tab).label, position: detail.index + 1, total: list.length });
    announce(words);
  };

  root.addEventListener(
    'click',
    (event) => {
      const tab = closest(event.target, TAB);
      if (!tab || !root.contains(tab)) return;
      if (closest(event.target, '.cz-doctab-close')) close(tab);
    },
    { signal },
  );
  // A disabled tab takes no focus from a press, and a middle press, which closes a tab as it lifts, never starts the
  // browser's own scrolling.
  root.addEventListener(
    'mousedown',
    (event) => {
      const tab = closest(event.target, TAB);
      if (tab && root.contains(tab) && (event.button === 1 || !usable(tab))) event.preventDefault();
    },
    { signal },
  );
  // A page chooses a tab by dispatching cz:activate on it.
  root.addEventListener(
    'cz:activate',
    (event) => {
      const tab = closest(event.target, TAB);
      if (tab && root.contains(tab)) select(tab);
    },
    { signal },
  );
  root.addEventListener(
    'auxclick',
    (event) => {
      const tab = closest(event.target, TAB);
      if (tab && event.button === 1) {
        event.preventDefault();
        close(tab);
      }
    },
    { signal },
  );
  root.addEventListener(
    'wheel',
    (event) => {
      if (root.scrollWidth <= root.clientWidth) return;
      const by = wheelShift(event.deltaX, event.deltaY, rtl(root));
      if (by === null) return;
      event.preventDefault();
      root.scrollLeft += by;
    },
    { signal, passive: false },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      const tab = event.target instanceof HTMLElement && event.target.matches(TAB) ? event.target : null;
      if (!tab || composing(event)) return;
      if (event.key === 'Delete') {
        event.preventDefault();
        close(tab);
        return;
      }
      const list = tabs();
      const way = { orientation: 'horizontal', rtl: rtl(root) } as const;
      if (event.altKey) {
        const to = moveIndex(event, list.indexOf(tab), list.length, way);
        if (to === null) return;
        event.preventDefault();
        moveTo(tab, to);
        return;
      }
      const open = list.filter(usable);
      const next = rove(event, open, open.includes(tab) ? tab : null, way);
      if (!next) return;
      event.preventDefault();
      select(next, true);
    },
    { signal },
  );

  // Pressing chooses at once; moving on drags. The other tabs part on springs as the held one passes their middles.
  // A finger chooses as it lifts, or as it rests to drag, so a swipe along the strip only scrolls it.
  const hold = dragHold(root);
  root.addEventListener(
    'pointerdown',
    (event) => {
      const tab = closest(event.target, TAB);
      if (!tab || !root.contains(tab) || event.button !== 0 || closest(event.target, '.cz-doctab-close')) return;
      if (!usable(tab)) return;
      // Tabs still springing into place from the last drag land, so this one measures where they are.
      for (const stop of [...drags]) stop();
      const touch = event.pointerType === 'touch';
      if (!touch) select(tab, true);
      const startX = event.clientX;
      const list = tabs();
      const from = list.indexOf(tab);
      const spans = list.map((one) => {
        const box = one.getBoundingClientRect();
        return { start: box.left, end: box.right };
      });
      // What the drag sets, put back once every tab has settled, or at once when the strip is disposed.
      const gesture = track();
      const springs = new Map<HTMLElement, Spring>();
      const offset = (one: HTMLElement): Spring => {
        let spring = springs.get(one);
        if (!spring) {
          spring = new Spring(0, {
            config: SPRING.smooth,
            onUpdate: (value) => gesture.style(one, 'translate', value ? `${value}px 0` : null),
          });
          springs.set(one, spring);
        }
        return spring;
      };
      let dragging = false;
      let ready = false;
      let far = false;
      let to = from;
      const lift = (): void => {
        dragging = true;
        gesture.attr(tab, 'data-dragging', '');
        gesture.attr(root, 'data-dragging', '');
        capture(tab, event.pointerId);
      };
      const release = hold.press(event, () => {
        ready = true;
        if (!touch) return;
        select(tab, true);
        lift();
      });
      const unlisten = (): void => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        release();
      };
      const stop = (): void => {
        unlisten();
        for (const spring of springs.values()) spring.stop();
        gesture();
        drags.delete(stop);
      };
      const move = (moved: PointerEvent): void => {
        if (moved.pointerId !== event.pointerId) return;
        const dx = moved.clientX - startX;
        far ||= Math.hypot(dx, moved.clientY - event.clientY) > 8;
        if (!dragging) {
          if (!ready || Math.abs(dx) < 5) return;
          lift();
        }
        // The held tab keeps between the strip's two ends, whichever side the first tab is on.
        const plan = planDrag(spans, from, dx, { bounds: 'edges' });
        to = plan.to;
        list.forEach((one, i) => {
          if (one === tab) offset(one).jump(plan.shift);
          else offset(one).to(plan.offsets[i] ?? 0);
        });
        plate.select({ instant: true });
      };
      const end = (ended: PointerEvent): void => {
        if (ended.pointerId !== event.pointerId) return;
        if (!dragging) {
          stop();
          if (touch && ended.type === 'pointerup' && !far) select(tab, true);
          return;
        }
        unlisten();
        // A finger lifted after a drag may still send a click, which would press a tab that is a link.
        if (touch) swallowClick();
        gesture.attr(root, 'data-dragging', null);
        // Settle into the new order: move the tab in the DOM, then let every tab spring from where it shows now.
        const before = new Map(list.map((one) => [one, one.getBoundingClientRect().left]));
        for (const spring of springs.values()) spring.stop();
        for (const one of list) gesture.style(one, 'translate', null);
        const anchor = list[to];
        if (to !== from && anchor) {
          if (to > from) anchor.after(tab);
          else anchor.before(tab);
        }
        for (const one of list) {
          const spring = offset(one);
          spring.jump((before.get(one) ?? 0) - one.getBoundingClientRect().left);
          spring.to(0, SPRING.smooth);
        }
        // The held tab rides above the others until every tab has come to rest.
        void Promise.all([...springs.values()].map((spring) => spring.settled())).then(() => {
          if (drags.has(stop)) stop();
        });
        follow(500);
        if (to !== from) {
          const detail: DocTabReorderDetail = { item: tab, index: tabs().indexOf(tab) };
          emit(tab, 'cz:reorder', detail);
        }
      };
      drags.add(stop);
      window.addEventListener('pointermove', move, { signal });
      window.addEventListener('pointerup', end, { signal });
      window.addEventListener('pointercancel', end, { signal });
    },
    { signal },
  );

  return () => {
    watcher.disconnect();
    for (const stop of [...drags, ...folds]) stop();
    controller.abort();
    hold.destroy();
    cancelAnimationFrame(following);
    plate.destroy();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-doctabs', attach: docTabs };
