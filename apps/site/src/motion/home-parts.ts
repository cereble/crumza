import { setButtonState } from '../crumza/components/button';
import { wantsSheet } from '../crumza/components/select-popup';
import { toaster } from '../crumza/components/toaster';
import {
  animate,
  byKeyboard,
  calm,
  cancelAnimations,
  countTo,
  type Disposer,
  roll,
  SPRING,
  Spring,
  springEasing,
} from '../crumza/lib/motion';

/** How often the stage plays a part, and how long it waits once a visitor has left it, in milliseconds. */
const BEAT = 1600;
const RESUME = 4000;
/** How long the stage waits once it has come into view, so the stat's own count goes first. */
const ARRIVE = 900;

/** One tile's signature action. It may hand back a function that ends it at once and closes what it opened. */
type Play = () => Disposer | undefined;

/** The one after the first that `current` picks, round to the first again. */
const after = <T>(list: readonly T[], current: (item: T) => boolean): T | undefined =>
  list[(list.findIndex(current) + 1) % Math.max(1, list.length)];

const chosen = (element: Element): boolean => element.getAttribute('aria-selected') === 'true';

/** A control is pressed as a hand presses it, through its own click, so its own behaviour and motion run. */
const press = (control: HTMLElement | null | undefined): undefined => {
  control?.click();
  return undefined;
};

/**
 * The select opens, its plate glides to the next option, and that option is chosen, as a pointer would do it. The
 * select hands focus to its button as it opens and closes, which the stage must never take from a visitor, so for
 * this one turn the button's focus does nothing. On a phone the list would come up as a sheet over the page, so the
 * select sits that turn out, as it does while a visitor has it open.
 */
function playSelect(root: HTMLElement): Play {
  const trigger = root.querySelector<HTMLButtonElement>('.cz-select-trigger');
  const open = (): boolean => trigger?.getAttribute('aria-expanded') === 'true';
  return () => {
    if (!trigger || open() || wantsSheet()) return undefined;
    const timers: number[] = [];
    const end = (): void => {
      for (const timer of timers) window.clearTimeout(timer);
      removeEventListener('scroll', end);
      if (open()) trigger.click();
      Reflect.deleteProperty(trigger, 'focus');
    };
    trigger.focus = () => {};
    trigger.click();
    if (!open()) {
      end();
      return undefined;
    }
    const options = [...root.querySelectorAll<HTMLElement>('[role="option"]')];
    const next = after(options, chosen);
    timers.push(
      window.setTimeout(
        () => next?.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse' })),
        420,
      ),
      window.setTimeout(() => {
        next?.click();
        end();
      }, 900),
    );
    // A list placed by script stays where it opened; a page that scrolls closes it rather than leave it behind.
    addEventListener('scroll', end, { passive: true, once: true });
    return end;
  };
}

/** The slider is taken and moved as a hand moves it, on a spring: every step is the input's own `input` event. */
function playSlider(wrap: HTMLElement): Play {
  const input = wrap.querySelector<HTMLInputElement>('input[type="range"]');
  // Where it is taken, in turn: right of the label, so the value never covers it.
  const stops = [36, 84, 52, 70];
  let turn = 0;
  let resting = 0;
  return () => {
    if (!input) return undefined;
    const target = stops[turn++ % stops.length] ?? 50;
    window.clearTimeout(resting);
    // Held, the thumb grows and the value rises above it, as the slider shows it under a finger.
    wrap.dataset.pressed = '';
    wrap.dataset.active = '';
    const write = (value: number): void => {
      const next = String(Math.round(value));
      if (next === input.value) return;
      input.value = next;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const hand = new Spring(Number(input.value), { config: SPRING.smooth, onUpdate: write });
    let held = true;
    const end = (): void => {
      if (!held) return;
      held = false;
      hand.stop();
      delete wrap.dataset.pressed;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      resting = window.setTimeout(() => delete wrap.dataset.active, 600);
    };
    void hand.to(target).settled().then(end);
    return end;
  };
}

/** The month's number counts on to the next, and its change turns to say which way it went and whether that is good. */
function playStat(root: HTMLElement): Play {
  const value = root.querySelector<HTMLElement>('.cz-stat-value');
  const delta = root.querySelector<HTMLElement>('.cz-stat-delta');
  const words = delta ? [...delta.childNodes].find((node) => node.nodeType === Node.TEXT_NODE) : undefined;
  const prefix = value?.dataset.prefix ?? '';
  const suffix = value?.dataset.suffix ?? '';
  const format = (n: number): string =>
    `${prefix}${Math.round(n).toLocaleString(document.documentElement.lang)}${suffix}`;
  const months = [51_384, 49_920, 53_105, 48_210];
  let turn = 0;
  let counting: Disposer = () => {};
  return () => {
    if (!value) return undefined;
    const from = Number.parseFloat(value.dataset.value ?? '');
    const to = months[turn++ % months.length] ?? from;
    value.dataset.value = String(to);
    counting();
    counting = countTo(value, to, { format });
    if (delta && words && from > 0) {
      const up = to >= from;
      words.textContent = `${((Math.abs(to - from) / from) * 100).toFixed(1)}%`;
      delta.dataset.tone = up ? 'success' : 'danger';
      if (up) delete delta.dataset.trend;
      else delta.dataset.trend = 'down';
    }
    return undefined;
  };
}

/** The upload moves on, turns to done at the end, and starts again; the number above it rolls with it. */
function playProgress(root: HTMLElement): Play {
  const bar = root.querySelector<HTMLElement>('.cz-progress');
  const percent = root.querySelector<HTMLElement>('[data-parts-percent]');
  const steps = [72, 100, 16, 48, 100, 40];
  let turn = 0;
  return () => {
    if (!bar) return undefined;
    const value = steps[turn++ % steps.length] ?? 0;
    bar.style.setProperty('--cz-value', String(value / 100));
    bar.setAttribute('aria-valuenow', String(value));
    bar.toggleAttribute('data-done', value === 100);
    if (percent) void roll(percent, String(value));
    return undefined;
  };
}

/**
 * Saves: busy, then done with a check, then ready again, as the button docs show it. In plain HTML the words change by
 * hand, and the width springs between them as the React button's does.
 */
function saving(button: HTMLButtonElement): () => void {
  const label = button.querySelector('.cz-button-label');
  const words = label ? [...label.childNodes].find((node) => node.nodeType === Node.TEXT_NODE) : undefined;
  const idle = words?.textContent ?? '';
  const show = (state: 'busy' | 'done' | null, text: string): void => {
    cancelAnimations(button);
    const from = button.offsetWidth;
    setButtonState(button, state);
    if (words) words.textContent = text;
    const to = button.offsetWidth;
    if (Math.abs(from - to) >= 1)
      void animate(button, { width: [`${from}px`, `${to}px`] }, springEasing(SPRING.snappy));
  };
  return () => {
    if (button.dataset.state) return;
    show('busy', idle);
    window.setTimeout(() => show('done', 'Saved'), 1100);
    window.setTimeout(() => show(null, idle), 2500);
  };
}

/**
 * The components chapter: a bento of live components. While the stage is in view and nobody is using it, it plays one
 * tile's signature action each beat, in turn, through the components' own controls and the kit's exported functions,
 * so their own motion plays. A pointer or keyboard focus in the stage hands it over; the stage takes up again a few
 * seconds after they leave. It never moves focus or scrolls, ends what it opened before the next beat, rests off
 * screen and in a hidden tab, and does not play at all when motion is reduced.
 */
export function partsStage(): void {
  const stage = document.querySelector<HTMLElement>('[data-parts-stage]');
  if (!stage) return;
  const tile = (name: string): HTMLElement | null => stage.querySelector(`[data-tile="${name}"]`);

  // The toast tile keeps its own toaster, so its toasts rise inside the tile rather than in the page's corner. The
  // list is made here, after the site's own script has found the page's toaster.
  const toastTile = tile('toast');
  const toastButton = toastTile?.querySelector<HTMLButtonElement>('[data-parts-toast]');
  const list = document.createElement('ol');
  list.className = 'cz-toaster';
  toastTile?.append(list);
  const toasts = toaster(list);
  toastButton?.addEventListener('click', () => toasts.add(toastButton.dataset.partsToast ?? ''));

  const saveButton = tile('button')?.querySelector<HTMLButtonElement>('.cz-button');
  const save = saveButton ? saving(saveButton) : undefined;
  saveButton?.addEventListener('click', () => save?.());

  const part = <T extends Element>(name: string, selector: string): T | null =>
    tile(name)?.querySelector<T>(selector) ?? null;
  const chips = [...(tile('chips')?.querySelectorAll<HTMLElement>('.cz-chip') ?? [])];
  // Never all three on at once, so the row keeps to one line: on, off and on again, a different chip each time.
  const chipTurns = [1, 0, 2];
  let chipTurn = 0;
  const selectRoot = part<HTMLElement>('select', '.cz-select');
  const sliderWrap = part<HTMLElement>('slider', '.cz-slider-wrap');
  const statRoot = part<HTMLElement>('stat', '.cz-stat');
  const progressRoot = tile('progress');
  const plays: Record<string, Play> = {
    stat: statRoot ? playStat(statRoot) : () => undefined,
    tabs: () => {
      const tabs = [...(tile('tabs')?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])];
      return press(after(tabs, chosen));
    },
    select: selectRoot ? playSelect(selectRoot) : () => undefined,
    segmented: () => {
      const radios = [...(tile('segmented')?.querySelectorAll<HTMLInputElement>('input[type="radio"]') ?? [])];
      return press(after(radios, (radio) => radio.checked));
    },
    switch: () => press(part<HTMLElement>('switch', 'input')),
    chips: () => press(chips[chipTurns[chipTurn++ % chipTurns.length] ?? 0]),
    slider: sliderWrap ? playSlider(sliderWrap) : () => undefined,
    // Two toasts, the button's own a moment after the one before, so the first tucks behind as the second rises. The
    // first stays a little longer, so it comes forward again when the second has gone.
    toast: () => {
      const earlier = toastButton?.dataset.partsEarlier;
      if (!earlier) return press(toastButton);
      toasts.add(earlier, { duration: 6400 });
      const next = window.setTimeout(() => press(toastButton), 700);
      return () => window.clearTimeout(next);
    },
    checkbox: () => press(part<HTMLElement>('checkbox', 'input')),
    button: () => {
      save?.();
      return undefined;
    },
    progress: progressRoot ? playProgress(progressRoot) : () => undefined,
  };
  // The tiles in the order they read; the stat counts up on its own as it arrives, so the turns start after it.
  const order = [...stage.querySelectorAll<HTMLElement>('[data-tile]')];
  let turn = 1;

  let inView = false;
  let pointer = false;
  let focused = false;
  let waiting = 0;
  let beat = 0;
  let ending: Disposer | undefined;

  const free = (): boolean => inView && !pointer && !focused && waiting === 0 && !document.hidden && !calm(stage);
  const stop = (): void => {
    window.clearTimeout(beat);
    beat = 0;
    ending?.();
    ending = undefined;
  };
  // A tile counts as on screen when most of it is, so on a phone the stage plays the tiles a visitor can see.
  const onScreen = (element: Element): boolean => {
    const box = element.getBoundingClientRect();
    const seen = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
    return seen >= Math.min(box.height, innerHeight) * 0.6;
  };
  const step = (): void => {
    beat = 0;
    if (!free()) return;
    ending?.();
    ending = undefined;
    // Over an open dialog the page is not the visitor's to watch, and a toast would follow into the dialog.
    if (!document.querySelector('dialog:modal')) {
      for (let tried = 0; tried < order.length; tried++) {
        const element = order[turn % order.length];
        turn += 1;
        const play = element ? plays[element.dataset.tile ?? ''] : undefined;
        if (!element || !play || !onScreen(element)) continue;
        // The kit lands a change at once after a key press, as keyboard changes should. The stage is not a key: when
        // the last input was one, such as a page scrolled with the space bar, the input tracker hears a pointer again.
        if (byKeyboard()) dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse' }));
        ending = play();
        break;
      }
    }
    beat = window.setTimeout(step, BEAT);
  };
  const update = (delay = BEAT): void => {
    // The director's toasts are for the eyes; a visitor's own are read out, as on any page.
    list.setAttribute('aria-live', pointer || focused ? 'polite' : 'off');
    if (!free()) stop();
    else if (beat === 0) beat = window.setTimeout(step, delay);
  };
  const rest = (): void => {
    window.clearTimeout(waiting);
    waiting = window.setTimeout(() => {
      waiting = 0;
      update(0);
    }, RESUME);
    update();
  };

  // A visitor takes the stage over by moving a pointer in it or pressing in it. The page scrolling under a resting
  // mouse sends the stage enter events, and Safari a move as well, though the mouse is still; so a move counts only
  // where the pointer has really moved in the window, and a stage that scrolls in under a resting mouse keeps playing.
  let x = Number.NaN;
  let y = Number.NaN;
  addEventListener(
    'pointermove',
    (event) => {
      if (!event.isTrusted) return;
      const moved = event.clientX !== x || event.clientY !== y;
      x = event.clientX;
      y = event.clientY;
      if (!moved || pointer || !(event.target instanceof Node) || !stage.contains(event.target)) return;
      pointer = true;
      update();
    },
    { capture: true, passive: true },
  );
  // A finger that only scrolled the page past the stage hands it straight back; a tap waits, as a pointer does.
  let panned = false;
  stage.addEventListener('pointerdown', (event) => {
    if (!event.isTrusted) return;
    panned = false;
    pointer = true;
    update();
  });
  stage.addEventListener('pointercancel', (event) => {
    if (event.isTrusted && event.pointerType === 'touch') panned = true;
  });
  stage.addEventListener('pointerleave', (event) => {
    if (!event.isTrusted || !pointer) return;
    pointer = false;
    if (panned) update();
    else rest();
  });
  // Focus a keyboard, a screen reader or a switch brings in hands the stage over; focus a click leaves behind does not,
  // or the stage would wait until the next click somewhere else.
  stage.addEventListener('focusin', (event) => {
    focused = event.target instanceof Element && event.target.matches(':focus-visible');
    update();
  });
  stage.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && stage.contains(event.relatedTarget)) return;
    if (!focused) return;
    focused = false;
    rest();
  });

  const view = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      // At least 40 per cent in view, or, for a stage taller than the window, 40 per cent of the window.
      const height = Math.min(entry.boundingClientRect.height, entry.rootBounds?.height ?? innerHeight);
      inView = entry.isIntersecting && entry.intersectionRect.height >= height * 0.4;
      update(ARRIVE);
    },
    { threshold: Array.from({ length: 11 }, (_, i) => i / 10) },
  );
  view.observe(stage);
  document.addEventListener('visibilitychange', () => update(ARRIVE));
  // Reduced motion, from the system or the page's own setting, stops it; lifting it lets it play again.
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => update(ARRIVE));
  new MutationObserver(() => update(ARRIVE)).observe(document.documentElement, {
    attributeFilter: ['data-motion'],
  });
}
