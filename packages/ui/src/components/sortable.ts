import { announce } from '../lib/announce.ts';
import { closest, emit, label, labelOf, rtl, type Tracker, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import { capture, type Disposer, dragHold, swallowClick } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';
import { moveIndex, planDrag, type Span } from '../lib/reorder.ts';
import { roveIndex } from '../lib/roving.ts';

/** What `cz:reorder` carries from a sortable: the item that moved and where it landed. */
export interface SortDetail {
  readonly item: HTMLElement;
  readonly index: number;
}

/** Where a press is for the text: it selects letters there, and never lifts the item. */
const TYPED = 'input, textarea, select, [contenteditable]';

/**
 * A sortable list (`.cz-sortable`, its children the items; `data-orientation="horizontal"` for a row). Pressing an
 * item chooses it (`aria-selected`, `cz:select`); dragging lifts it and the others part around where it will land;
 * letting go settles everything (`cz:reorder`). On a touch screen a tap chooses, a quick swipe scrolls the list, and a
 * finger that rests on an item lifts it to drag. The Up and Down arrows (Left and Right in a row, mirrored on a
 * right-to-left page) move focus; with Alt they move the item, and `data-label-moved` on the list says where it went.
 * One item is the list's Tab stop, the chosen one or else the first, also as the page adds items or takes them away.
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
  const controller = new AbortController();
  const { signal } = controller;
  // What wiring sets, put back when the list is disposed.
  const t = track(signal);
  const plate = glide(root, { items: '.cz-sortable > *', selected: chosen, hover: false, press: false });
  const prepare = (): void => {
    const list = items();
    const stop = chosen() ?? list.find((item) => item.getAttribute('tabindex') === '0') ?? list[0];
    for (const item of list) {
      t.attr(item, 'tabindex', item === stop ? '0' : '-1');
      if (!item.hasAttribute('aria-selected')) t.attr(item, 'aria-selected', 'false');
    }
  };
  prepare();
  const changed = new MutationObserver(prepare);
  changed.observe(root, { childList: true });
  // A drag in progress, or one settling, ends here when the list is disposed.
  const live = new Set<Disposer>();
  const nameOf = (item: HTMLElement): string => item.getAttribute('aria-label') ?? labelOf(item);
  const choose = (item: HTMLElement): void => {
    for (const other of items()) {
      other.setAttribute('aria-selected', String(other === item));
      other.tabIndex = other === item ? 0 : -1;
    }
    plate.select();
    emit(item, 'cz:select', { item, index: items().indexOf(item) });
  };
  const spanOf = (one: HTMLElement, horizontal: boolean): Span => {
    const box = one.getBoundingClientRect();
    return horizontal ? { start: box.left, end: box.right } : { start: box.top, end: box.bottom };
  };

  // The springs that carry items from where they showed to their new places after a move, each with what it wrote:
  // an item that lands has the page's own translate back, if it had one.
  const flying = new Map<HTMLElement, { readonly spring: Spring; readonly wrote: Tracker }>();
  const land = (): void => {
    for (const { spring, wrote } of flying.values()) {
      spring.stop();
      wrote();
    }
    flying.clear();
  };
  /** Moves an item to `to` and lets every item spring from where it showed. */
  const settle = (item: HTMLElement, to: number, shown: Map<HTMLElement, number>, horizontal: boolean): void => {
    land();
    const list = items();
    const from = list.indexOf(item);
    if (to !== from) {
      const anchor = list[to];
      if (anchor) to > from ? anchor.after(item) : anchor.before(item);
    }
    for (const one of items()) {
      const now = spanOf(one, horizontal).start;
      const delta = (shown.get(one) ?? now) - now;
      if (Math.abs(delta) < 0.5) continue;
      const wrote = track();
      const spring: Spring = new Spring(delta, {
        config: SPRING.smooth,
        onUpdate: (v) => wrote.style(one, 'translate', horizontal ? `${v}px 0` : `0 ${v}px`),
        onRest: () => {
          if (flying.get(one)?.spring === spring) flying.delete(one);
          wrote();
        },
      });
      flying.set(one, { spring, wrote });
      spring.to(0);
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
      if (closest(event.target, TYPED)) {
        if (!touch) choose(target);
        return;
      }
      const take = (): void => {
        choose(target);
        target.focus({ preventScroll: true });
      };
      if (!touch) take();
      // Pressing while items still spring into place lands them, so the drag measures where they are.
      land();
      const list = items();
      const from = list.indexOf(target);
      const horizontal = across();
      const spans = list.map((one) => spanOf(one, horizontal));
      const start = horizontal ? event.clientX : event.clientY;
      // What the drag sets, put back as it ends or when the list is disposed mid-drag.
      const gesture = track();
      const springs = new Map<HTMLElement, Spring>();
      const offset = (one: HTMLElement): Spring => {
        let spring = springs.get(one);
        if (!spring) {
          spring = new Spring(0, {
            config: SPRING.smooth,
            onUpdate: (v) => gesture.style(one, 'translate', v === 0 ? null : horizontal ? `${v}px 0` : `0 ${v}px`),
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
        gesture.attr(target, 'data-lifted', '');
        gesture.attr(root, 'data-dragging', '');
        capture(target, event.pointerId);
      };
      const release = hold.press(event, () => {
        ready = true;
        if (!touch) return;
        take();
        lift();
      });
      const stop = (): void => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        release();
        for (const spring of springs.values()) spring.stop();
        gesture();
        live.delete(stop);
      };
      const move = (moved: PointerEvent): void => {
        if (moved.pointerId !== event.pointerId) return;
        const delta = (horizontal ? moved.clientX : moved.clientY) - start;
        far ||= Math.hypot(moved.clientX - event.clientX, moved.clientY - event.clientY) > 8;
        if (!dragging) {
          if (!ready || Math.abs(delta) < 5) return;
          lift();
        }
        const plan = planDrag(spans, from, delta);
        to = plan.to;
        list.forEach((one, i) => {
          if (one === target) offset(one).jump(plan.shift);
          else offset(one).to(plan.offsets[i] ?? 0);
        });
        plate.select({ instant: true });
      };
      const end = (ended: PointerEvent): void => {
        if (ended.pointerId !== event.pointerId) return;
        // Where each item shows now, read before the drag's offsets come off, so each springs on from there.
        const shown = dragging ? new Map(list.map((one) => [one, spanOf(one, horizontal).start])) : null;
        stop();
        if (!shown) {
          if (touch && ended.type === 'pointerup' && !far) take();
          return;
        }
        // A finger lifted after a drag may still send a click, which would press an item that is a link or a button.
        if (touch) swallowClick();
        settle(target, to, shown, horizontal);
      };
      live.add(stop);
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
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        choose(item);
        return;
      }
      const horizontal = across();
      const list = items();
      const index = list.indexOf(item);
      const way = { orientation: horizontal ? 'horizontal' : 'vertical', rtl: horizontal && rtl(root) } as const;
      if (event.altKey) {
        const to = moveIndex(event, index, list.length, way);
        if (to === null) return;
        event.preventDefault();
        if (to === index) return;
        const shown = new Map(list.map((one) => [one, spanOf(one, horizontal).start]));
        settle(item, to, shown, horizontal);
        item.focus();
        const words = label(root, 'moved', { name: nameOf(item), position: to + 1, total: list.length });
        announce(words);
        return;
      }
      const next = list[roveIndex(event, index, list.length, { ...way, wrap: false }) ?? -1];
      if (!next) return;
      event.preventDefault();
      choose(next);
      next.focus();
    },
    { signal },
  );
  return () => {
    for (const stop of [...live]) stop();
    land();
    changed.disconnect();
    controller.abort();
    hold.destroy();
    plate.destroy();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-sortable', attach: sortable };
