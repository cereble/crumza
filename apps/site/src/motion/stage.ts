import { calm } from '../crumza/lib/motion/env';
import { Spring } from '../crumza/lib/motion/spring';

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * The hero's live interface. It arrives in layers, lifted apart and tilted like an exploded drawing, leans after the
 * pointer, and settles flat into one working screen as the page scrolls. Every value runs on a spring, so a fast
 * scroll or a quick hand never jumps.
 */
export function stage(): void {
  const hero = document.querySelector<HTMLElement>('.hero');
  const scene = document.querySelector<HTMLElement>('[data-scene]');
  if (!hero || !scene) return;
  const layers = [...scene.querySelectorAll<HTMLElement>('.stage-layer')];

  const settle = new Spring(0, { config: { stiffness: 120, damping: 20 }, precision: 0.0005, onUpdate: paint });
  const leanX = new Spring(0, { config: { stiffness: 90, damping: 14 }, precision: 0.01, onUpdate: paint });
  const leanY = new Spring(0, { config: { stiffness: 90, damping: 14 }, precision: 0.01, onUpdate: paint });

  function paint(): void {
    const open = 1 - settle.value;
    scene?.style.setProperty('--rx', `${(46 + leanX.value) * open}deg`);
    scene?.style.setProperty('--rz', `${-30 * open}deg`);
    scene?.style.setProperty('--ry', `${leanY.value * open}deg`);
    scene?.style.setProperty('--lift', String(open));
    scene?.style.setProperty('--scale', String(0.84 + 0.16 * settle.value));
  }

  // How far the hero has scrolled through its pinned stretch; on narrow screens, where it does not pin, how far the
  // stage has risen up the window.
  const target = (): number => {
    if (getComputedStyle(hero).position !== 'static' && hero.offsetHeight > innerHeight * 1.2) {
      const travel = hero.offsetHeight - innerHeight;
      return clamp(-hero.getBoundingClientRect().top / (travel * 0.7));
    }
    const rect = scene.getBoundingClientRect();
    return clamp((innerHeight * 0.85 - (rect.top + rect.height / 2)) / (innerHeight * 0.5));
  };

  if (calm()) {
    settle.jump(1);
    return;
  }
  settle.jump(target());
  paint();
  addEventListener('scroll', () => settle.to(target()), { passive: true });
  addEventListener('resize', () => settle.to(target()), { passive: true });
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    leanX.to((event.clientY / innerHeight - 0.5) * -14);
    leanY.to((event.clientX / innerWidth - 0.5) * 16);
  });
  hero.addEventListener('pointerleave', () => {
    leanX.to(0);
    leanY.to(0);
  });

  // The layers rise into their places one after another as the page opens.
  layers.forEach((layer, i) => {
    layer.animate(
      { opacity: [0, 1], translate: ['0 0 -260px', '0 0 0'] },
      { duration: 1100, delay: 120 + i * 140, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
    );
  });
}
