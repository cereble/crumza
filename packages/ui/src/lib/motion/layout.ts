import { animate, cancelAnimations, EASE_IN, EASE_IN_OUT, EASE_OUT } from './animate.ts';
import { byKeyboard, calm } from './env.ts';
import { SPRING, springEasing } from './spring.ts';

interface Extent {
  readonly height: string;
  readonly paddingTop: string;
  readonly paddingBottom: string;
}

const NOTHING: Extent = { height: '0px', paddingTop: '0px', paddingBottom: '0px' };

// The computed height follows the element's own box-sizing, so animating it next to the padding lands exactly on
// the size the element has at rest.
function extent(element: HTMLElement): Extent {
  const { height, paddingTop, paddingBottom } = getComputedStyle(element);
  return { height, paddingTop, paddingBottom };
}

/**
 * Opens an element on a spring, padding included: from nothing, or from the size a collapse or an earlier expand
 * cut short had reached, so taking a close back never snaps.
 */
export async function expand(element: HTMLElement): Promise<void> {
  // Read before the leftovers are cleared: while they run, the computed style is the painted frame. A collapse that
  // has finished leaves it at nothing, where a fresh open starts anyway.
  const moving = element.getAnimations().some((animation) => animation.playState === 'running');
  const painted = getComputedStyle(element);
  const from = moving
    ? {
        ...extent(element),
        opacity: painted.opacity,
        translate: painted.translate === 'none' ? '0 0' : painted.translate,
      }
    : { ...NOTHING, opacity: '0', translate: '0 -4px' };
  cancelAnimations(element);
  if (calm(element)) return;
  const full = extent(element);
  element.style.overflow = 'hidden';
  await Promise.all([
    animate(
      element,
      [{ height: from.height, paddingTop: from.paddingTop, paddingBottom: from.paddingBottom }, { ...full }],
      springEasing(SPRING.smooth),
    ),
    animate(
      element,
      { opacity: [from.opacity, '1'], translate: [from.translate, '0 0'] },
      { duration: 260, easing: EASE_OUT },
    ),
  ]);
  // A collapse that cut this short keeps the overflow hidden it needs.
  if (element.getAnimations().length === 0) element.style.removeProperty('overflow');
}

/**
 * Closes an element to nothing, quicker than it opened. It stays closed until the caller hides or removes it;
 * the next `expand` clears it.
 */
export async function collapse(element: HTMLElement): Promise<void> {
  if (calm(element)) return;
  const full = extent(element);
  // An opening still under way stops where it is, and the close starts from the size it had reached.
  cancelAnimations(element);
  element.style.overflow = 'hidden';
  await Promise.all([
    animate(element, [{ ...full }, { ...NOTHING }], { duration: 220, easing: EASE_IN_OUT, fill: 'forwards' }),
    animate(element, { opacity: [1, 0] }, { duration: 140, easing: EASE_IN, fill: 'forwards' }),
  ]);
}

// Own only the translation we installed. A second reorder starts at the
// painted position, even if the previous sort has yet to settle.
const moves = new WeakMap<HTMLElement, Animation>();

/** Reorders rows or tiles, keeping their painted positions through an interruption. */
export async function reorder(items: readonly HTMLElement[], change: () => void): Promise<void> {
  const before = items.map((item) => item.getBoundingClientRect());
  for (const item of items) moves.get(item)?.cancel();
  change();
  if (byKeyboard()) return;
  const after = items.map((item) => item.getBoundingClientRect());
  await Promise.all(
    items.map((item, i) => {
      const a = before[i],
        b = after[i];
      if (!a || !b || !a.width || !b.width || calm(item)) return undefined;
      const dx = a.left - b.left,
        dy = a.top - b.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return undefined;
      const animation = item.animate({ translate: [`${dx}px ${dy}px`, '0 0'] }, springEasing(SPRING.smooth));
      moves.set(item, animation);
      const clean = () => {
        if (moves.get(item) === animation) moves.delete(item);
      };
      return animation.finished.then(clean, clean);
    }),
  );
}

// Own only the width animation we started, so a second resize measures the size the content asks for.
const widths = new WeakMap<HTMLElement, Animation>();

// The computed width follows the element's own box-sizing, so animating it lands on the size the element has at rest,
// padding or not; an inline element has none to animate.
const widthOf = (element: HTMLElement): number => Number.parseFloat(getComputedStyle(element).width);

/**
 * Runs `change`, which changes an element's content, and springs its width from the old size to the new one. A
 * resize during another starts from the width painted at that moment. Resolves when the width has settled.
 */
export async function resize(element: HTMLElement, change: () => void): Promise<void> {
  const from = widthOf(element);
  widths.get(element)?.cancel();
  change();
  const to = widthOf(element);
  if (!Number.isFinite(from) || !Number.isFinite(to) || Math.abs(from - to) < 1 || calm(element)) return;
  const animation = element.animate({ width: [`${from}px`, `${to}px`] }, springEasing(SPRING.snappy));
  widths.set(element, animation);
  const clean = (): void => {
    if (widths.get(element) === animation) widths.delete(element);
  };
  await animation.finished.then(clean, clean);
}
