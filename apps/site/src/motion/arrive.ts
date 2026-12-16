import { animate, byKeyboard, calm, SPRING, springEasing } from '../crumza/lib/motion';

/** Reveal only as a group enters the viewport. The resting state is always readable, even without script. */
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
  if (!window.scrollY && !location.hash) {
    document.querySelectorAll('.intro h1 > span, .intro p, .intro-actions, .story-head > *').forEach((part, i) => {
      enter(part, i * 50, 24);
    });
  }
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
  for (const part of document.querySelectorAll('.sample, .band > *, .principles > div, .story-row > *')) {
    if (part.getBoundingClientRect().top >= innerHeight) observer.observe(part);
  }
}
