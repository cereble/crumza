import { animate, byKeyboard, calm, SPRING, springEasing } from '../crumza/lib/motion';

/**
 * Groups below the fold rise into place as they scroll in. Anything on screen when the script runs, the headline and
 * the introduction included, was painted before it and is left alone, so nothing a visitor has seen fades out and back.
 */
export function arrive(): void {
  if (calm()) return;
  const enter = (part: Element, delay: number, distance: number) => {
    if (byKeyboard()) return;
    void animate(
      part,
      { opacity: [0, 1], translate: [`0 ${distance}px`, '0 0'] },
      {
        ...springEasing(SPRING.smooth),
        delay,
        fill: 'backwards',
      },
    );
  };
  const observer = new IntersectionObserver(
    (entries) => {
      let i = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top < 0) continue;
        enter(entry.target, Math.min(i++, 3) * 48, 20);
      }
    },
    { rootMargin: '0px 0px 12px' },
  );
  for (const part of document.querySelectorAll(
    '.sample, .band > *, .principles > div, .story-row > *, .show-app > *',
  )) {
    if (part.getBoundingClientRect().top >= innerHeight) observer.observe(part);
  }
}
