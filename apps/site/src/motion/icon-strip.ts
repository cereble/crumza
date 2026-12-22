import { capture, SPRING, Spring, Throw } from '../crumza/lib/motion';
import { swallowClick } from '../crumza/lib/motion/env';

/** How large an icon waits beside the open one, how faint, and how far in from the well's edge its centre lies. */
const SIZE = 28;
const FAINT = 0.36;
const INSET = 62;

export interface IconStrip {
  /** Draws who waits: two icons on either side, nearest last to first, so one is ready to follow each that comes in. */
  wait(drawings: readonly [SVGSVGElement, SVGSVGElement, SVGSVGElement, SVGSVGElement] | null): void;
  /** Follows the open icon's size, in pixels. */
  resize(size: number): void;
  /**
   * What was beside the middle has just been put in it: the strip starts one place off, where that icon was seen, and
   * comes to rest from there. Another move on the way carries on from where the strip is.
   */
  move(by: 1 | -1): Promise<void>;
  /** Lands at once. */
  land(): void;
}

/**
 * The open icon and its neighbours as one strip across the well. The neighbours wait at its sides, small and faint; as
 * the strip moves, the open one shrinks away to its side and the next grows into the middle. A finger or a mouse drawn
 * across the well takes the strip along, and `step` runs when it is let go far enough, or fast enough.
 */
export function iconStrip(well: HTMLElement, middle: readonly HTMLElement[], step: (by: 1 | -1) => void): IconStrip {
  const beside = [-2, -1, 1, 2].map((place) => {
    const element = document.createElement('span');
    element.className = 'icon-beside';
    element.setAttribute('aria-hidden', 'true');
    well.append(element);
    return { element, place };
  });
  const all = [...middle.map((element) => ({ element, place: 0 })), ...beside];
  let size = 0;
  let waiting = false;

  const reach = (): number => Math.max(1, well.clientWidth / 2 - INSET);
  /** Draws the strip `off` places from rest: 1 when what is in the middle still lies one place to the right. */
  const paint = (off: number): void => {
    const width = reach();
    const small = Math.min(1, SIZE / Math.max(1, size));
    for (const { element, place } of all) {
      const at = place + off;
      const far = Math.abs(at);
      const near = Math.min(1, far);
      // Past its side an icon drifts on a little and is gone half a place later.
      const x = Math.sign(at) * width * (near + Math.max(0, far - 1) * 0.4);
      const opacity = far <= 1 ? 1 - far * (1 - FAINT) : Math.max(0, FAINT * (3 - 2 * far));
      element.style.translate = far < 0.001 ? '' : `${x}px 0`;
      element.style.scale = far < 0.001 ? '' : String(1 - (1 - small) * near);
      element.style.opacity = far < 0.001 ? '' : String(opacity);
    }
  };
  const off = new Spring(0, { precision: 0.001, element: well, onUpdate: paint });
  new ResizeObserver(() => paint(off.value)).observe(well);

  let pointer = -1;
  let dragging = false;
  let start = 0;
  const flight = new Throw();
  well.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointer !== -1 || !waiting) return;
    pointer = event.pointerId;
    dragging = false;
    start = event.clientX;
    flight.clear();
    flight.add(event.clientX, event.timeStamp);
  });
  well.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointer) return;
    flight.add(event.clientX, event.timeStamp);
    if (!dragging) {
      if (Math.abs(event.clientX - start) < 8) return;
      dragging = true;
      // It goes on from here, so the strip does not jump the distance that told a drag from a press.
      start = event.clientX - off.value * reach();
      capture(well, pointer);
    }
    off.jump((event.clientX - start) / reach());
  });
  const release = (event: PointerEvent): void => {
    if (event.pointerId !== pointer) return;
    pointer = -1;
    if (!dragging) return;
    dragging = false;
    swallowClick();
    const speed = event.type === 'pointerup' ? flight.velocity(event.timeStamp) / reach() : 0;
    // Where the throw would carry it decides, so a short flick turns the strip as well as a long pull.
    const thrown = off.value + speed * 0.14;
    off.velocity = speed;
    if (Math.abs(thrown) > 0.4) step(thrown < 0 ? 1 : -1);
    // Not far enough, or nothing came of it: back it goes.
    if (off.target !== 0) off.to(0, SPRING.smooth);
  };
  for (const type of ['pointerup', 'pointercancel'] as const) well.addEventListener(type, release);

  return {
    wait(drawings) {
      waiting = drawings !== null;
      for (const [i, { element }] of beside.entries())
        element.replaceChildren(...(drawings ? [drawings[i] as Node] : []));
    },
    resize(next) {
      size = next;
      paint(off.value);
    },
    move(by) {
      off.value = Math.max(-1.6, Math.min(1.6, off.value + by));
      paint(off.value);
      return off.to(0, SPRING.smooth).settled();
    },
    land: () => void off.jump(0),
  };
}
