import { closest, composing, emit, labelOf, reveal, rtl } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, capture, type Disposer, dragHold, swallowClick } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, Spring, springEasing } from '../lib/motion/spring.ts';
import { transitionPanel } from '../lib/motion/transitions.ts';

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

/**
 * Document tabs (`[role=tablist]` of `.cz-doctab` tabs). Pressing a tab chooses it, its panel (`aria-controls`)
 * shows and the page-toned plate glides to it. The close mark, a middle click or Delete closes a tab (`cz:close`,
 * cancelable): it folds away while its neighbours slide in, and a chosen tab hands over to its neighbour. A tab
 * added to the strip grows in. Tabs drag along the strip with the others parting for them (`cz:reorder`). On a touch
 * screen a tap chooses, a swipe scrolls the strip, and a finger that rests on a tab takes it to drag. The arrows,
 * Home and End move between tabs; a wheel scrolls the strip sideways. To choose a tab from a script, dispatch
 * `cz:activate` on it.
 */
export function docTabs(root: HTMLElement): Disposer {
  const tabs = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>(`:scope > ${TAB}`)];
  const current = (): HTMLElement | null => root.querySelector<HTMLElement>(`:scope > ${TAB}[aria-selected="true"]`);
  const plate = glide(root, { items: TAB, selected: current, hover: false, press: false });
  const controller = new AbortController();
  const { signal } = controller;
  if (!root.hasAttribute('role')) root.setAttribute('role', 'tablist');

  const panelOf = (tab: HTMLElement): HTMLElement | null => {
    const id = tab.getAttribute('aria-controls');
    return id ? document.getElementById(id) : null;
  };
  const setup = (tab: HTMLElement): void => {
    tab.setAttribute('role', 'tab');
    if (!tab.hasAttribute('aria-selected')) tab.setAttribute('aria-selected', 'false');
    tab.setAttribute('aria-keyshortcuts', 'Delete');
    tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
    tab.querySelector('.cz-doctab-close')?.setAttribute('aria-hidden', 'true');
    const panel = panelOf(tab);
    if (panel) panel.hidden = tab.getAttribute('aria-selected') !== 'true';
  };
  for (const tab of tabs()) setup(tab);
  if (!current() && tabs()[0]) tabs()[0]?.setAttribute('aria-selected', 'true');
  for (const tab of tabs()) setup(tab);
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
    const accepted = tab.dispatchEvent(
      new CustomEvent<DocTabDetail>('cz:close', { bubbles: true, cancelable: true, detail: detailOf(tab) }),
    );
    if (!accepted) return;
    const list = tabs();
    const index = list.indexOf(tab);
    const wasFocused = tab.contains(document.activeElement);
    if (tab.getAttribute('aria-selected') === 'true') {
      const next = list[index + 1] ?? list[index - 1];
      if (next) select(next, wasFocused);
    }
    const panel = panelOf(tab);
    if (panel) panel.hidden = true;
    tab.removeAttribute('role');
    tab.style.pointerEvents = 'none';
    if (calm(root)) {
      tab.remove();
      plate.select({ instant: true });
      return;
    }
    const { duration, easing } = springEasing(SPRING.snappy);
    const width = tab.offsetWidth;
    tab
      .animate(
        [
          { width: `${width}px`, opacity: 1 },
          { width: '0px', opacity: 0, paddingInline: '0px', marginInline: '0px' },
        ],
        { duration, easing, fill: 'forwards' },
      )
      .finished.then(
        () => tab.remove(),
        () => tab.remove(),
      );
    follow(duration + 40);
  };

  /** A tab added later grows in from nothing. */
  const grow = (tab: HTMLElement): void => {
    setup(tab);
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
  const watcher = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof HTMLElement && node.matches(TAB) && !node.dataset.moved) grow(node);
      }
    }
  });
  watcher.observe(root, { childList: true });

  root.addEventListener(
    'click',
    (event) => {
      const tab = closest(event.target, TAB);
      if (!tab || !root.contains(tab)) return;
      if (closest(event.target, '.cz-doctab-close')) close(tab);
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
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || root.scrollWidth <= root.clientWidth) return;
      event.preventDefault();
      root.scrollLeft += event.deltaY;
    },
    { signal, passive: false },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      const tab = event.target instanceof HTMLElement && event.target.matches(TAB) ? event.target : null;
      if (!tab || composing(event)) return;
      const list = tabs();
      const index = list.indexOf(tab);
      const forward = rtl(root) ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl(root) ? 'ArrowRight' : 'ArrowLeft';
      if (event.key === 'Delete') {
        event.preventDefault();
        close(tab);
        return;
      }
      const next =
        event.key === forward
          ? list[(index + 1) % list.length]
          : event.key === back
            ? list[(index - 1 + list.length) % list.length]
            : event.key === 'Home'
              ? list[0]
              : event.key === 'End'
                ? list.at(-1)
                : undefined;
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
      const touch = event.pointerType === 'touch';
      if (!touch) select(tab, true);
      const startX = event.clientX;
      const list = tabs();
      const from = list.indexOf(tab);
      const width = tab.getBoundingClientRect().width;
      const centers = list.map((one) => {
        const box = one.getBoundingClientRect();
        return box.left + box.width / 2;
      });
      // The strip's ends as they were before anything moved: the held tab stays between them.
      const first = list[0]?.getBoundingClientRect().left ?? 0;
      const last = list.at(-1)?.getBoundingClientRect().right ?? 0;
      const springs = new Map<HTMLElement, Spring>();
      const offset = (one: HTMLElement): Spring => {
        let spring = springs.get(one);
        if (!spring) {
          spring = new Spring(0, {
            config: SPRING.smooth,
            onUpdate: (value) => (one.style.translate = value ? `${value}px 0` : ''),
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
        tab.dataset.dragging = '';
        root.dataset.dragging = '';
        capture(tab, event.pointerId);
      };
      const release = hold.press(event, () => {
        ready = true;
        if (!touch) return;
        select(tab, true);
        lift();
      });
      const move = (moved: PointerEvent): void => {
        if (moved.pointerId !== event.pointerId) return;
        const dx = moved.clientX - startX;
        far ||= Math.hypot(dx, moved.clientY - event.clientY) > 8;
        if (!dragging) {
          if (!ready || Math.abs(dx) < 5) return;
          lift();
        }
        const own = centers[from] ?? 0;
        const low = first + width / 2 - own;
        const high = last - width / 2 - own;
        const shift = Math.min(high, Math.max(low, dx));
        offset(tab).jump(shift);
        const center = own + shift;
        to = from;
        list.forEach((one, i) => {
          if (one === tab) return;
          const c = centers[i] ?? 0;
          const passed = i > from ? center > c : i < from ? center < c : false;
          if (passed) to = i > from ? Math.max(to, i) : Math.min(to, i);
          offset(one).to(passed ? (i > from ? -width : width) : 0);
        });
        plate.select({ instant: true });
      };
      const end = (ended: PointerEvent): void => {
        if (ended.pointerId !== event.pointerId) return;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        release();
        if (!dragging) {
          if (touch && ended.type === 'pointerup' && !far) select(tab, true);
          return;
        }
        // A finger lifted after a drag may still send a click, which would press a tab that is a link.
        if (touch) swallowClick();
        delete root.dataset.dragging;
        // Settle into the new order: move the tab in the DOM, then let every tab spring from where it shows now.
        const before = new Map(list.map((one) => [one, one.getBoundingClientRect().left]));
        for (const spring of springs.values()) spring.stop();
        for (const one of list) one.style.translate = '';
        if (to !== from) {
          tab.dataset.moved = '';
          const anchor = list[to];
          if (anchor) {
            if (to > from) anchor.after(tab);
            else anchor.before(tab);
          }
          queueMicrotask(() => delete tab.dataset.moved);
        }
        for (const one of list) {
          const dx = (before.get(one) ?? 0) - one.getBoundingClientRect().left;
          const spring = offset(one);
          spring.jump(dx);
          spring.to(0, SPRING.smooth);
        }
        void offset(tab)
          .settled()
          .then(() => delete tab.dataset.dragging);
        follow(500);
        if (to !== from) {
          const detail: DocTabReorderDetail = { item: tab, index: tabs().indexOf(tab) };
          emit(tab, 'cz:reorder', detail);
        }
      };
      window.addEventListener('pointermove', move, { signal });
      window.addEventListener('pointerup', end, { signal });
      window.addEventListener('pointercancel', end, { signal });
    },
    { signal },
  );

  return () => {
    controller.abort();
    hold.destroy();
    watcher.disconnect();
    cancelAnimationFrame(following);
    plate.destroy();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-doctabs', attach: docTabs };
