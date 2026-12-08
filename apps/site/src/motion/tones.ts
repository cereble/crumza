import { calm } from '../crumza/lib/motion/env';
import { Spring } from '../crumza/lib/motion/spring';

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

/** The tone planes fan apart as their band scrolls through, on a spring, and fold back as it leaves. */
export function tones(): void {
  const band = document.querySelector<HTMLElement>('.tones-band');
  const planes = [...document.querySelectorAll<HTMLElement>('.tone-plane')];
  if (!band || planes.length === 0) return;
  const paint = (fan: number): void => {
    for (const plane of planes) plane.style.setProperty('--fan', fan.toFixed(2));
  };
  const fan = new Spring(0, { config: { stiffness: 110, damping: 18 }, precision: 0.05, onUpdate: paint });
  const target = (): number => {
    const rect = band.getBoundingClientRect();
    const pinned = getComputedStyle(band).height !== 'auto' && band.offsetHeight > innerHeight * 1.3;
    const progress = pinned
      ? clamp(-rect.top / ((band.offsetHeight - innerHeight) * 0.6))
      : clamp((innerHeight - rect.top) / (innerHeight * 1.2));
    return Math.sin(progress * Math.PI * 0.85) * 92;
  };
  if (calm()) {
    paint(56);
    return;
  }
  fan.jump(target());
  addEventListener('scroll', () => fan.to(target()), { passive: true });
}
