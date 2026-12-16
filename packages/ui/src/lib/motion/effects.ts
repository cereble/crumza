import { animate, EASE_OUT } from './animate.ts';
import { calm, type Disposer, inBrowser } from './env.ts';
import { SPRING, Spring, springEasing } from './spring.ts';

/**
 * Rolls the text of `element` to `value`: the old value slides out, the new one slides in from the side it came
 * from. Only the new value is read out. Resolves when the new value has landed.
 */
export async function roll(element: HTMLElement, value: string | number): Promise<void> {
  const next = String(value);
  const previous = element.dataset.value ?? element.textContent ?? '';
  if (previous === next) return;
  element.dataset.value = next;
  if (calm(element)) {
    element.textContent = next;
    return;
  }
  const read = (text: string) => Number.parseFloat(text.replaceAll(',', ''));
  const up = read(next) >= read(previous) || Number.isNaN(read(next));
  const spring = springEasing(SPRING.snappy);
  const transitions: Promise<void>[] = [];
  const pair = (parent: HTMLElement, from: string, to: string, delay = 0): void => {
    const leaving = document.createElement('span');
    const arriving = document.createElement('span');
    leaving.textContent = from;
    leaving.setAttribute('aria-hidden', 'true');
    arriving.textContent = to;
    parent.append(leaving, arriving);
    leaving.animate(
      { translate: ['0 0', `0 ${up ? '-100%' : '100%'}`], opacity: [1, 0] },
      { duration: 190, easing: EASE_OUT, delay, fill: 'forwards' },
    );
    transitions.push(
      animate(
        arriving,
        { translate: [`0 ${up ? '100%' : '-100%'}`, '0 0'], opacity: [0, 1] },
        { ...spring, delay, fill: 'backwards' },
      ),
    );
  };
  // Keep thousands separators, decimal marks and unchanged columns fixed.
  // For changing widths or non-numeric labels travel as a single unit.
  const digits = document.createElement('span');
  element.classList.add('cz-roll');
  element.replaceChildren(digits);
  if (
    next.length > 1 &&
    next.length === previous.length &&
    /^[-+0-9,.]+$/.test(next) &&
    next.replace(/\d/g, '0') === previous.replace(/\d/g, '0')
  ) {
    digits.className = 'cz-digits';
    for (let i = 0; i < next.length; i++) {
      const digit = next.charAt(i);
      if (previous[i] === digit) {
        digits.append(digit);
        continue;
      }
      const column = document.createElement('span');
      column.className = 'cz-digit';
      digits.append(column);
      pair(column, previous.charAt(i), digit, Math.min(4, next.length - i - 1) * 16);
    }
  } else {
    digits.className = 'cz-roll';
    pair(digits, previous, next);
  }
  await Promise.all(transitions);
  // A newer roll may already have returned to the same value.
  if (element.firstChild === digits) element.replaceChildren(next);
}

export interface CountOptions {
  /** Formats each frame's value; the default rounds to a whole number. */
  readonly format?: (value: number) => string;
  /** Starting value; defaults to the number currently shown. */
  readonly from?: number;
}

/** Counts the number shown in `element` up or down to `to` on a spring. Returns a function that stops it. */
export function countTo(element: HTMLElement, to: number, options: CountOptions = {}): Disposer {
  const format = options.format ?? ((value: number) => Math.round(value).toLocaleString());
  const from = options.from ?? (Number.parseFloat((element.textContent ?? '').replace(/[^\d.-]/g, '')) || 0);
  const spring = new Spring(from, {
    config: SPRING.smooth,
    precision: Math.max(0.001, Math.abs(to - from) / 10_000),
    onUpdate: (value) => {
      element.textContent = format(value);
    },
  });
  spring.to(to);
  return () => spring.stop();
}

/** A short, damped shake for a value that cannot be taken. */
export function shake(element: Element): Promise<void> {
  return animate(
    element,
    {
      transform: [
        'translateX(0)',
        'translateX(-6px)',
        'translateX(5px)',
        'translateX(-3px)',
        'translateX(2px)',
        'translateX(0)',
      ],
    },
    { duration: 380, easing: 'ease-out' },
  );
}

/**
 * A soft light that follows a mouse or a pen over elements matching `selector`, through --cz-mx and --cz-my; a finger
 * never hovers, so it leaves the light alone. One listener for the whole page, throttled to animation frames.
 */
export function spotlight(selector: string, root?: Document | HTMLElement): Disposer {
  if (!inBrowser) return () => {};
  const target = root ?? document;
  let pending: { element: HTMLElement; x: number; y: number } | null = null;
  let frame = 0;
  const flush = (): void => {
    frame = 0;
    if (!pending) return;
    const { element, x, y } = pending;
    pending = null;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--cz-mx', `${x - rect.left}px`);
    element.style.setProperty('--cz-my', `${y - rect.top}px`);
  };
  const controller = new AbortController();
  target.addEventListener(
    'pointermove',
    (event) => {
      const { target, clientX, clientY, pointerType } = event as PointerEvent;
      if (pointerType === 'touch') return;
      const element = target instanceof Element ? target.closest(selector) : null;
      if (!(element instanceof HTMLElement)) return;
      pending = { element, x: clientX, y: clientY };
      frame ||= requestAnimationFrame(flush);
    },
    { passive: true, signal: controller.signal },
  );
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
  };
}
