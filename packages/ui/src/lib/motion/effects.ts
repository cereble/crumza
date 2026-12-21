import { animate, EASE_OUT } from './animate.ts';
import { calm, type Disposer, inBrowser, localeOf } from './env.ts';
import { SPRING, Spring, springEasing } from './spring.ts';

const separators = new Map<string, { readonly group: string; readonly decimal: string }>();

/**
 * Reads a number written for people in `locale` (the browser's by default, as `toLocaleString` writes it): group
 * separators dropped, the decimal mark understood, any unit around it ignored. A minus anywhere before the digits
 * makes it negative (`-$1,200.00`, `$-5`, `−3`), and so do brackets around it, as accounts write it (`($3.00)`). NaN
 * when there is none.
 */
export function readNumber(text: string, locale?: string): number {
  const key = locale ?? '';
  let marks = separators.get(key);
  if (!marks) {
    const parts = new Intl.NumberFormat(locale).formatToParts(-12345.6);
    marks = {
      group: parts.find((part) => part.type === 'group')?.value ?? ',',
      decimal: parts.find((part) => part.type === 'decimal')?.value ?? '.',
    };
    separators.set(key, marks);
  }
  const plain = text
    .replaceAll(marks.group, '')
    .replace(/\s/g, '')
    .replaceAll(marks.decimal, '.')
    .replace(/[\u2212\u2012\u2013\uFE63\uFF0D]/g, '-');
  const match = /\d+\.?\d*|\.\d+/.exec(plain);
  if (!match) return Number.NaN;
  const before = plain.slice(0, match.index);
  const after = plain.slice(match.index + match[0].length);
  const negative = before.includes('-') || (before.includes('(') && after.includes(')'));
  return (negative ? -1 : 1) * Number(match[0]);
}

// What each element is rolling now, so a new roll goes on from where that one was going.
const rolling = new WeakMap<HTMLElement, ChildNode>();

/**
 * Rolls the text of `element` to `value`: the old value slides out, the new one slides in from the side it came
 * from. Only the new value is read out. Resolves when the new value has landed. `data-value` keeps what it rolled to
 * last, so a page that writes the new value itself first still sees it roll from the old one.
 */
export async function roll(element: HTMLElement, value: string | number): Promise<void> {
  const next = String(value);
  const text = element.textContent ?? '';
  const last = element.dataset.value;
  const under = rolling.get(element);
  // Anything else the page wrote since the last roll is what people see, so the roll starts from that.
  const known = last !== undefined && (text === next || (under !== undefined && under === element.firstChild));
  const previous = known ? last : text;
  if (previous === next) return;
  element.dataset.value = next;
  if (calm(element)) {
    element.textContent = next;
    return;
  }
  const locale = localeOf(element);
  const to = readNumber(next, locale);
  const up = to >= readNumber(previous, locale) || Number.isNaN(to);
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
  rolling.set(element, digits);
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
  /** Formats each frame's value; the default rounds to a whole number, written in the page's language. */
  readonly format?: (value: number) => string;
  /**
   * Starting value. By default the count carries on from the number it last showed, or reads the number in the
   * element's text the first time. A count already on its way keeps its speed when `from` is where it is.
   */
  readonly from?: number;
}

interface Count {
  readonly spring: Spring;
  format: (value: number) => string;
  /** The latest call, the only one whose stop counts. */
  latest: number;
  stopping: boolean;
}

// One count per element: a new target turns the running count, keeping its speed, rather than starting a second
// count that fights the first. It stays after the count ends, holding the last number it showed.
const counts = new WeakMap<HTMLElement, Count>();
let calls = 0;

/**
 * Counts the number shown in `element` up or down to `to` on a spring. Calling it again before it lands turns the
 * same count toward the new number. Returns a function that stops it; a stop followed at once by a new count on the
 * same element, as a React effect's cleanup and rerun are, hands the count over without losing its speed.
 */
export function countTo(element: HTMLElement, to: number, options: CountOptions = {}): Disposer {
  const locale = localeOf(element);
  const whole = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  // A count that lands on zero from below writes 0, never -0.
  const format = options.format ?? ((value: number) => whole.format(Math.round(value) || 0));
  let count = counts.get(element);
  if (!count) {
    const start = options.from ?? (readNumber(element.textContent ?? '', locale) || 0);
    const made: Count = {
      spring: new Spring(start, {
        config: SPRING.smooth,
        element,
        onUpdate: (value) => {
          element.textContent = made.format(value);
        },
      }),
      format,
      latest: 0,
      stopping: false,
    };
    count = made;
    counts.set(element, count);
  }
  const { spring } = count;
  count.format = format;
  count.stopping = false;
  const mine = ++calls;
  count.latest = mine;
  if (options.from !== undefined && Math.abs(options.from - spring.value) > spring.precision) spring.jump(options.from);
  spring.precision = Math.max(0.001, Math.abs(to - spring.value) / 10_000);
  spring.to(to);
  const held = count;
  return () => {
    if (held.latest !== mine) return;
    held.stopping = true;
    queueMicrotask(() => {
      if (held.stopping && held.latest === mine) spring.stop();
    });
  };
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
 * never hovers, so it leaves the light alone. One listener for the whole page, throttled to animation frames. Its
 * disposer takes the light off every element it lit, putting back any --cz-mx and --cz-my they had.
 */
export function spotlight(selector: string, root?: Document | HTMLElement): Disposer {
  if (!inBrowser) return () => {};
  const target = root ?? document;
  let pending: { element: HTMLElement; x: number; y: number } | null = null;
  let frame = 0;
  // Each element lit, with what its two properties held before.
  const lit = new Map<HTMLElement, readonly [string, string]>();
  const flush = (): void => {
    frame = 0;
    if (!pending) return;
    const { element, x, y } = pending;
    pending = null;
    if (!lit.has(element)) {
      // Cards that have left the page need nothing put back, and are not held on to.
      for (const one of lit.keys()) if (!one.isConnected) lit.delete(one);
      lit.set(element, [element.style.getPropertyValue('--cz-mx'), element.style.getPropertyValue('--cz-my')]);
    }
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
    for (const [element, before] of lit) {
      before.forEach((value, i) => {
        const name = i === 0 ? '--cz-mx' : '--cz-my';
        if (value) element.style.setProperty(name, value);
        else element.style.removeProperty(name);
      });
      if (element.getAttribute('style') === '') element.removeAttribute('style');
    }
    lit.clear();
  };
}
