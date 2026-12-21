import { anchor, follow, labelOf, origin, placeBelow, type Tracker, track } from '../lib/dom.ts';
import { EASE_OUT } from '../lib/motion/animate.ts';
import { byKeyboard, calm, capture, type Disposer, uniqueId } from '../lib/motion/env.ts';
import { SPRING, Spring, springEasing, Throw } from '../lib/motion/spring.ts';
import type { SelectOption } from './option-list.ts';

/*
 * What a select, a multi select and a combobox share in plain HTML and React: their options read live from the page,
 * the ink on the letters a search matches, and the popup as it moves, under its anchor on a desktop or as a sheet from
 * the bottom of a narrow touch screen, which follows a drag and is thrown away. These exports are the select family's
 * own parts, not an API for apps, and may change; `wantsSheet` is the one a page may ask.
 */

/** Where the popup opens as a sheet: a touch screen with a narrow viewport. The stylesheet follows `data-sheet`. */
const SHEET_MEDIA = '(pointer: coarse) and (max-width: 640px)';

/** True when a popup opening now should be a sheet. */
export const wantsSheet = (): boolean => typeof matchMedia === 'function' && matchMedia(SHEET_MEDIA).matches;

/** The selector for an option. */
export const OPTION = '[role="option"]';

/**
 * A list's options as the page has them now. Every call reads the page again, so options added after a fetch, or
 * taken out, count at once, with the words and value they have then.
 */
export interface LiveOptions {
  /** The options in order, shown or not. */
  all(): HTMLElement[];
  /** An option's words: its own text, or its `textOf` element's, without hidden decoration. */
  label(option: HTMLElement): string;
  /** Its `data-value`, or its words. */
  value(option: HTMLElement): string;
  /** True for an option with `aria-disabled="true"`, which can be neither chosen nor put in hand. */
  disabled(option: HTMLElement): boolean;
  /** The options as data, in the same order, for the option model. */
  model(): SelectOption[];
}

/** Reads a list's options live. `textOf` finds the element an option keeps its words in, such as a label span. */
export function liveOptions(
  list: HTMLElement,
  textOf: (option: HTMLElement) => Element = (option) => option,
): LiveOptions {
  const all = (): HTMLElement[] => [...list.querySelectorAll<HTMLElement>(OPTION)];
  const label = (option: HTMLElement): string => labelOf(textOf(option));
  const value = (option: HTMLElement): string => option.dataset.value ?? label(option);
  const disabled = (option: HTMLElement): boolean => option.getAttribute('aria-disabled') === 'true';
  return {
    all,
    label,
    value,
    disabled,
    model: () => all().map((option) => ({ value: value(option), label: label(option), disabled: disabled(option) })),
  };
}

/**
 * Calls `changed` when a list gains or loses options, as after a fetch, and not for the ink a search puts in their
 * words. Returns a function that stops it.
 */
export function watchOptions(list: HTMLElement, changed: () => void): Disposer {
  const holds = (node: Node): boolean =>
    node instanceof Element && (node.matches(OPTION) || node.querySelector(OPTION) !== null);
  const observer = new MutationObserver((records) => {
    if (records.some(({ addedNodes, removedNodes }) => [...addedNodes, ...removedNodes].some(holds))) changed();
  });
  observer.observe(list, { childList: true, subtree: true });
  return () => observer.disconnect();
}

/**
 * Inks the letters a search matches in an element of plain words: `length` letters from `at`, or none with `at` below
 * zero. An element holding other parts than marks, such as an icon, keeps them as they are.
 */
export function ink(text: HTMLElement, words: string, at: number, length: number): void {
  if ([...text.children].some((child) => child.localName !== 'mark')) return;
  if (at < 0 || length === 0) {
    if (text.firstElementChild) text.textContent = words;
    return;
  }
  const mark = document.createElement('mark');
  mark.textContent = words.slice(at, at + length);
  text.replaceChildren(words.slice(0, at), mark, words.slice(at + length));
}

/**
 * Marks the option the keys are on with `data-active`, which the stylesheet paints with the focus plate, and takes it
 * off any other: focus stays in the field, so the option cannot show focus itself. An option the pointer is on gets
 * only the gliding plate, so pass null for one put in hand by the pointer.
 */
export function markActive(list: HTMLElement, option: HTMLElement | null, t: Tracker): void {
  for (const other of list.querySelectorAll<HTMLElement>('[data-active]'))
    if (other !== option) t.attr(other, 'data-active', null);
  if (option) t.attr(option, 'data-active', '');
}

export interface Presenter {
  /** Shows the popup: under its anchor, or as a sheet from the bottom when it carries data-sheet. */
  show(): void;
  /** Hides it: a list leaves quicker than it came, a sheet slides away, keeping the speed of a throw. */
  hide(): Promise<void>;
  /** Stops it and gives back everything it changed on the popup and its anchor. */
  destroy(): void;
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
 * Shows and hides a select's popup. A list grows out of its anchor (the stylesheet's springs do the motion); where CSS
 * anchor positioning is missing, script places it under its anchor and keeps it there as the page scrolls or resizes.
 * A sheet slides up on a spring, follows a finger or the pointer dragging it down, resists being pulled up, brightens
 * the page as it goes, and a drag past a third of its height or a quick flick throws it away, which calls `dismiss`.
 * Everything it writes on the popup and the anchor goes back when it is destroyed.
 */
export function presenter(popup: HTMLElement, anchorOf: () => HTMLElement | null, dismiss: () => void): Presenter {
  const t = track();
  let size = 0;
  let turn = 0;
  let unshield: (() => void) | null = null;
  let untie: Disposer | null = null;
  let tied: HTMLElement | null = null;
  let unfollow: Disposer | null = null;
  const drag = new Spring(0, {
    onUpdate: (value) => {
      t.style(popup, '--cz-drag', `${value}px`);
      t.style(popup, '--cz-drag-progress', String(size > 0 ? Math.min(1, Math.max(0, value / size)) : 0));
    },
  });
  const sheet = (): boolean => popup.hasAttribute('data-sheet');
  const open = (): boolean => popup.matches(':popover-open');
  // Clears what script placement put on the popup; a sheet places itself.
  const unplace = (): void => {
    for (const property of ['min-width', 'position', 'margin', 'top', 'left']) t.style(popup, property, null);
  };
  // Without anchor positioning, the popup goes under its anchor by script, inside the viewport. What placeBelow
  // writes, follow() takes back once the popup has faded out.
  const place = (target: Element, floating: HTMLElement): void => {
    placeBelow(target, floating);
  };
  const unplaced = (): void => {
    unfollow?.();
    unfollow = null;
  };

  const show = (): void => {
    turn += 1;
    const target = anchorOf();
    if (target !== tied) {
      untie?.();
      untie = target ? anchor(target, popup) : null;
      tied = target;
    }
    if (sheet() || !target) unplace();
    else {
      t.style(popup, 'min-width', `${target.offsetWidth}px`);
      t.style(popup, '--cz-origin', origin(target, 300));
    }
    if (!open()) popup.showPopover();
    if (!sheet()) {
      unplaced();
      if (target) unfollow = follow(target, popup, place);
      return;
    }
    unplaced();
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
      unplaced();
      size = popup.offsetHeight;
      await drag.to(size + 8, SPRING.snappy).settled();
      // Opened again while it was on its way out, or undone.
      if (mine !== turn) return;
    }
    if (open()) popup.hidePopover();
    // Once the fade has begun, so a popup placed by script keeps its place until it has faded out.
    unplaced();
    t.attr(popup, 'data-dragging', null);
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
      // A mouse let go outside the sheet, which hears nothing of it there, holds nothing any more.
      if (event.buttons === 0) held = null;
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
        t.attr(popup, 'data-dragging', '');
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
    t.attr(popup, 'data-dragging', null);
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
      unplaced();
      untie?.();
      untie = null;
      tied = null;
      t();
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

/**
 * The ids of the labels that name a control (`<label for>` or around it), each given one if it has none: through `t`
 * when given, so the id goes again when the behaviour is undone.
 */
export function labelIds(control: HTMLButtonElement | HTMLInputElement, t?: Tracker): string[] {
  return [...(control.labels ?? [])].map((label) => {
    if (!label.id) {
      const id = uniqueId('cz-label');
      if (t) t.attr(label, 'id', id);
      else label.id = id;
    }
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
