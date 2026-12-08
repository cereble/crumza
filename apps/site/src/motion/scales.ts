import { calm } from '../crumza/lib/motion/env';
import { SPRING, springEasing } from '../crumza/lib/motion/spring';
import { BRAND_EVENT } from './brand';

/**
 * The scale wall ripples when a new colour starts to sweep in: a wave runs across the steps from the first to the
 * last, each step sinking and springing back as its colour turns.
 */
export function scales(): void {
  const wall = document.querySelector<HTMLElement>('[data-scales]');
  if (!wall) return;
  const rows = [...wall.querySelectorAll<HTMLElement>('.scale-row')].map((row) => [
    ...row.querySelectorAll<HTMLElement>('.scale-step'),
  ]);
  const { easing, duration } = springEasing(SPRING.lively);
  let last = 0;
  const wave = (): void => {
    const now = performance.now();
    if (calm() || now - last < 700) return;
    last = now;
    rows.forEach((steps, row) => {
      steps.forEach((step, column) => {
        step.animate(
          { scale: [1, 0.7, 1], translate: ['0 0', '0 -8px', '0 0'] },
          { duration: duration + 240, delay: row * 34 + column * 26, easing },
        );
      });
    });
  };
  // A sweep starts with an unsettled change; a drag on the strip ends with a settled one.
  let sweeping = false;
  document.documentElement.addEventListener(BRAND_EVENT, (event) => {
    const { settled } = (event as CustomEvent<{ settled: boolean }>).detail;
    if (!sweeping) wave();
    sweeping = !settled;
  });
}
