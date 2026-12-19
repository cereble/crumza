import { play, stop } from '../crumza/icons/icon';
import { byKeyboard, calm, countTo, SPRING, Spring } from '../crumza/lib/motion';
import { ensureMotionSheet } from '../icon-motion';

/** How far a pointer's ripple reaches, in pixels; a tap reaches further, since one touch stands for a pass. */
const REACH = 120;
const TAP_REACH = 200;
/** How fast a ripple or the entrance wave travels, in pixels a millisecond. */
const SPREAD = 0.5;
const WAVE = 0.7;

interface Cell {
  readonly button: HTMLButtonElement;
  readonly glyph: SVGSVGElement;
  readonly slug: string;
  readonly name: string;
  readonly ms: number;
  /** Its centre in the wall. */
  x: number;
  y: number;
  /** May play when a pointer passes; spent until the pointer has gone well past it. */
  armed: boolean;
  release: number;
  /** A ripple swells it; the entrance wave lifts it. */
  readonly swell: Spring;
  readonly lift: Spring;
}

/** A spring struck: it takes the push where it is, then settles back where it rests. */
function strike(spring: Spring, push: number): void {
  spring.velocity += push;
  spring.to(spring.target, SPRING.lively);
}

/**
 * The home page's icon wall. A stadium wave crosses it the first time it shows; icons near the pointer play in a
 * ripple and swell; a tap sends a ripple from the finger. Picking an icon brings it into the spotlight with its own add
 * command, and the style switch turns every icon line or solid in a wave that spreads from the switch.
 */
export function iconBand(): void {
  const band = document.querySelector<HTMLElement>('[data-icon-band]');
  const wall = band?.querySelector<HTMLElement>('[data-wall]');
  const spotGlyph = band?.querySelector<HTMLElement>('[data-spot-glyph]');
  const spotName = band?.querySelector<HTMLElement>('[data-spot-name]');
  const spotCopy = band?.querySelector<HTMLButtonElement>('[data-spot] .cz-copy');
  const styles = band?.querySelector<HTMLElement>('.cz-segmented');
  if (!band || !wall || !spotGlyph || !spotName || !spotCopy || !styles) return;

  // The motion arrives as the wall comes near: one small stylesheet with these icons alone. Until then they rest.
  const href = wall.dataset.motionHref ?? '';
  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      ensureMotionSheet(href);
      near.disconnect();
    },
    { rootMargin: '600px 0px' },
  );
  near.observe(wall);

  const paint = (cell: Cell): void => {
    const scale = cell.swell.value;
    const y = cell.lift.value;
    cell.glyph.style.scale = Math.abs(scale - 1) < 0.0005 ? '' : String(scale);
    cell.glyph.style.translate = Math.abs(y) < 0.01 ? '' : `0 ${y}px`;
  };
  const cells: Cell[] = [];
  for (const button of wall.querySelectorAll<HTMLButtonElement>('.wall-cell')) {
    const glyph = button.querySelector<SVGSVGElement>('svg.cz-ani');
    if (!glyph) continue;
    const cell: Cell = {
      button,
      glyph,
      slug: button.dataset.slug ?? '',
      name: button.dataset.name ?? '',
      ms: Number(button.dataset.ms) || 1200,
      x: 0,
      y: 0,
      armed: true,
      release: 0,
      swell: new Spring(1, { precision: 0.001, onUpdate: () => paint(cell) }),
      lift: new Spring(0, { onUpdate: () => paint(cell) }),
    };
    cells.push(cell);
  }

  // Where each icon sits, measured again whenever the wall changes size.
  const measure = (): void => {
    for (const cell of cells) {
      cell.x = cell.button.offsetLeft + cell.button.offsetWidth / 2;
      cell.y = cell.button.offsetTop + cell.button.offsetHeight / 2;
    }
  };
  measure();
  new ResizeObserver(measure).observe(wall);

  /** Plays an icon after `delay`, and lets go of it once the play ends: a held end pose blurs small strokes. */
  const fire = (cell: Cell, delay: number, swell = 0, lift = 0): void => {
    window.setTimeout(() => {
      play(cell.glyph);
      window.clearTimeout(cell.release);
      cell.release = window.setTimeout(() => stop(cell.glyph), cell.ms + 60);
      if (calm(band)) return;
      // The front of a ripple lights the icon in the brand's colour for a moment.
      cell.button.setAttribute('data-struck', '');
      window.setTimeout(() => cell.button.removeAttribute('data-struck'), 220);
      if (swell) strike(cell.swell, swell);
      if (lift) strike(cell.lift, lift);
    }, delay);
  };

  /** A ripple from a point in the wall: the icons within reach play in turn, the nearest first and most. */
  const ripple = (x: number, y: number, reach: number, fresh: boolean): void => {
    for (const cell of cells) {
      const distance = Math.hypot(cell.x - x, cell.y - y);
      if (distance > reach * 1.4) cell.armed = true;
      if (distance > reach || (!fresh && !cell.armed)) continue;
      cell.armed = false;
      fire(cell, fresh ? distance / SPREAD : 0, 2.4 * (1 - distance / reach));
    }
  };
  const point = (event: PointerEvent): [number, number] => {
    const box = wall.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  };
  wall.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    ripple(...point(event), REACH, false);
  });
  wall.addEventListener('pointerleave', () => {
    for (const cell of cells) cell.armed = true;
  });
  wall.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') ripple(...point(event), TAP_REACH, true);
  });

  // The first time the wall shows, a wave crosses it from the top left corner.
  const entrance = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      entrance.disconnect();
      if (calm(band)) return;
      for (const cell of cells) fire(cell, (cell.x + cell.y) / WAVE, 0, -170);
    },
    { threshold: 0.45 },
  );
  entrance.observe(wall);

  // While the wall shows and nobody touches it, it breathes: now and then one icon plays on its own.
  const count = band.querySelector<HTMLElement>('[data-icon-count]');
  let shown = false;
  let touched = 0;
  let breath = 0;
  const breathe = (): void => {
    window.clearTimeout(breath);
    if (!shown || calm(band)) return;
    breath = window.setTimeout(() => {
      if (document.visibilityState === 'visible' && performance.now() - touched > 2400) {
        const idle = cells.filter((cell) => !cell.glyph.hasAttribute('data-playing'));
        const cell = idle[Math.floor(Math.random() * idle.length)];
        if (cell) fire(cell, 0, 1.4);
      }
      breathe();
    }, 1300);
  };
  for (const kind of ['pointermove', 'pointerdown', 'focusin'] as const) {
    wall.addEventListener(kind, () => {
      touched = performance.now();
    });
  }
  // The count rises to the full number as the band arrives, unless the band is already in view.
  let counted = !count || calm(band) || band.getBoundingClientRect().top < window.innerHeight;
  if (!counted && count) count.textContent = '0';
  new IntersectionObserver((entries) => {
    shown = entries.some((entry) => entry.isIntersecting);
    breathe();
    if (shown && !counted && count) {
      counted = true;
      countTo(count, Number(count.nextElementSibling?.textContent) || 0, { from: 0 });
    }
  }).observe(band);

  // Picking an icon: it lights in the wall, flies from its place into the spotlight, and the spotlight takes its
  // name and its own command. From the keys it lands at once.
  let solid = false;
  const flight = { x: 0, y: 0, scale: 1 };
  let flying: SVGSVGElement | null = null;
  const paintFlight = (): void => {
    if (!flying) return;
    const still = Math.abs(flight.x) < 0.01 && Math.abs(flight.y) < 0.01 && Math.abs(flight.scale - 1) < 0.0005;
    flying.style.translate = still ? '' : `${flight.x}px ${flight.y}px`;
    flying.style.scale = still ? '' : String(flight.scale);
  };
  const fx = new Spring(0, {
    onUpdate: (value) => {
      flight.x = value;
      paintFlight();
    },
  });
  const fy = new Spring(0, {
    onUpdate: (value) => {
      flight.y = value;
      paintFlight();
    },
  });
  const fs = new Spring(1, {
    precision: 0.001,
    onUpdate: (value) => {
      flight.scale = value;
      paintFlight();
    },
  });
  const plate = new Spring(1, {
    precision: 0.001,
    onUpdate: (value) => {
      spotGlyph.style.scale = Math.abs(value - 1) < 0.0005 ? '' : String(value);
    },
  });
  const choose = (cell: Cell): void => {
    for (const other of cells) {
      const chosen = other === cell;
      other.button.setAttribute('aria-pressed', String(chosen));
      other.button.tabIndex = chosen ? 0 : -1;
    }
    const from = cell.glyph.getBoundingClientRect();
    const drawing = cell.glyph.cloneNode(true) as SVGSVGElement;
    drawing.removeAttribute('style');
    drawing.removeAttribute('data-playing');
    drawing.style.setProperty('--cz-ani-size', '72px');
    if (solid) drawing.setAttribute('data-variant', 'fill');
    else drawing.removeAttribute('data-variant');
    spotGlyph.replaceChildren(drawing);
    spotName.textContent = cell.name;
    const command = `npx crumza add icon-${cell.slug}`;
    const code = spotCopy.querySelector('code');
    if (code) code.textContent = command;
    spotCopy.setAttribute('aria-label', `Copy ${command}`);
    play(drawing);
    window.setTimeout(() => {
      if (drawing.isConnected) stop(drawing);
    }, cell.ms + 60);
    flying = drawing;
    if (calm(band) || byKeyboard()) {
      for (const spring of [fx, fy]) spring.jump(0);
      fs.jump(1);
      return;
    }
    // It starts where the wall draws it, at the wall's size, and springs home into the spotlight.
    const to = drawing.getBoundingClientRect();
    fx.jump(from.left + from.width / 2 - (to.left + to.width / 2)).to(0, SPRING.lively);
    fy.jump(from.top + from.height / 2 - (to.top + to.height / 2)).to(0, SPRING.lively);
    fs.jump(from.width / (to.width || 1)).to(1, SPRING.lively);
    window.setTimeout(() => strike(plate, 1.6), 160);
  };
  wall.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('.wall-cell') : null;
    const cell = cells.find((each) => each.button === button);
    if (cell) choose(cell);
  });

  // One stop in the tab order; the arrows move between icons, Enter or Space picks one.
  wall.addEventListener('keydown', (event) => {
    const at = cells.findIndex((cell) => cell.button === document.activeElement);
    if (at < 0) return;
    const columns = cells.filter((cell) => Math.abs(cell.y - (cells[0]?.y ?? 0)) < 1).length || 1;
    const rtl = getComputedStyle(wall).direction === 'rtl' ? -1 : 1;
    const step: Record<string, number> = {
      ArrowRight: rtl,
      ArrowLeft: -rtl,
      ArrowDown: columns,
      ArrowUp: -columns,
      Home: -at,
      End: cells.length - 1 - at,
    };
    const move = step[event.key];
    if (move === undefined) return;
    event.preventDefault();
    const next = cells[Math.max(0, Math.min(cells.length - 1, at + move))];
    if (!next) return;
    for (const cell of cells) cell.button.tabIndex = cell === next ? 0 : -1;
    next.button.focus();
  });

  // Line or solid: the change spreads from the switch, each icon dipping as it turns.
  styles.addEventListener('change', (event) => {
    solid = event.target instanceof HTMLInputElement && event.target.value === 'fill';
    const turn = (glyph: SVGSVGElement): void => {
      if (solid) glyph.setAttribute('data-variant', 'fill');
      else glyph.removeAttribute('data-variant');
    };
    for (const glyph of spotGlyph.querySelectorAll<SVGSVGElement>('svg.cz-ani')) turn(glyph);
    const wallBox = wall.getBoundingClientRect();
    const from = styles.getBoundingClientRect();
    const x = from.left + from.width / 2 - wallBox.left;
    const y = from.top + from.height / 2 - wallBox.top;
    for (const cell of cells) {
      if (calm(band)) {
        turn(cell.glyph);
        continue;
      }
      window.setTimeout(
        () => {
          turn(cell.glyph);
          strike(cell.swell, -3.2);
        },
        Math.hypot(cell.x - x, cell.y - y) / WAVE,
      );
    }
  });
}
