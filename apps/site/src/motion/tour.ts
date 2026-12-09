import { roll } from '../crumza/lib/motion/effects';
import { calm } from '../crumza/lib/motion/env';
import { Spring } from '../crumza/lib/motion/spring';
import { cliFilm } from './film';
import { CORAL, OCEAN, pageTint, type Tint, tint, tintOf } from './tint';

/** What the camera sees: the board point at the middle of the stage, and how much of the board fits across it. */
type View = readonly [x: number, y: number, width: number];
interface Rect {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

/** What the hero film asks of the camera. */
export interface Director {
  /** Frames a part of the hero window, or the whole window as the page opens on it; resolves when the camera rests. */
  shoot(target: Element | null, room?: number): Promise<void>;
  /** Resolves when the film may play: the page is at its start and the board is on screen. */
  awake(): Promise<void>;
  /** Whether the film may play right now. */
  live(): boolean;
}

const smooth = (t: number): number => {
  const u = Math.min(1, Math.max(0, t));
  return u * u * u * (u * (u * 6 - 15) + 10);
};
const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));

/**
 * The path a camera takes between two views when it pulls back to travel and closes in again, after van Wijk and Nuij,
 * "Smooth and efficient zooming and panning" (2003). Near views pan; far ones rise first.
 */
function flight(from: View, to: View): (t: number) => View {
  const [x0, y0, w0] = from;
  const [x1, y1, w1] = to;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const d2 = dx * dx + dy * dy;
  const rho = Math.SQRT2;
  if (d2 < 1e-6) {
    const k = Math.log(w1 / w0);
    return (t) => [x0 + t * dx, y0 + t * dy, w0 * Math.exp(k * t)];
  }
  const d1 = Math.sqrt(d2);
  const b0 = (w1 * w1 - w0 * w0 + 4 * d2) / (2 * w0 * 2 * d1);
  const b1 = (w1 * w1 - w0 * w0 - 4 * d2) / (2 * w1 * 2 * d1);
  const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
  const r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
  const span = (r1 - r0) / rho;
  return (t) => {
    const s = t * span;
    const cosh = Math.cosh(r0);
    const u = (w0 / (2 * d1)) * (cosh * Math.tanh(rho * s + r0) - Math.sinh(r0));
    return [x0 + u * dx, y0 + u * dy, (w0 * cosh) / Math.cosh(rho * s + r0)];
  };
}

// Where each step looks: a window of the board, or, for any step not named here, the whole board.
const AIM: Readonly<Record<string, string>> = {
  phone: 'phone',
  website: 'website',
  design: 'design',
  sheets: 'sheets',
  terminal: 'terminal',
};
// The screen colour and dark mode spread out from: the middle of the wall.
const HERO = 'sheets';
// How the wall leans while the page rests at its start: tipped back and turned, like a table of screens.
const TILT = { x: 50, z: -15 };

/**
 * The tour. The page opens on a pinned stage holding a board of desktop app windows, the code editor beside the words.
 * Scrolling moves one camera across the board, step by step, while the cards that tell each step scroll over it: out
 * to the whole board, a brand colour spreading from the editor to every window, dark mode sweeping across, then in to
 * the design tool, the spreadsheet, the slides and the terminal. Scrolling back plays it all in reverse.
 */
export function tour(): Director | null {
  const root = document.querySelector<HTMLElement>('[data-tour]');
  const stage = root?.querySelector<HTMLElement>('[data-tour-stage]');
  const board = stage?.querySelector<HTMLElement>('[data-board]');
  const hero = root?.querySelector<HTMLElement>('[data-hero-copy]');
  if (!root || !stage || !board || !hero) return null;
  const steps = [...root.querySelectorAll<HTMLElement>('[data-tour-step]')];
  const screens = [...board.querySelectorAll<HTMLElement>('[data-screen-id]')];
  const byId = (id: string): HTMLElement | undefined => screens.find((screen) => screen.dataset.screenId === id);
  const heroWindow = byId(HERO);
  const hex = root.querySelector<HTMLElement>('[data-tour-hex]');
  const terminal = byId('terminal')?.querySelector<HTMLElement>('[data-film]');
  if (!heroWindow) return null;
  const still = calm();

  let W = 0;
  let H = 0;
  let length = 1;
  let pinStart = 0;
  let stops: number[] = [];
  let views: View[] = [];
  let heroArea: Rect = { x: 0, y: 0, w: 1, h: 1 };
  let heroZoom = 1;

  const boardRect: Rect = { x: 0, y: 0, w: board.offsetWidth, h: board.offsetHeight };
  // Where an element sits on the board, by layout, whatever the camera is doing.
  const rectOf = (element: Element): Rect => {
    let x = 0;
    let y = 0;
    let node = element as HTMLElement | null;
    while (node && node !== board) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    const box = element as HTMLElement;
    return { x, y, w: box.offsetWidth, h: box.offsetHeight };
  };

  // A view that shows `rect` inside `area` of the stage: centred, or with its top at the top of the area.
  const frame = (rect: Rect, area: Rect, options: { pad?: number; max?: number; top?: boolean; min?: number } = {}) => {
    const { pad = 40, max = 1, top = false, min = 0 } = options;
    const fit = Math.min((area.w - 2 * pad) / rect.w, top ? Infinity : (area.h - 2 * pad) / rect.h);
    const zoom = clamp(fit, min, max);
    const ax = area.x + area.w / 2;
    const ay = top ? area.y + (rect.h * zoom) / 2 : area.y + area.h / 2;
    return [rect.x + rect.w / 2 - (ax - W / 2) / zoom, rect.y + rect.h / 2 - (ay - H / 2) / zoom, W / zoom] as View;
  };

  // The part of the stage a step's card leaves free: right of it on wide screens, above it on narrow ones.
  const areaFor = (step: HTMLElement): Rect => {
    const card = step.querySelector<HTMLElement>('.tour-card');
    if (!card) return { x: 0, y: 0, w: W, h: H };
    if (W >= 960) {
      const right = card.offsetLeft + card.offsetWidth + 24;
      return { x: right, y: 0, w: W - right, h: H };
    }
    const top = card.offsetTop - step.offsetTop;
    return { x: 0, y: 0, w: W, h: Math.max(120, top) };
  };

  const measure = (): void => {
    W = stage.clientWidth;
    H = stage.clientHeight;
    length = Math.max(1, root.offsetHeight - H);
    // The scroll at which the stage pins under the bar, and the camera's clock starts.
    pinStart =
      root.getBoundingClientRect().top + window.scrollY - (Number.parseFloat(getComputedStyle(stage).top) || 0);
    stops = steps.map((step) => clamp(step.offsetTop + step.offsetHeight / 2 - H / 2, 0, length));
    stops[0] = 0;
    // The hero: on wide screens the hero window sits right of the words, whole; on narrow ones, under them.
    // The hero: the whole wall, tilted, filling the stage right of the words and running off its far edges.
    let base: View;
    if (W >= 960) {
      const right = hero.offsetLeft + hero.offsetWidth + 24;
      heroArea = { x: right, y: 0, w: W - right, h: H };
      base = frame(boardRect, { x: right - W * 0.12, y: -H * 0.42, w: (W - right) * 2.3, h: H * 1.95 }, { pad: 0 });
    } else {
      const below = hero.offsetTop + hero.offsetHeight + (W >= 720 ? 40 : 24);
      heroArea = { x: 0, y: below, w: W, h: Math.max(120, H - below) };
      base = frame(
        boardRect,
        { x: -W * 0.2, y: below - 40, w: W * 1.4, h: Math.max(120, H - below) * 1.6 },
        { pad: 0 },
      );
    }
    // The words keep the stage's own tone behind them, so no screen ever runs under them.
    root.style.setProperty('--hero-mask', `${W >= 960 ? heroArea.x : heroArea.y - 8}px`);
    heroZoom = W / base[2];
    views = steps.map((step, i) => {
      if (i === 0) return base;
      const screen = byId(AIM[step.dataset.tourStep ?? ''] ?? '');
      return frame(screen ? rectOf(screen) : boardRect, areaFor(step), { pad: W >= 720 ? 40 : 12 });
    });
  };

  // The hero film's own camera: where it looks while the page rests at its start.
  const filmSpring = (precision: number): Spring =>
    new Spring(0, { config: { stiffness: 70, damping: 17 }, precision, onUpdate: () => paint() });
  const film = { x: filmSpring(0.2), y: filmSpring(0.2), w: filmSpring(0.5) };
  const filmTo = ([x, y, w]: View, jump = false): void => {
    for (const [spring, value] of [
      [film.x, x],
      [film.y, y],
      [film.w, w],
    ] as const) {
      if (jump) spring.jump(value);
      else spring.to(value);
    }
  };
  const stopAt = (k: number): number => stops[k] ?? 0;
  const viewOf = (k: number): View => views[k] ?? views[0] ?? [0, 0, 1];

  // The scroll, followed on a spring so the camera glides between wheel steps.
  const scrolled = (): number => clamp(window.scrollY - pinStart, 0, length);
  const place = new Spring(0, { config: { stiffness: 190, damping: 27 }, precision: 0.3, onUpdate: () => paint() });

  const viewAt = (s: number): View => {
    const start: View = [film.x.value, film.y.value, film.w.value];
    if (s <= stopAt(0)) return start;
    const last = stops.length - 1;
    if (s >= stopAt(last)) return viewOf(last);
    let k = 0;
    while (k < last - 1 && s >= stopAt(k + 1)) k++;
    const span = stopAt(k + 1) - stopAt(k);
    const u = span > 0 ? (s - stopAt(k)) / span : 1;
    // The camera rests while a card is read and moves while the next one comes up; the first move waits for the
    // hero to leave.
    const t = still ? (u < 0.5 ? 0 : 1) : smooth(k === 0 ? (u - 0.32) / 0.6 : (u - 0.22) / 0.6);
    return flight(k === 0 ? start : viewOf(k), viewOf(k + 1))(t);
  };

  // Colour and dark mode spread from the hero window, a window at a time, as far screens follow near ones.
  const centre = rectOf(heroWindow);
  const reach = screens.map((screen) => {
    const r = rectOf(screen);
    return Math.hypot(r.x + r.w / 2 - (centre.x + centre.w / 2), r.y + r.h / 2 - (centre.y + centre.h / 2));
  });
  const far = Math.max(...reach, 1);
  // Each screen's own state in the two waves: how far along its colour is, and whether it has turned.
  const SPREAD = 1.4;
  const waves = screens.map((screen, i) => ({
    screen,
    near: (reach[i] ?? 0) / far,
    left: rectOf(screen).x / boardRect.w,
    tint: 0,
    turned: false,
  }));
  let base: Tint = pageTint();
  let brand: Tint = tintOf(CORAL);
  let shown = '';
  const colourStep = steps.findIndex((step) => step.dataset.tourStep === 'colour');
  const darkStep = steps.findIndex((step) => step.dataset.tourStep === 'dark');

  const waveAt = (s: number, from: number, to: number): number => {
    const span = to - from;
    if (span <= 0) return s >= to ? 1 : 0;
    return clamp((s - from) / span, 0, 1);
  };

  const pageDark = (): boolean => {
    const mode = document.documentElement.dataset.mode;
    return mode ? mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  };

  // How far a wave has come: it runs while the camera travels to its step, and is done as its card arrives.
  const waveFor = (k: number, s: number): number => {
    const span = stopAt(k) - stopAt(k - 1);
    return waveAt(s, stopAt(k - 1) + span * 0.35, stopAt(k) - span * 0.08);
  };

  const colours = (s: number): void => {
    if (colourStep < 1 || darkStep < 1) return;
    const c = waveFor(colourStep, s);
    if (c > 0 && waves.every((wave) => wave.tint === 0)) {
      base = pageTint();
      brand = tintOf(base.light.toLowerCase() === CORAL ? OCEAN : CORAL);
    }
    for (const wave of waves) {
      const t = still ? (c >= 0.5 ? 1 : 0) : smooth(c * (1 + SPREAD) - wave.near * SPREAD);
      if (Math.abs(t - wave.tint) < 0.002) continue;
      wave.tint = t;
      tint(wave.screen, base, brand, t);
    }
    const label = c >= 0.5 ? brand.light : base.light;
    if (hex && label !== shown) {
      shown = label;
      void roll(hex, label);
    }
    const d = waveFor(darkStep, s);
    const other = pageDark() ? 'light' : 'dark';
    for (const wave of waves) {
      const on = still ? d >= 0.5 : d * (1 + SPREAD) - wave.left * SPREAD > 0.5;
      if (on === wave.turned) continue;
      wave.turned = on;
      const { screen } = wave;
      if (on) screen.dataset.mode = other;
      else delete screen.dataset.mode;
      if (!still) {
        screen.setAttribute('data-flip', '');
        window.setTimeout(() => screen.removeAttribute('data-flip'), 220);
      }
    }
  };

  // The terminal types its command when the camera reaches it, and shows its finished frame once the camera leaves.
  const cli = terminal ? cliFilm(terminal, () => W / viewAt(place.value)[2]) : null;
  let typing = false;
  const terminalStep = steps.findIndex((step) => step.dataset.tourStep === 'terminal');
  const playCli = (s: number): void => {
    if (!cli || terminalStep < 1 || still) return;
    const at = stopAt(terminalStep);
    const span = at - stopAt(terminalStep - 1);
    const near = s > at - span * 0.25 && s < at + span * 0.45;
    if (near && !typing) void cli.play();
    if (!near && typing) cli.finish();
    typing = near;
  };

  // The wall's lean: full while the page rests at its start, gone by the time the first card is read. It drifts
  // slowly and leans a little toward the pointer, and the screens near the pointer rise off it.
  const lean = (s: number): number =>
    still ? 0 : 1 - smooth(clamp(s / Math.max(1, (stopAt(1) - stopAt(0)) * 0.75), 0, 1));
  const pointer = {
    x: new Spring(0, { config: { stiffness: 60, damping: 16 }, precision: 0.001, onUpdate: () => paint() }),
    y: new Spring(0, { config: { stiffness: 60, damping: 16 }, precision: 0.001, onUpdate: () => paint() }),
  };
  let at: { x: number; y: number } | null = null;
  let lifted = false;
  const lift = (tilt: number): void => {
    if (!at || tilt < 0.08) {
      if (!lifted) return;
      lifted = false;
      for (const screen of screens) screen.style.removeProperty('--lift');
      return;
    }
    lifted = true;
    for (const screen of screens) {
      const box = screen.getBoundingClientRect();
      const reach = Math.max(240, Math.hypot(box.width, box.height) * 0.75);
      const d = Math.hypot(at.x - (box.left + box.width / 2), at.y - (box.top + box.height / 2));
      screen.style.setProperty('--lift', (Math.max(0, 1 - d / reach) * tilt).toFixed(3));
    }
  };
  let lastTransform = '';
  const paint = (): void => {
    if (W === 0) return;
    const s = place.value;
    const [vx, vy, w] = viewAt(s);
    const tilt = lean(s);
    const now = performance.now() / 1000;
    // A slow drift, so the wall never sits dead still while the page rests.
    const x = vx + Math.sin(now * 0.21) * 90 * tilt;
    const y = vy + Math.cos(now * 0.17) * 60 * tilt;
    const zoom = W / w;
    const camera = `translate(${(W / 2 - x * zoom).toFixed(2)}px, ${(H / 2 - y * zoom).toFixed(2)}px) scale(${zoom.toFixed(5)})`;
    const rx = (TILT.x + pointer.y.value * 5) * tilt;
    const ry = pointer.x.value * 4 * tilt;
    const rz = (TILT.z + pointer.x.value * 3) * tilt;
    const transform =
      tilt > 0.0005
        ? `translate(${W / 2}px, ${H / 2}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) translate(${-W / 2}px, ${-H / 2}px) ${camera}`
        : camera;
    if (transform !== lastTransform) {
      board.style.transform = transform;
      lastTransform = transform;
    }
    const leave = Math.max(1, (stopAt(1) - stopAt(0)) * 0.4);
    hero.style.opacity = still ? '' : String(1 - clamp(s / leave, 0, 1));
    colours(s);
    playCli(s);
    setLive(s);
    lift(tilt);
    drift(tilt);
  };

  // While the wall leans and is on screen, it keeps drifting on its own frame loop.
  let drifting = 0;
  const drift = (tilt: number): void => {
    if (drifting || still || tilt < 0.001 || !onScreen || document.hidden) return;
    drifting = requestAnimationFrame(() => {
      drifting = 0;
      paint();
    });
  };
  stage.addEventListener('pointermove', (event) => {
    const box = stage.getBoundingClientRect();
    at = { x: event.clientX, y: event.clientY };
    pointer.x.to(((event.clientX - box.left) / box.width - 0.5) * 2);
    pointer.y.to(((event.clientY - box.top) / box.height - 0.5) * 2);
  });
  stage.addEventListener('pointerleave', () => {
    at = null;
    pointer.x.to(0);
    pointer.y.to(0);
  });

  // The film plays only at the start, while the board is on screen.
  let onScreen = false;
  let wake: (() => void) | null = null;
  let isLive = false;
  const setLive = (s: number): void => {
    const now = onScreen && !still && s < Math.max(8, (stops[1] ?? 0) * 0.12);
    if (now === isLive) return;
    isLive = now;
    root.toggleAttribute('data-live', now);
    if (now && wake) {
      wake();
      wake = null;
    }
  };

  const layout = (): void => {
    measure();
    filmTo(viewOf(0), true);
    place.jump(scrolled());
    lastTransform = '';
    paint();
  };
  layout();
  root.setAttribute('data-ready', '');
  new ResizeObserver(layout).observe(stage);
  addEventListener(
    'scroll',
    () => {
      const target = scrolled();
      if (still || Math.abs(target - place.value) > H * 2.5) place.jump(target);
      else place.to(target);
    },
    { passive: true },
  );
  new IntersectionObserver((entries) => {
    onScreen = entries.some((entry) => entry.isIntersecting);
    setLive(place.value);
  }).observe(stage);

  return {
    shoot(target, room = 40) {
      let view = viewOf(0);
      if (target) {
        const [x, y, w] = frame(rectOf(target), heroArea, { pad: room, max: 1.6, min: heroZoom });
        // A close-up may run off the far edges of the stage, never under the words: the hero window keeps its near
        // edge inside the free area.
        const zoom = W / w;
        const d = rectOf(heroWindow);
        const keepX = d.x - (heroArea.x + 16 - W / 2) / zoom;
        const keepY = d.y - (heroArea.y + 16 - H / 2) / zoom;
        view = [W >= 960 ? Math.min(x, keepX) : x, W >= 960 ? y : Math.min(y, keepY), w];
      }
      filmTo(view);
      return Promise.all([film.x.settled(), film.y.settled(), film.w.settled()]).then(() => undefined);
    },
    awake: () => (isLive ? Promise.resolve() : new Promise<void>((resolve) => (wake = resolve))),
    live: () => isLive,
  };
}
