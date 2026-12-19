import {
  calm,
  capture,
  roll,
  SPRING,
  Spring,
  type SpringConfig,
  type SpringName,
  springStep,
  Throw,
} from '../crumza/lib/motion';

type Preset = Extract<SpringName, 'snappy' | 'smooth' | 'lively' | 'pop'>;
const PRESETS: readonly Preset[] = ['snappy', 'smooth', 'lively', 'pop'];

/** The graph's time window in milliseconds: Pop, the slowest, rests from a standing start in 640 ms. */
const WINDOW = 800;
/** Once a trace outlasts the window, the graph scrolls under its head, which stays this far across. */
const HEAD = 0.94;
/** The progress the graph shows, below the start and above the far end. */
const LOW = -0.3;
const HIGH = 1.34;
/**
 * Room past each rest for the puck, as a share of its travel. Pop overshoots a quarter of the way, a reversal timed to
 * each turn pumps it to a third, and no throw the spring takes goes further.
 */
const ROOM = 0.34;
/** The fastest throw the spring takes, in travels a second. The springs themselves peak between 8 and 16. */
const FASTEST = 10;
/** How far a press on the puck moves, in pixels, before it is a drag rather than a tap. */
const SLOP = 4;
/** How far ahead a throw is projected, in seconds, to pick the end it heads for: past halfway, it carries on. */
const PROJECT = 0.3;

/** The kit's spring step, in seconds: the line is drawn at this grain, whatever the frame rate. */
const STEP = 0.004;

/** A spring that notes each frame's time step, so the line it draws keeps the time of the maths behind it. */
class Timed extends Spring {
  step = 0;
  override advance(dt: number): void {
    this.step = dt;
    super.advance(dt);
  }
}

/** A path through [time, progress] pairs, with progress up. */
const path = (points: readonly number[], shift = 0): string => {
  let d = '';
  for (let i = 0; i < points.length; i += 2) {
    d += `${i === 0 ? 'M' : 'L'}${((points[i] ?? 0) - shift).toFixed(1)} ${(-(points[i + 1] ?? 0)).toFixed(4)}`;
  }
  return d;
};

/** One spring from a standing start to its rest, by the same maths the kit's Spring runs. */
function reference(config: SpringConfig): string {
  const points = [0, 0];
  let x = 0;
  let v = 0;
  for (let t = 4; t <= 3000; t += 4) {
    [x, v] = springStep(x, v, 1, config, STEP);
    points.push(t, x);
    if (Math.abs(1 - x) < 0.0005 && Math.abs(v) < 0.005) break;
  }
  return `${path(points)}H100000`;
}

/** Resistance past the ends of the track: follows the hand less the further it goes, never past `limit`. */
const band = (x: number, limit: number): number => {
  const over = x < 0 ? -x : x - 1;
  if (over <= 0) return x;
  const shown = (over * limit * 0.55) / (limit + 0.55 * over);
  return x < 0 ? -shown : 1 + shown;
};

/**
 * The motion chapter's stage: a puck on a track and the line it draws. Launch, Space or a tap on the track sends it to
 * the other end on the chosen spring, and a launch in flight turns it with the speed it has. It can be caught, dragged
 * and thrown, and the throw's speed carries into the spring. Below, its position against time draws as it moves, over
 * the four springs' curves from a standing start. Frames run only while it moves.
 */
export function motionStage(): void {
  const stage = document.querySelector<HTMLElement>('[data-spring-stage]');
  const track = stage?.querySelector<HTMLElement>('[data-spring-track]');
  const puck = stage?.querySelector<HTMLElement>('[data-spring-puck]');
  const graph = stage?.querySelector<SVGSVGElement>('[data-spring-graph]');
  const references = graph?.querySelector<SVGGElement>('[data-spring-references]');
  const launchButton = stage?.querySelector<HTMLButtonElement>('[data-spring-launch]');
  const stiffness = stage?.querySelector<HTMLElement>('[data-spring-stiffness]');
  const damping = stage?.querySelector<HTMLElement>('[data-spring-damping]');
  if (!stage || !track || !puck || !graph || !references || !launchButton || !stiffness || !damping) return;
  const lines = [...graph.querySelectorAll<SVGPathElement>('.spring-line')];
  if (lines.length !== 3) return;

  const pick = (value: string | undefined): Preset | undefined => PRESETS.find((name) => name === value);
  let preset: Preset = pick(stage.querySelector<HTMLInputElement>('input:checked')?.value) ?? 'lively';
  stiffness.textContent = String(SPRING[preset].stiffness);
  damping.textContent = String(SPRING[preset].damping);

  const curves = new Map<Preset, SVGPathElement>();
  for (const name of PRESETS) {
    const curve = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    curve.setAttribute('class', 'spring-reference');
    curve.setAttribute('d', reference(SPRING[name]));
    curve.toggleAttribute('data-active', name === preset);
    references.append(curve);
    curves.set(name, curve);
  }

  // The track's measures: the travel between the two rests and the room past each, in pixels.
  let span = 1;
  let room = 0;
  let dir = 1;
  const measure = (): void => {
    const width = track.clientWidth;
    const size = puck.offsetWidth;
    span = Math.max(1, (width - size) / (1 + 2 * ROOM));
    room = span * ROOM;
    dir = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
    track.style.setProperty('--room', `${room}px`);
  };

  // The puck, at a share of the travel; the room past each end is as far as it is ever drawn.
  const place = (x: number, velocity: number): void => {
    const shown = Math.min(1 + ROOM, Math.max(-ROOM, x));
    puck.style.translate = `${shown * span * dir}px 0`;
    // It stretches a little along its way as it goes faster, so its speed shows as well as its place.
    const stretch = calm(stage) ? 0 : Math.min(0.08, Math.abs(velocity) * 0.005);
    puck.style.transform = stretch > 0.002 ? `scale(${1 + stretch}, ${1 - stretch * 0.6})` : '';
  };

  // The hand: the pointer pressing, where it pressed, and where it holds the puck while it drags.
  const flight = new Throw();
  let pointer: number | null = null;
  let onPuck = false;
  let dragging = false;
  let pressX = 0;
  let pressTime = 0;
  let pressValue = 0;
  let grabX = 0;
  let grabValue = 0;
  let held = 0;
  let stamp = 0;
  // Set once anyone launches, drags or picks a spring, so the stage never launches on its own after that.
  let touched = false;

  // The trace: time in milliseconds since the motion started and progress from the end it left, so every launch from
  // rest rises from the bottom like the reference curves, and a turn shows as a kink.
  let roles: SVGPathElement[] = lines;
  let points: number[] = [];
  let now = 0;
  let shift = 0;
  let origin = 0;
  let tracing = false;
  // Where the spring was at the last frame, to draw the way between frames by the same steps the spring took.
  let fromX = 0;
  let fromV = 0;
  const progress = (x: number): number => (origin === 0 ? x : 1 - x);
  const record = (x: number): void => {
    const p = progress(x);
    if (points.length >= 2 && (points.at(-2) ?? 0) >= now) points[points.length - 1] = p;
    else points.push(now, p);
  };
  const draw = (): void => {
    if (now - shift > WINDOW * HEAD) shift = now - WINDOW * HEAD;
    // Points that scrolled away are dropped, keeping one beyond the edge so the line runs out of the graph.
    let drop = 0;
    while (drop + 2 < points.length && (points[drop + 2] ?? 0) < shift) drop += 2;
    if (drop > 0) points = points.slice(drop);
    roles[0]?.setAttribute('d', path(points, shift));
  };
  /** Starts a new trace if the puck was resting; the last one becomes the ghost and the one before it fades. */
  const begin = (from: number): void => {
    if (tracing) return;
    tracing = true;
    const [live, ghost, gone] = roles;
    if (!live || !ghost || !gone) return;
    gone.setAttribute('d', '');
    roles = [gone, live, ghost];
    roles.forEach((line, i) => {
      line.dataset.role = ['live', 'ghost', 'gone'][i];
    });
    origin = from > 0.5 ? 1 : 0;
    points = [];
    now = 0;
    shift = 0;
    record(from);
    stage.toggleAttribute('data-moving', true);
  };
  const end = (): void => {
    tracing = false;
    draw();
    stage.toggleAttribute('data-moving', false);
  };

  const spring = new Timed(0, {
    config: SPRING[preset],
    precision: 0.001,
    onUpdate: (value) => {
      if (!tracing || dragging) return;
      const steps = Math.max(1, Math.ceil(spring.step / STEP));
      const h = spring.step / steps;
      let x = fromX;
      let v = fromV;
      for (let i = 1; i < steps; i++) {
        [x, v] = springStep(x, v, spring.target, spring.config, h);
        now += h * 1000;
        record(x);
      }
      now += h * 1000;
      record(value);
      fromX = value;
      fromV = spring.velocity;
      place(value, spring.velocity);
      draw();
    },
    onRest: end,
  });

  const heading = (to: number): void => {
    stage.dataset.target = to === 1 ? 'end' : 'start';
    launchButton.toggleAttribute('data-back', to === 1);
  };

  /** Lands the puck at once and draws the rest of its way whole: under reduced motion, or as it leaves the screen. */
  const settle = (): void => {
    const to = spring.target;
    let x = spring.value;
    let v = spring.velocity;
    for (let i = 0; i < 750; i++) {
      [x, v] = springStep(x, v, to, spring.config, STEP);
      now += STEP * 1000;
      record(x);
      if (Math.abs(to - x) < 0.001 && Math.abs(v) < 0.005) break;
    }
    // Ended first, so the landing is not drawn again.
    tracing = false;
    spring.jump(to);
    place(to, 0);
    end();
  };

  /** Heads for `to` from where the puck is, with the speed it has. */
  const go = (to: number): void => {
    heading(to);
    spring.target = to;
    spring.config = SPRING[preset];
    if (calm(stage)) {
      settle();
      return;
    }
    fromX = spring.value;
    fromV = spring.velocity;
    spring.to(to);
  };

  const launch = (): void => {
    if (dragging) return;
    touched = true;
    begin(spring.value);
    go(spring.target > 0.5 ? 0 : 1);
  };

  // Catching, dragging and throwing. A press on the puck is a tap until it moves; a press elsewhere on the track is a
  // tap, at once for a mouse or a pen, and on lifting for a finger, which may yet be scrolling the page.
  track.addEventListener('pointerdown', (event) => {
    if (pointer !== null || event.button !== 0) return;
    onPuck = event.target === puck;
    if (!onPuck && event.pointerType !== 'touch') {
      launch();
      return;
    }
    pointer = event.pointerId;
    pressX = event.clientX;
    pressTime = event.timeStamp;
    pressValue = spring.resting ? spring.value : Number.NaN;
    capture(track, pointer);
  });
  track.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointer) return;
    if (!dragging) {
      if (Math.abs(event.clientX - pressX) < SLOP) return;
      if (!onPuck) {
        pointer = null;
        return;
      }
      // Taken: from where it was pressed if it rested, its line timed from the press; from where it has got to if it
      // was flying, its line already timed by the spring.
      const flying = Number.isNaN(pressValue);
      touched = true;
      dragging = true;
      begin(spring.value);
      spring.stop();
      grabX = flying ? event.clientX : pressX;
      grabValue = flying ? spring.value : pressValue;
      stamp = flying ? event.timeStamp : pressTime;
      flight.clear();
      stage.toggleAttribute('data-dragging', true);
    }
    held = band(grabValue + ((event.clientX - grabX) * dir) / span, ROOM);
    flight.add(held * span, event.timeStamp);
    now += Math.max(0, event.timeStamp - stamp);
    stamp = event.timeStamp;
    place(held, flight.velocity(event.timeStamp) / span);
    record(held);
    draw();
  });
  const lift = (event: PointerEvent): void => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    if (!dragging) {
      if (event.type === 'pointerup') launch();
      return;
    }
    dragging = false;
    stage.toggleAttribute('data-dragging', false);
    const speed = Math.max(-FASTEST, Math.min(FASTEST, flight.velocity(event.timeStamp) / span));
    now += Math.max(0, event.timeStamp - stamp);
    spring.value = held;
    spring.velocity = event.type === 'pointerup' ? speed : 0;
    go(held + spring.velocity * PROJECT > 0.5 ? 1 : 0);
  };
  track.addEventListener('pointerup', lift);
  track.addEventListener('pointercancel', lift);

  launchButton.addEventListener('click', launch);
  stage.addEventListener('keydown', (event) => {
    if (event.key !== ' ' || event.repeat || event.defaultPrevented) return;
    if (event.target instanceof Element && event.target.closest('button, a, textarea, select, input:not([type=radio])'))
      return;
    event.preventDefault();
    launch();
  });

  stage.addEventListener('change', (event) => {
    const input = event.target;
    const next = input instanceof HTMLInputElement ? pick(input.value) : undefined;
    if (!next) return;
    preset = next;
    touched = true;
    // A spring in flight takes the new one from where it is.
    spring.config = SPRING[preset];
    void roll(stiffness, SPRING[preset].stiffness);
    void roll(damping, SPRING[preset].damping);
    for (const [name, curve] of curves) curve.toggleAttribute('data-active', name === preset);
  });

  // The graph's window in its own units, with a little room at the start for the line's round end.
  const frame = (): void => {
    const pad = (2 * WINDOW) / Math.max(1, graph.clientWidth);
    graph.setAttribute('viewBox', `${-pad} ${-HIGH} ${WINDOW + pad} ${HIGH - LOW}`);
  };
  new ResizeObserver(() => {
    measure();
    frame();
    place(spring.value, 0);
  }).observe(stage);

  // Off screen, nothing runs: a puck still flying lands, its line drawn whole. The first time most of the stage is in
  // view, the puck makes one launch of its own, unless someone got there first or motion is reduced.
  const bar = document.querySelector<HTMLElement>('.site-bar');
  new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      if (!entry.isIntersecting && !spring.resting && !dragging) settle();
      if (entry.intersectionRatio >= 0.6 && !touched && !calm(stage)) {
        touched = true;
        launch();
      }
    },
    { threshold: [0, 0.6], rootMargin: `-${bar?.offsetHeight ?? 0}px 0px 0px` },
  ).observe(stage);

  // Motion turned down mid-flight lands it at once.
  const quiet = (): void => {
    if (calm(stage) && !spring.resting && !dragging) settle();
  };
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', quiet);
  new MutationObserver(quiet).observe(document.documentElement, { attributeFilter: ['data-motion'] });

  measure();
  frame();
  heading(0);
  place(0, 0);
}
