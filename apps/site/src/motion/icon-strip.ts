import { capture, SPRING, Spring, Throw } from '../crumza/lib/motion';
import { swallowClick } from '../crumza/lib/motion/env';

/** How small an icon is as it leaves or comes in, against its size in the middle. */
const SMALL = 0.5;

export interface IconStrip {
  /** Draws the icons that lie on either side, out of sight, each ready to come in. */
  wait(before: SVGSVGElement | null, after: SVGSVGElement | null): void;
  /**
   * What lay beside the middle has just been put in it: the strip starts one place off, where that icon was, and comes
   * to rest from there. Another move on the way carries on from where the strip is.
   */
  move(by: 1 | -1): Promise<void>;
  /** Lands at once. */
  land(): void;
}

/**
 * The open icon and the ones beside it as one strip across the well: as it moves, the open one leaves to its side and
 * the next comes in from the other. A finger or a mouse drawn across the well takes the strip along, and `step` runs
 * when it is let go far enough, or fast enough.
 */
export function iconStrip(well: HTMLElement, middle: readonly HTMLElement[], step: (by: 1 | -1) => void): IconStrip {
  const beside = ([-1, 1] as const).map((place) => {
    const element = document.createElement('span');
    element.className = 'icon-beside';
    element.setAttribute('aria-hidden', 'true');
    well.append(element);
    return { element, place };
  });
  const all = [...middle.map((element) => ({ element, place: 0 })), ...beside];
  let waiting = false;

  const reach = (): number => Math.max(1, well.clientWidth / 2);
  /** Draws the strip `off` places from rest: 1 when what is in the middle still lies one place to the right. */
  const paint = (off: number): void => {
    const width = reach();
    for (const { element, place } of all) {
      const at = place + off;
      const far = Math.min(1, Math.abs(at));
      element.style.translate = far < 0.001 ? '' : `${Math.sign(at) * far * width}px 0`;
      element.style.scale = far < 0.001 ? '' : String(1 - (1 - SMALL) * far);
      element.style.opacity = far < 0.001 ? '' : String(1 - far);
    }
  };
  const off = new Spring(0, { precision: 0.001, element: well, onUpdate: paint });
  paint(0);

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
    wait(before, after) {
      waiting = before !== null && after !== null;
      for (const { element, place } of beside)
        element.replaceChildren(...([place < 0 ? before : after].filter(Boolean) as Node[]));
    },
    move(by) {
      off.value = Math.max(-1, Math.min(1, off.value + by));
      paint(off.value);
      return off.to(0, SPRING.smooth).settled();
    },
    land: () => void off.jump(0),
  };
}
