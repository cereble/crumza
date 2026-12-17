import { byKeyboard, calm, SPRING, Spring } from '../crumza/lib/motion';
import { type Pose, sculpture } from './sculpture';

/** Off-screen and paused scenes have no animation loop. A drag displaces the
 * resting pose, with the hand's release velocity carried into the spring. */
export function instrument(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-sculpture]');
  const controls = document.querySelector<HTMLElement>('[data-instrument]');
  const play = controls?.querySelector<HTMLButtonElement>('[data-play]');
  if (!canvas || !controls || !play) return;
  let draw = sculpture(canvas);
  if (!draw) return;
  const pose: Pose = { wave: 0, stack: 0, phase: 3.16, yaw: 0, pitch: 0, hex: '#304bff' };
  const root = document.documentElement;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true,
    paused = false,
    frame = 0,
    last = 0,
    dragging = false;
  const running = () => !paused && !calm(canvas) && !dragging;
  const paint = (now: number): void => {
    frame = 0;
    if (!visible || document.hidden || !draw) {
      last = 0;
      return;
    }
    const active = running();
    if (active && last) pose.phase += Math.min(50, now - last) * 0.00034;
    last = active ? now : 0;
    draw(pose);
    if (active) frame = requestAnimationFrame(paint);
  };
  const schedule = (): void => {
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const spring = (name: 'yaw' | 'pitch' | 'wave' | 'stack') =>
    new Spring(0, {
      precision: 0.0004,
      config: name === 'wave' || name === 'stack' ? SPRING.smooth : { stiffness: 94, damping: 12 },
      onUpdate: (value) => {
        pose[name] = value;
        schedule();
      },
    });
  const yaw = spring('yaw'),
    pitch = spring('pitch'),
    wave = spring('wave'),
    stack = spring('stack');
  const sync = (): void => {
    pose.hex = getComputedStyle(root).getPropertyValue('--cz-brand-primary').trim();
    if (pose.hex === '#171717') pose.hex = '#585960';
    play.hidden = calm(canvas);
    if (play.hidden) canvas.removeAttribute('title');
    else canvas.title = 'Drag to rotate';
    play.setAttribute('aria-label', paused ? 'Play motion' : 'Pause motion');
    play.toggleAttribute('data-paused', paused);
    if (calm(canvas)) for (const s of [wave, stack, yaw, pitch]) s.jump(s.target);
    schedule();
  };
  const fit = (): void => {
    const dpr = Math.min(2, devicePixelRatio);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    schedule();
  };
  new ResizeObserver(fit).observe(canvas);
  // The opaque sticky header hides the last part of the canvas as the playground comes into view.
  const bar = document.querySelector('.site-bar');
  let viewport: IntersectionObserver | undefined;
  const observeCanvas = () => {
    viewport?.disconnect();
    viewport = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.intersectionRect.height;
        schedule();
      },
      { rootMargin: `-${bar?.clientHeight ?? 0}px 0px 0px` },
    );
    viewport.observe(canvas);
  };
  if (bar) new ResizeObserver(observeCanvas).observe(bar);
  else observeCanvas();
  new MutationObserver(sync).observe(root, { attributeFilter: ['data-look-name', 'data-motion', 'data-mode'] });
  document.addEventListener('visibilitychange', schedule);
  media.addEventListener('change', sync);
  play.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  controls.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    const move = byKeyboard() || calm(canvas) ? 'jump' : 'to';
    wave[move](Number(event.target.value === 'wave'));
    stack[move](Number(event.target.value === 'stack'));
  });
  let x = 0,
    y = 0,
    start = 0;
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || dragging || calm(canvas)) return;
    canvas.setPointerCapture(event.pointerId);
    dragging = true;
    yaw.stop();
    pitch.stop();
    x = event.clientX;
    y = event.clientY;
    start = event.timeStamp;
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging || !canvas.hasPointerCapture(event.pointerId)) return;
    const factor = 3 / canvas.clientWidth;
    const dx = (x - event.clientX) * factor,
      dy = (event.clientY - y) * factor;
    const dt = Math.max(8, event.timeStamp - start) / 1000;
    yaw.jump(yaw.value + dx).velocity = Math.max(-5, Math.min(5, dx / dt));
    pitch.jump(Math.max(-0.55, Math.min(0.55, pitch.value + dy))).velocity = Math.max(-4, Math.min(4, dy / dt));
    x = event.clientX;
    y = event.clientY;
    start = event.timeStamp;
  });
  canvas.addEventListener('lostpointercapture', (event) => {
    dragging = false;
    if (event.timeStamp - start > 70) yaw.velocity = pitch.velocity = 0;
    yaw.to(0);
    pitch.to(0);
    schedule();
  });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    draw = null;
    canvas.hidden = controls.hidden = true;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    draw = sculpture(canvas);
    if (draw) {
      canvas.hidden = controls.hidden = false;
      fit();
    }
  });
  canvas.hidden = controls.hidden = false;
  fit();
  if (!calm(canvas)) {
    yaw.jump(-0.32).to(0);
    pitch.jump(0.14).to(0);
  }
  sync();
}
