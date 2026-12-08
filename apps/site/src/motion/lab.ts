import { calm } from '../crumza/lib/motion/env';
import { SPRING, Spring, type SpringName } from '../crumza/lib/motion/spring';

const WINDOW = 1.8;

/**
 * The spring lab. Each plate sits on one of Crumza's springs: throw it and it travels and comes home; drag it, let go
 * mid-flight, and the spring takes the speed of your hand. The graph beside it draws the motion as it happens.
 */
export function lab(): void {
  const rows = [...document.querySelectorAll<HTMLElement>('[data-spring]')];
  for (const row of rows) {
    const name = row.dataset.spring as SpringName;
    const plate = row.querySelector<HTMLButtonElement>('.lab-plate');
    const track = row.querySelector<HTMLElement>('.lab-track');
    const trace = row.querySelector<SVGPolylineElement>('.lab-trace');
    if (!plate || !track || !trace || !SPRING[name]) continue;

    const room = (): number => track.clientWidth - plate.offsetWidth - 12;
    let samples: [time: number, x: number][] = [];
    let start = 0;
    const draw = (): void => {
      const span = Math.max(1, room());
      trace.setAttribute(
        'points',
        samples
          .map(([time, x]) => `${((time / WINDOW) * 120).toFixed(1)},${(40 - (x / span) * 34).toFixed(1)}`)
          .join(' '),
      );
    };
    const record = (x: number): void => {
      const time = (performance.now() - start) / 1000;
      if (time > WINDOW) return;
      samples.push([time, x]);
      draw();
    };
    const spring = new Spring(0, {
      config: SPRING[name],
      precision: 0.3,
      onUpdate: (x) => {
        plate.style.setProperty('--x', `${x}px`);
        record(x);
      },
    });
    const begin = (): void => {
      samples = [];
      start = performance.now();
    };

    let back = 0;
    plate.addEventListener('click', () => {
      if (plate.dataset.dragged) {
        delete plate.dataset.dragged;
        return;
      }
      window.clearTimeout(back);
      begin();
      if (calm()) return;
      spring.to(room());
      back = window.setTimeout(() => spring.to(0), 650);
    });

    // Dragging: the plate follows the finger; on release it springs home with the hand's speed.
    let origin = 0;
    let last = { x: 0, t: 0 };
    let speed = 0;
    plate.addEventListener('pointerdown', (event) => {
      window.clearTimeout(back);
      plate.setPointerCapture(event.pointerId);
      plate.dataset.held = '';
      origin = event.clientX - spring.value;
      last = { x: event.clientX, t: performance.now() };
      speed = 0;
      begin();
    });
    plate.addEventListener('pointermove', (event) => {
      if (!plate.hasPointerCapture(event.pointerId)) return;
      const now = performance.now();
      speed = ((event.clientX - last.x) / Math.max(1, now - last.t)) * 1000;
      last = { x: event.clientX, t: now };
      const x = Math.min(room(), Math.max(0, event.clientX - origin));
      if (Math.abs(x - spring.value) > 3) plate.dataset.dragged = '';
      spring.jump(x);
    });
    const release = (event: PointerEvent): void => {
      if (!plate.hasPointerCapture(event.pointerId)) return;
      plate.releasePointerCapture(event.pointerId);
      delete plate.dataset.held;
      begin();
      spring.velocity = speed;
      spring.to(0);
    };
    plate.addEventListener('pointerup', release);
    plate.addEventListener('pointercancel', release);
  }

  // The first time the lab is seen, every plate is thrown once, one after another, so the four curves draw side by side.
  const lab = document.querySelector('[data-lab]');
  if (!lab || calm()) return;
  new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      rows.forEach((row, i) => {
        window.setTimeout(() => row.querySelector<HTMLButtonElement>('.lab-plate')?.click(), 300 + i * 260);
      });
    },
    { threshold: 0.6 },
  ).observe(lab);
}
