import { anchor, origin, placeBelow } from '../lib/dom.ts';
import { EASE_OUT } from '../lib/motion/animate.ts';
import { byKeyboard, calm, capture, type Disposer, uniqueId } from '../lib/motion/env.ts';
import { SPRING, Spring, springEasing, Throw } from '../lib/motion/spring.ts';

/*
 * A select's popup as it moves: under its button on a desktop, or as a sheet from the bottom of a narrow touch screen,
 * which follows a drag and is thrown away. Shared by the select and the multi select, in React and plain HTML.
 */

/** Where the popup opens as a sheet: a touch screen with a narrow viewport. The stylesheet follows `data-sheet`. */
export const SHEET_MEDIA = '(pointer: coarse) and (max-width: 640px)';

/** True when a popup opening now should be a sheet. */
export const wantsSheet = (): boolean => typeof matchMedia === 'function' && matchMedia(SHEET_MEDIA).matches;

/** The selector for a select's options. */
export const OPTION = '[role="option"]';

export interface Presenter {
  /** Shows the popup: under its anchor, or as a sheet from the bottom when it carries data-sheet. */
  show(): void;
  /** Hides it: a list leaves quicker than it came, a sheet slides away, keeping the speed of a throw. */
  hide(): Promise<void>;
  destroy(): void;
}

/** Clears what script placement put on the popup where anchor positioning is missing; a sheet places itself. */
function unplace(popup: HTMLElement): void {
  for (const property of ['min-width', 'position', 'margin', 'top', 'left']) popup.style.removeProperty(property);
}

const GUARDED = ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'click', 'contextmenu'] as const;

/**
 * While a sheet is up, a press on the dimmed page only closes it (`press`): nothing on the page hears the press, nor the
 * click after it, whatever takes presses there. Returns a function that ends this once no press it caught is down.
 */
function shield(popup: HTMLElement, press: () => void): () => void {
  const controller = new AbortController();
  const options: AddEventListenerOptions = { capture: true, passive: false, signal: controller.signal };
  const outside = (event: Event): boolean => !(event.target instanceof Node && popup.contains(event.target));
  let down = 0;
  let ending = false;
  for (const type of GUARDED) {
    document.addEventListener(
      type,
      (event) => {
        if (!outside(event)) return;
        event.preventDefault();
        event.stopPropagation();
        if (type !== 'pointerdown') return;
        down += 1;
        press();
      },
      options,
    );
  }
  // A press that began on the page ends with its release, and the click that comes in the same task.
  const released = (): void => {
    down = Math.max(0, down - 1);
    if (ending && down === 0) window.setTimeout(() => controller.abort());
  };
  document.addEventListener('pointerup', released, options);
  document.addEventListener('pointercancel', released, options);
  return () => {
    ending = true;
    if (down === 0) controller.abort();
  };
}

/**
 * Shows and hides a select's popup. A list grows out of its anchor (the stylesheet's springs do the motion); a sheet
 * slides up on a spring, follows a finger or the pointer dragging it down, resists being pulled up, brightens the page
 * as it goes, and a drag past a third of its height or a quick flick throws it away, which calls `dismiss`.
 */
export function presenter(popup: HTMLElement, anchorOf: () => HTMLElement | null, dismiss: () => void): Presenter {
  let size = 0;
  let turn = 0;
  let unshield: (() => void) | null = null;
  const drag = new Spring(0, {
    onUpdate: (value) => {
      popup.style.setProperty('--cz-drag', `${value}px`);
      popup.style.setProperty('--cz-drag-progress', String(size > 0 ? Math.min(1, Math.max(0, value / size)) : 0));
    },
  });
  const sheet = (): boolean => popup.hasAttribute('data-sheet');
  const open = (): boolean => popup.matches(':popover-open');

  const show = (): void => {
    turn += 1;
    const target = anchorOf();
    if (sheet() || !target) unplace(popup);
    else {
      anchor(target, popup);
      popup.style.setProperty('min-width', `${target.offsetWidth}px`);
      popup.style.setProperty('--cz-origin', origin(target, 300));
    }
    if (!open()) popup.showPopover();
    if (!sheet()) {
      if (target) placeBelow(target, popup);
      return;
    }
    unshield ??= shield(popup, dismiss);
    size = popup.offsetHeight;
    if (calm(popup)) drag.jump(0);
    else {
      drag.jump(size);
      drag.to(0, SPRING.smooth);
    }
  };
  const lift = (): void => {
    unshield?.();
    unshield = null;
  };

  const hide = async (): Promise<void> => {
    if (!open()) return;
    const mine = ++turn;
    if (sheet() && !calm(popup)) {
      size = popup.offsetHeight;
      await drag.to(size + 8, SPRING.snappy).settled();
      // Opened again while it was on its way out, or undone.
      if (mine !== turn) return;
    }
    if (open()) popup.hidePopover();
    delete popup.dataset.dragging;
    drag.jump(0);
    lift();
  };

  // Dragging a sheet. A press waits for the first move: down, or anywhere outside a list that can scroll, drags the
  // sheet; up in a list that can scroll scrolls it. A tap stays a tap.
  let held: { readonly id: number; readonly y: number; readonly time: number; readonly list: Element | null } | null =
    null;
  let pointer = -1;
  let from = 0;
  const flick = new Throw();
  const scrolls = (list: Element | null): boolean => !!list && list.scrollHeight > list.clientHeight;
  const controller = new AbortController();
  const { signal } = controller;
  popup.addEventListener(
    'pointerdown',
    (event) => {
      if (!sheet() || event.button > 0) return;
      const target = event.target as Element;
      if (target.closest('input, button, a, textarea')) return;
      const list = target.closest('.cz-select-list');
      // A list scrolled down scrolls back up before the sheet moves.
      if (list && list.scrollTop > 0) return;
      held = { id: event.pointerId, y: event.clientY, time: event.timeStamp, list };
    },
    { signal },
  );
  popup.addEventListener(
    'pointermove',
    (event) => {
      if (held && event.pointerId === held.id && pointer === -1) {
        const moved = event.clientY - held.y;
        if (moved < 0 && scrolls(held.list)) {
          held = null;
          return;
        }
        if (Math.abs(moved) < 6) return;
        pointer = held.id;
        from = held.y - drag.value;
        flick.clear();
        flick.add(held.y, held.time);
        held = null;
        size = popup.offsetHeight;
        drag.stop();
        capture(popup, pointer);
        popup.dataset.dragging = '';
      }
      if (event.pointerId !== pointer) return;
      flick.add(event.clientY, event.timeStamp);
      const distance = event.clientY - from;
      drag.jump(distance < 0 ? distance * 0.2 : distance);
    },
    { signal },
  );
  const release = (event: PointerEvent): void => {
    if (held?.id === event.pointerId) held = null;
    if (event.pointerId !== pointer) return;
    pointer = -1;
    delete popup.dataset.dragging;
    const velocity = flick.velocity(event.timeStamp);
    drag.velocity = velocity;
    if (drag.value > size * 0.35 || velocity > 700) dismiss();
    else drag.to(0, SPRING.smooth);
  };
  popup.addEventListener('pointerup', release, { signal });
  popup.addEventListener('pointercancel', release, { signal });
  // The browser would take a finger moving down for a scroll and cancel the drag; while the sheet is pressed or in
  // hand it may not, unless the finger heads up a list that scrolls.
  popup.addEventListener(
    'touchmove',
    (event) => {
      const touch = event.touches[0];
      if (pointer !== -1 || (held && touch && !(touch.clientY < held.y && scrolls(held.list)))) event.preventDefault();
    },
    { passive: false, signal },
  );

  return {
    show,
    hide,
    destroy: () => {
      turn += 1;
      controller.abort();
      drag.stop();
      lift();
    },
  };
}

/**
 * The words on a select's button change on a spring: the old ones slide up and away while the new ones rise into
 * place. Call it after the words have changed, with the words before. A choice made with the keys lands at once.
 */
export function swapLabel(value: HTMLElement, previous: string): void {
  const parent = value.parentElement;
  if (!parent || previous === (value.textContent ?? '') || calm(value) || byKeyboard()) return;
  const ghost = document.createElement('span');
  ghost.className = 'cz-select-ghost';
  ghost.setAttribute('aria-hidden', 'true');
  ghost.textContent = previous;
  parent.append(ghost);
  const gone = (): void => ghost.remove();
  ghost
    .animate({ translate: ['0 0', '0 -70%'], opacity: [1, 0] }, { duration: 170, easing: EASE_OUT, fill: 'forwards' })
    .finished.then(gone, gone);
  value.animate({ translate: ['0 70%', '0 0'], opacity: [0, 1] }, springEasing(SPRING.snappy));
}

/** Scrolls a list so `option` sits in its middle, as a popup opens on the chosen option. */
export function centre(option: HTMLElement, list: HTMLElement): void {
  list.scrollTop = option.offsetTop + option.offsetHeight / 2 - list.clientHeight / 2;
}

/** The ids of the labels that name a control (`<label for>` or around it), each given one if it has none. */
export function labelIds(control: HTMLButtonElement): string[] {
  return [...(control.labels ?? [])].map((label) => {
    label.id ||= uniqueId('cz-label');
    return label.id;
  });
}

/**
 * A click on a control's label puts focus on it without opening it, as it does on a native select. Returns a function
 * that stops it.
 */
export function focusFromLabels(control: HTMLButtonElement): Disposer {
  const controller = new AbortController();
  for (const label of control.labels ?? []) {
    label.addEventListener(
      'click',
      (event) => {
        if (event.target instanceof Node && control.contains(event.target)) return;
        event.preventDefault();
        if (!control.disabled) control.focus();
      },
      { signal: controller.signal },
    );
  }
  return () => controller.abort();
}
