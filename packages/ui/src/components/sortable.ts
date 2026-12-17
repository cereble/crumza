import { combine, composing, emit } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { capture, type Disposer, dragHold, swallowClick } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';

/** What `cz:reorder` carries from a sortable: the item that moved and where it landed. */
export interface SortDetail {
  readonly item: HTMLElement;
  readonly index: number;
}

/**
 * A sortable list (`.cz-sortable`, its children the items; `data-orientation="horizontal"` for a row). Pressing an
 * item chooses it (`aria-selected`, `cz:select`); dragging lifts it and the others part around where it will land;
 * letting go settles everything (`cz:reorder`). On a touch screen a tap chooses, a quick swipe scrolls the list, and a
 * finger that rests on an item lifts it to drag. The Up and Down arrows (Left and Right in a row) move focus; with Alt
 * they move the item.
 */
export function sortable(root: HTMLElement): Disposer {
  // A responsive rail can move below its workspace. Keep one axis for the duration of each gesture.
  const across = () => root.dataset.orientation === 'horizontal';
  const items = (): HTMLElement[] =>
    [...root.children].filter(
      (child): child is HTMLElement => child instanceof HTMLElement && !child.matches('.cz-glide'),
    );
  const chosen = (): HTMLElement | null =>
    items().find((item) => item.getAttribute('aria-selected') === 'true') ?? null;
  const plate = glide(root, { items: '.cz-sortable > *', selected: chosen, hover: false, press: false });
  for (const item of items()) {
    if (!item.hasAttribute('tabindex')) item.tabIndex = item === chosen() ? 0 : -1;
    if (!item.hasAttribute('aria-selected')) item.setAttribute('aria-selected', 'false');
  }
  const controller = new AbortController();
  const { signal } = controller;
  const choose = (item: HTMLElement): void => {
    for (const other of items()) {
      other.setAttribute('aria-selected', String(other === item));
      other.tabIndex = other === item ? 0 : -1;
    }
    plate.select();
    emit(item, 'cz:select', { item, index: items().indexOf(item) });
  };
  /** Moves an item to `to` and lets every item spring from where it showed. */
  const settle = (item: HTMLElement, to: number, shown: Map<HTMLElement, number>, horizontal: boolean): void => {
    const list = items();
    const from = list.indexOf(item);
    if (to !== from) {
      const anchor = list[to];
      if (anchor) to > from ? anchor.after(item) : anchor.before(item);
    }
    const spring = SPRING.smooth;
    for (const one of items()) {
      const box = one.getBoundingClientRect();
      const now = horizontal ? box.left : box.top;
      const delta = (shown.get(one) ?? now) - now;
      if (Math.abs(delta) < 0.5) continue;
      const s = new Spring(delta, {
        config: spring,
        onUpdate: (v) => (one.style.translate = Math.abs(v) < 0.01 ? '' : horizontal ? `${v}px 0` : `0 ${v}px`),
      });
      s.to(0);
    }
    plate.select();
    if (to !== from) emit(item, 'cz:reorder', { item, index: items().indexOf(item) } satisfies SortDetail);
  };

  const hold = dragHold(root);
  root.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0) return;
      // The item is the child of the list that holds whatever was pressed.
      let found: Element | null = event.target instanceof Element ? event.target : null;
      while (found && found.parentElement !== root) found = found.parentElement;
      const target = found instanceof HTMLElement && !found.matches('.cz-glide') ? found : null;
      if (!target) return;
      // A mouse or a pen chooses at once. A finger chooses as it lifts, or as it rests to drag, so a swipe that
      // scrolls the list chooses nothing.
      const touch = event.pointerType === 'touch';
      const take = (): void => {
        choose(target);
        target.focus({ preventScroll: true });
      };
      if (!touch) take();
      const list = items();
      const from = list.indexOf(target);
      const boxes = list.map((one) => one.getBoundingClientRect());
      const horizontal = across();
      const start = horizontal ? event.clientX : event.clientY;
      const size = (horizontal ? boxes[from]?.width : boxes[from]?.height) ?? 0;
      const gap =
        list.length > 1
          ? ((horizontal ? boxes[1]?.left : boxes[1]?.top) ?? 0) -
            ((horizontal ? boxes[0]?.right : boxes[0]?.bottom) ?? 0)
          : 0;
      const centres = boxes.map((box) => (horizontal ? box.left + box.width / 2 : box.top + box.height / 2));
      const springs = new Map<HTMLElement, Spring>();
      const offset = (one: HTMLElement): Spring => {
        let spring = springs.get(one);
        if (!spring) {
          spring = new Spring(0, {
            config: SPRING.smooth,
            onUpdate: (v) => (one.style.translate = v === 0 ? '' : horizontal ? `${v}px 0` : `0 ${v}px`),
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
        target.dataset.lifted = '';
        root.dataset.dragging = '';
        capture(target, event.pointerId);
      };
      const release = hold.press(event, () => {
        ready = true;
        if (!touch) return;
        take();
        lift();
      });
      const move = (moved: PointerEvent): void => {
        if (moved.pointerId !== event.pointerId) return;
        const delta = (horizontal ? moved.clientX : moved.clientY) - start;
        far ||= Math.hypot(moved.clientX - event.clientX, moved.clientY - event.clientY) > 8;
        if (!dragging) {
          if (!ready || Math.abs(delta) < 5) return;
          lift();
        }
        const first = centres[0] ?? 0;
        const last = centres.at(-1) ?? 0;
        const own = centres[from] ?? 0;
        const shift = Math.min(last - own, Math.max(first - own, delta));
        offset(target).jump(shift);
        const centre = own + shift;
        to = from;
        list.forEach((one, i) => {
          if (one === target) return;
          const c = centres[i] ?? 0;
          const passed = i > from ? centre > c : centre < c;
          if (passed) to = i > from ? Math.max(to, i) : Math.min(to, i);
          offset(one).to(passed ? (i > from ? -(size + gap) : size + gap) : 0);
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
          if (touch && ended.type === 'pointerup' && !far) take();
          return;
        }
        // A finger lifted after a drag may still send a click, which would press an item that is a link or a button.
        if (touch) swallowClick();
        delete root.dataset.dragging;
        const shown = new Map(
          list.map((one) => [one, horizontal ? one.getBoundingClientRect().left : one.getBoundingClientRect().top]),
        );
        for (const spring of springs.values()) spring.stop();
        for (const one of list) one.style.translate = '';
        delete target.dataset.lifted;
        settle(target, to, shown, horizontal);
      };
      window.addEventListener('pointermove', move, { signal });
      window.addEventListener('pointerup', end, { signal });
      window.addEventListener('pointercancel', end, { signal });
    },
    { signal },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      const item = event.target instanceof HTMLElement && event.target.parentElement === root ? event.target : null;
      if (!item || composing(event)) return;
      const horizontal = across();
      const back = horizontal ? 'ArrowLeft' : 'ArrowUp';
      const forward = horizontal ? 'ArrowRight' : 'ArrowDown';
      if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        const list = items();
        const edge = event.key === 'Home' ? list[0] : list.at(-1);
        if (edge) {
          choose(edge);
          edge.focus();
        }
        return;
      }
      if (event.key !== back && event.key !== forward && event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      const list = items();
      const index = list.indexOf(item);
      if (event.key === 'Enter' || event.key === ' ') {
        choose(item);
        return;
      }
      const to = Math.max(0, Math.min(list.length - 1, index + (event.key === forward ? 1 : -1)));
      if (event.altKey) {
        const shown = new Map(
          list.map((one) => [one, horizontal ? one.getBoundingClientRect().left : one.getBoundingClientRect().top]),
        );
        settle(item, to, shown, horizontal);
        item.focus();
      } else {
        const next = list[to];
        if (next) {
          choose(next);
          next.focus();
        }
      }
    },
    { signal },
  );
  return combine([() => controller.abort(), hold.destroy, plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-sortable', attach: sortable };
