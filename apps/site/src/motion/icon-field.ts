import { reveal } from '../crumza/lib/dom';
import { animate, byKeyboard, calm, EASE_OUT, glide, roll, SPRING, Spring } from '../crumza/lib/motion';
import { swallowClick } from '../crumza/lib/motion/env';
import { matchesIcon, searchTerms } from '../icon-search';
import type { StageIcon } from '../pages/icon-showcase';

/** An icon in the field, as the stage takes it. */
export interface FieldIcon {
  readonly button: HTMLElement;
  readonly glyph: SVGSVGElement;
  readonly slug: string;
  readonly name: string;
}

export interface IconField {
  /** Hands the icon to the stage: its own drawing hides, and the stage flies a copy from where it is drawn. */
  lend(icon: FieldIcon): void;
  /** Takes it back; `pop` springs it into place, for when nothing flew it home. */
  restore(icon: FieldIcon, pop: boolean): void;
}

/** How far a pointer's ripple reaches, in pixels, and how fast it spreads, in pixels a millisecond. */
const REACH = 150;
const SPREAD = 0.42;
/** A tap reaches further: one touch stands for a whole pass. */
const TAP_REACH = 230;

class Cell implements FieldIcon {
  readonly button: HTMLButtonElement;
  readonly glyph: SVGSVGElement;
  readonly slug: string;
  readonly name: string;
  readonly group: string;
  readonly keywords: string;
  /** How long one play lasts. */
  ms: number;
  /** In the current set; a cell on its way out is not. */
  shown: boolean;
  /** Shrinking away, pinned where it was drawn, out of the grid. */
  leaving = false;
  /** Lent to the stage. */
  lent = false;
  /** May play when a pointer passes; spent until the pointer has gone well past it. */
  armed = true;
  playingUntil = 0;
  /** Its centre in the field, from the layout. */
  x = 0;
  y = 0;
  // Where it is drawn against its place in the grid, as it flies to a new place; a wave lifts it; a ripple swells it.
  readonly dx: Spring;
  readonly dy: Spring;
  readonly swell: Spring;
  /** 1 here, 0 gone: it scales the drawing and fades the cell. */
  readonly presence: Spring;

  constructor(
    button: HTMLButtonElement,
    glyph: SVGSVGElement,
    changed: (cell: Cell) => void,
    gone: (cell: Cell) => void,
  ) {
    this.button = button;
    this.glyph = glyph;
    this.slug = button.dataset.slug ?? '';
    this.name = button.dataset.name ?? '';
    this.group = button.dataset.group ?? '';
    this.keywords = button.dataset.keywords ?? '';
    this.ms = Number(button.dataset.ms) || 1500;
    this.shown = !button.hidden;
    const onUpdate = (): void => changed(this);
    this.dx = new Spring(0, { onUpdate });
    this.dy = new Spring(0, { onUpdate });
    this.swell = new Spring(1, { precision: 0.001, onUpdate });
    this.presence = new Spring(1, { precision: 0.001, onUpdate, onRest: () => gone(this) });
  }

  paint(): void {
    const x = this.dx.value;
    const y = this.dy.value;
    this.button.style.translate = Math.abs(x) < 0.01 && Math.abs(y) < 0.01 ? '' : `${x}px ${y}px`;
    const presence = this.presence.value;
    const scale = Math.max(0, presence) * this.swell.value;
    this.glyph.style.scale = Math.abs(scale - 1) < 0.0005 ? '' : String(scale);
    this.button.style.opacity = presence >= 0.999 ? '' : String(Math.max(0, Math.min(1, presence)));
  }

  /** Lands where it belongs, at rest. */
  settle(): void {
    for (const spring of [this.dx, this.dy]) spring.jump(0);
    this.swell.jump(1);
    this.presence.jump(1);
  }
}

/** A spring struck: it keeps where it is and takes the push, then settles back where it rests. */
function strike(spring: Spring, push: number): void {
  if (calm()) return;
  spring.velocity += push;
  spring.to(spring.target, SPRING.lively);
}

/**
 * The living field: icons near the pointer play in a ripple that spreads from it, a finger's tap sends one and a
 * sideways drag leaves a trail, the search and the categories rearrange it on springs, one key stop moves with the
 * arrows, and a button sends a stadium wave across it. Choosing an icon calls `open`.
 */
export function iconField(
  root: HTMLElement,
  stage: {
    /** Opens the stage on an icon. */
    readonly open: (icon: FieldIcon) => void;
    /** Someone may open this icon soon: a pointer rests on it, it has focus, or it is pressed. */
    readonly interest: (slug: string) => Promise<StageIcon | null>;
  },
): IconField | null {
  const field = root.querySelector<HTMLElement>('[data-icon-field]');
  const query = root.querySelector<HTMLInputElement>('[data-icon-query]');
  const groups = root.querySelector<HTMLElement>('[data-icon-groups]');
  const picker = root.querySelector<HTMLSelectElement>('[data-icon-group-select]');
  const count = root.querySelector<HTMLElement>('[data-icon-count]');
  const noun = root.querySelector<HTMLElement>('[data-icon-noun]');
  const status = root.querySelector<HTMLElement>('[data-icon-status]');
  const empty = root.querySelector<HTMLElement>('[data-icon-empty]');
  const wave = root.querySelector<HTMLButtonElement>('[data-icon-wave]');
  if (!field || !query || !groups || !picker || !count || !noun || !status || !empty || !wave) return null;

  // Paint every cell a spring moved once, after the frame's springs have all stepped.
  const dirty = new Set<Cell>();
  let painting = false;
  const flush = (): void => {
    painting = false;
    for (const cell of dirty) cell.paint();
    dirty.clear();
  };
  const changed = (cell: Cell): void => {
    dirty.add(cell);
    if (painting) return;
    painting = true;
    queueMicrotask(flush);
  };
  const gone = (cell: Cell): void => {
    if (!cell.leaving || cell.presence.value > 0.01) return;
    cell.leaving = false;
    cell.button.hidden = true;
    unpin(cell);
    cell.settle();
  };

  // Without script each icon is a link to its page, its name under it. Here each becomes a button that opens the stage.
  const cells: Cell[] = [];
  for (const link of field.querySelectorAll<HTMLAnchorElement>('a.icon-cell')) {
    const glyph = link.querySelector<SVGSVGElement>('svg');
    if (!glyph) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'icon-cell';
    Object.assign(button.dataset, link.dataset);
    button.hidden = link.hidden;
    button.tabIndex = -1;
    button.setAttribute('aria-label', `${link.dataset.name ?? ''} icon`);
    button.append(...link.childNodes);
    link.replaceWith(button);
    cells.push(new Cell(button, glyph, changed, gone));
  }
  const originals = new WeakMap<Cell, SVGSVGElement>();
  const preview = (cell: Cell, index: number) => {
    if (cell.button.dataset.design === String(index)) return;
    cell.button.dataset.design = String(index);
    const original = originals.get(cell);
    if (!index) {
      cell.ms = Number(cell.button.dataset.ms) || 1500;
      if (original) {
        cell.glyph.innerHTML = original.innerHTML;
        cell.glyph.setAttribute('class', original.getAttribute('class') ?? '');
      }
      return;
    }
    if (!original) originals.set(cell, cell.glyph.cloneNode(true) as SVGSVGElement);
    void stage.interest(cell.slug).then((data) => {
      const choice = data?.designs[index];
      if (!choice || cell.button.dataset.design !== String(index)) return;
      const holder = document.createElement('template');
      holder.innerHTML = choice.markup;
      const glyph = holder.content.querySelector('svg');
      if (!glyph) return;
      cell.ms = choice.duration;
      cell.glyph.setAttribute('class', glyph.getAttribute('class') ?? '');
      cell.glyph.replaceChildren(...glyph.childNodes);
    });
  };
  const byButton = new Map<HTMLElement, Cell>(cells.map((cell) => [cell.button, cell]));
  const cellAt = (target: EventTarget | null): Cell | undefined => {
    const button = target instanceof Element ? target.closest<HTMLButtonElement>('.icon-cell') : null;
    return button ? byButton.get(button) : undefined;
  };
  const originalOrder = new Map(cells.map((cell, index) => [cell, index]));
  const shown = (): Cell[] => cells.filter((cell) => cell.shown);

  // Hover and keyboard focus share the same moving surface.
  glide(field, { items: '.icon-cell', hover: true });

  // The featured prints use the same detail stage and return to their own place.
  for (const link of root.querySelectorAll<HTMLAnchorElement>('[data-feature]')) {
    const glyph = link.querySelector<SVGSVGElement>('svg');
    const cell = cells.find((item) => item.slug === link.dataset.feature);
    if (!glyph || !cell) continue;
    const target = { slug: cell.slug, name: cell.name, glyph, button: link };
    link.addEventListener('pointerenter', () => stage.interest(cell.slug));
    link.addEventListener('focus', () => stage.interest(cell.slug));
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      stage.open(target);
    });
  }

  // Where each cell's centre lies in the field, read from the layout once it has changed.
  let stale = true;
  const measure = (): void => {
    if (!stale) return;
    stale = false;
    for (const cell of cells) {
      if (!cell.shown) continue;
      cell.x = cell.button.offsetLeft + cell.button.offsetWidth / 2;
      cell.y = cell.button.offsetTop + cell.button.offsetHeight / 2;
    }
  };
  new ResizeObserver(() => {
    stale = true;
  }).observe(field);

  // Plays come due on animation frames: a ripple's farther icons later, an entering icon in its turn.
  type Kind = 'hover' | 'ripple' | 'wave' | 'trail' | 'enter';
  const due: { at: number; cell: Cell; kind: Kind; strength: number }[] = [];
  const playing = new Set<Cell>();
  const visible = new Set<Cell>();
  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const cell = byButton.get(entry.target as HTMLElement);
      if (!cell) continue;
      if (entry.isIntersecting) visible.add(cell);
      else {
        visible.delete(cell);
        if (playing.delete(cell)) {
          cell.glyph.removeAttribute('data-playing');
          cell.playingUntil = 0;
        }
      }
    }
  });
  for (const cell of cells) visibility.observe(cell.button);
  // The front of a ripple or a wave: the moment an icon is struck it takes the brand's colour, then the ink of a play.
  const struck = new Map<Cell, number>();
  let frame = 0;
  const fire = (cell: Cell, kind: Kind, strength: number, now: number): void => {
    if (kind === 'enter') {
      if (!cell.shown) return;
      // Not before the growing field has reached the place it lands in, so it never sits over what follows the field.
      if (!height.resting && cell.y + cell.button.offsetHeight / 2 > height.value) {
        schedule(cell, now + 16, 'enter');
        return;
      }
      cell.presence.to(1, SPRING.pop);
      return;
    }
    if (!cell.shown || cell.lent || (kind === 'wave' && (!visible.has(cell) || calm()))) return;
    // Keep the full gesture on the icon beneath the pointer. Its neighbours
    // answer with a small lift so the actual action remains easy to follow.
    if (kind !== 'ripple' && now >= cell.playingUntil) {
      cell.glyph.setAttribute('data-playing', '');
      cell.playingUntil = now + cell.ms;
      playing.add(cell);
    }
    if (kind !== 'ripple' && kind !== 'wave' && !calm()) {
      cell.button.setAttribute('data-struck', '');
      struck.set(cell, now + 200);
    }
    if (kind === 'wave') {
      // A single transform on the tile leaves the SVG tracks independent.
      cell.button.animate(
        { transform: ['none', 'translateY(-7px) scale(1.08)', 'translateY(1px) scale(.99)', 'none'] },
        { duration: 470, easing: 'ease-out' },
      );
    } else if (kind !== 'hover') strike(cell.swell, (kind === 'trail' ? 4.4 : 3.2) * strength ** 2);
  };
  const tick = (now: number): void => {
    for (let i = due.length - 1; i >= 0; i--) {
      const item = due[i];
      if (!item || item.at > now) continue;
      due.splice(i, 1);
      fire(item.cell, item.kind, item.strength, now);
    }
    // A play that has run its course lets go of its attribute, so the next one starts without a reflow.
    for (const cell of playing) {
      if (now < cell.playingUntil) continue;
      cell.glyph.removeAttribute('data-playing');
      playing.delete(cell);
    }
    for (const [cell, until] of struck) {
      if (now < until) continue;
      cell.button.removeAttribute('data-struck');
      struck.delete(cell);
    }
    frame = due.length > 0 || playing.size > 0 || struck.size > 0 ? requestAnimationFrame(tick) : 0;
  };
  const schedule = (cell: Cell, at: number, kind: Kind, strength = 1): void => {
    due.push({ at, cell, kind, strength });
    if (!frame) frame = requestAnimationFrame(tick);
  };

  /** A ripple from (x, y) in the field: each armed icon in reach plays once, later the farther it is. */
  const ripple = (x: number, y: number, reach = REACH): void => {
    if (calm()) return;
    measure();
    const now = performance.now();
    for (const cell of cells) {
      if (!cell.shown || cell.leaving) continue;
      const distance = Math.hypot(cell.x - x, cell.y - y);
      if (distance > reach) {
        // Left well behind, it may play again when the pointer comes back: that is a new pass.
        if (distance > reach * 1.5) cell.armed = true;
        continue;
      }
      if (!cell.armed) continue;
      cell.armed = false;
      schedule(cell, now + distance / SPREAD, 'ripple', 1 - (distance / reach) * 0.65);
    }
  };
  const rearm = (): void => {
    for (const cell of cells) cell.armed = true;
  };
  const local = (event: PointerEvent): [number, number] => {
    const box = field.getBoundingClientRect();
    return [event.clientX - box.left, event.clientY - box.top];
  };

  // A mouse or a pen: the ripple follows the pointer, once a frame.
  let pointer: [number, number] | null = null;
  let following = 0;
  const follow = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') return;
    pointer = local(event);
    if (following) return;
    following = requestAnimationFrame(() => {
      following = 0;
      if (pointer) ripple(...pointer);
    });
  };
  field.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'touch' || calm()) return;
    const cell = cellAt(event.target);
    // Keep a quick pass playing to the end even after the pointer leaves the tile.
    if (cell && cell !== cellAt(event.relatedTarget)) schedule(cell, performance.now(), 'hover');
    follow(event);
  });
  field.addEventListener('pointermove', follow);
  field.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') rearm();
  });

  // A finger: a tap ripples from where it landed; a sideways drag leaves a trail; up or down is the page's scroll.
  let touch: { id: number; x: number; y: number; time: number; last: [number, number]; sideways: boolean } | null =
    null;
  const trailed = new Set<Cell>();
  const trail = (from: [number, number], to: [number, number]): void => {
    if (calm()) return;
    measure();
    const now = performance.now();
    const [ax, ay] = from;
    const [bx, by] = to;
    const length = Math.hypot(bx - ax, by - ay) || 1;
    const reach = (shown()[0]?.button.offsetWidth ?? 56) * 0.8;
    for (const cell of cells) {
      if (!cell.shown || cell.leaving || trailed.has(cell)) continue;
      // The distance from the cell to the finger's path on this move.
      const along = Math.max(0, Math.min(1, ((cell.x - ax) * (bx - ax) + (cell.y - ay) * (by - ay)) / length ** 2));
      const distance = Math.hypot(cell.x - (ax + along * (bx - ax)), cell.y - (ay + along * (by - ay)));
      if (distance > reach) continue;
      trailed.add(cell);
      schedule(cell, now + distance / SPREAD, 'trail', 1 - (distance / reach) * 0.5);
    }
  };
  field.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    const at = local(event);
    touch = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      last: at,
      sideways: false,
    };
    trailed.clear();
  });
  field.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'touch' || !touch || event.pointerId !== touch.id) return;
    const dx = event.clientX - touch.x;
    const dy = event.clientY - touch.y;
    if (!touch.sideways) {
      if (Math.hypot(dx, dy) < 10) return;
      // Up or down: the page scrolls, and the browser takes the finger back.
      if (Math.abs(dy) >= Math.abs(dx)) {
        touch = null;
        return;
      }
      touch.sideways = true;
    }
    const at = local(event);
    trail(touch.last, at);
    touch.last = at;
  });
  field.addEventListener('pointerup', (event) => {
    if (event.pointerType !== 'touch' || !touch || event.pointerId !== touch.id) return;
    const { sideways, time } = touch;
    const moved = Math.hypot(event.clientX - touch.x, event.clientY - touch.y);
    const box = field.getBoundingClientRect();
    const landed: [number, number] = [touch.x - box.left, touch.y - box.top];
    touch = null;
    // A drag was for the trail, not to open an icon; a resting finger read a name, which the tip already handles.
    if (sideways) swallowClick();
    else if (moved < 10 && event.timeStamp - time < 450) {
      rearm();
      ripple(...landed, TAP_REACH);
    }
  });
  field.addEventListener('pointercancel', () => {
    touch = null;
  });

  // Choosing an icon: a click, a tap, or Enter and Space on the focused one. What the stage shows of it is asked for
  // as soon as it may be chosen: a pointer resting on it, focus, or a press.
  field.addEventListener('click', (event) => {
    const cell = cellAt(event.target);
    if (cell?.shown) stage.open(cell);
  });
  let resting = 0;
  field.addEventListener('pointerover', (event) => {
    window.clearTimeout(resting);
    const cell = cellAt(event.target);
    if (cell && event.pointerType !== 'touch') resting = window.setTimeout(() => stage.interest(cell.slug), 140);
  });
  field.addEventListener('pointerdown', (event) => {
    const cell = cellAt(event.target);
    if (cell) stage.interest(cell.slug);
  });

  // One tab stop for the whole field; the arrows move it across the grid, Home and End along a row.
  let active: Cell | undefined = cells.find((cell) => cell.shown);
  if (active) active.button.tabIndex = 0;
  const activate = (cell: Cell | undefined): void => {
    if (!cell || cell === active) return;
    if (active) active.button.tabIndex = -1;
    cell.button.tabIndex = 0;
    active = cell;
  };
  field.addEventListener('focusin', (event) => {
    const cell = cellAt(event.target);
    activate(cell);
    if (cell) stage.interest(cell.slug);
  });
  field.addEventListener('keydown', (event) => {
    const cell = cellAt(event.target);
    if (!cell || event.altKey || event.metaKey) return;
    const list = shown();
    const at = list.indexOf(cell);
    const columns = Math.max(1, getComputedStyle(field).gridTemplateColumns.split(' ').length);
    const step = getComputedStyle(field).direction === 'rtl' ? -1 : 1;
    const row = at - (at % columns);
    const moves: Record<string, number> = {
      ArrowRight: at + step,
      ArrowLeft: at - step,
      ArrowDown: at + columns,
      ArrowUp: at - columns,
      Home: event.ctrlKey ? 0 : row,
      End: event.ctrlKey ? list.length - 1 : row + columns - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = list[Math.max(0, Math.min(list.length - 1, next))];
    activate(target);
    if (!target) return;
    target.button.focus({ preventScroll: true });
    // The tools stick under the bar, so the icon is brought clear of them, not merely onto the screen.
    const clear = (root.querySelector('.icon-tools')?.getBoundingClientRect().bottom ?? 0) + 8;
    const box = target.button.getBoundingClientRect();
    if (box.top < clear) window.scrollBy({ top: box.top - clear, behavior: 'instant' });
    else if (box.bottom > window.innerHeight - 8) {
      window.scrollBy({ top: box.bottom - window.innerHeight + 8, behavior: 'instant' });
    }
  });

  // The set: a search by name and tags, a category, both kept in the address.
  let category = 'all';
  let words: string[] = [];
  const matches = (cell: Cell): boolean =>
    (category === 'all' || cell.group === category) && matchesIcon(cell.keywords, words);
  // Its size comes measured, read before the search writes anything, so pinning a cell forces no layout.
  const pin = (cell: Cell, x: number, y: number, width: number, height: number): void => {
    Object.assign(cell.button.style, {
      position: 'absolute',
      left: `${x}px`,
      top: `${y}px`,
      width: `${width}px`,
      height: `${height}px`,
    });
    cell.button.inert = true;
  };
  function unpin(cell: Cell): void {
    for (const property of ['position', 'left', 'top', 'width', 'height']) cell.button.style.removeProperty(property);
    cell.button.inert = false;
  }
  // The field's height springs to the new set's, so what follows it slides rather than jumps.
  let shrinking = 0;
  const height = new Spring(0, {
    onUpdate: (value) => {
      field.style.height = `${value}px`;
    },
    onRest: () => field.style.removeProperty('height'),
  });

  let announce = 0;
  let loaded = false;
  const tally = (total: number, instant: boolean): void => {
    if (instant) {
      count.textContent = String(total);
      count.dataset.value = String(total);
    } else void roll(count, total);
    noun.textContent = total === 1 ? 'icon' : 'icons';
    window.clearTimeout(announce);
    // Said once the set stops changing, not at every letter, and not for the set the page opened with.
    if (loaded) {
      announce = window.setTimeout(
        () => {
          status.textContent = total === 0 ? 'No icons match' : `${total} ${total === 1 ? 'icon' : 'icons'}`;
        },
        instant ? 0 : 450,
      );
    }
    loaded = true;
    // With a category chosen, the words say where nothing matched: another category may hold what was searched for.
    const message = empty.querySelector('[data-icon-empty-words]');
    const where = groups
      .querySelector('input:checked')
      ?.closest('label')
      ?.querySelector('.icon-rail-name')?.textContent;
    if (message && total === 0) {
      message.textContent =
        category === 'all' || !where ? 'No icon matches that search.' : `No icon in ${where} matches that search.`;
    }
    if (total > 0) empty.hidden = true;
    else if (empty.hidden) {
      empty.hidden = false;
      if (!instant)
        void animate(empty, { opacity: [0, 1], translate: ['0 8px', '0 0'] }, { duration: 260, easing: EASE_OUT });
    }
  };

  const rearrange = (moving: boolean): void => {
    const next = new Set(cells.filter(matches));
    const typed = words.join(' ');
    const score = new Map<Cell, number>();
    // Where each cell is drawn now, flying cells included, before anything moves.
    const before = new Map<Cell, [x: number, y: number, width: number, height: number]>();
    const from = field.getBoundingClientRect().height;
    for (const cell of cells) {
      if (cell.button.hidden) continue;
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = cell.button;
      before.set(cell, [offsetLeft + cell.dx.value, offsetTop + cell.dy.value, offsetWidth, offsetHeight]);
    }
    const box = field.getBoundingClientRect();
    const seen = (y: number): boolean => y > -box.top - 120 && y < innerHeight - box.top + 120;
    for (const cell of cells) {
      if (next.has(cell)) {
        if (cell.leaving) {
          cell.leaving = false;
          unpin(cell);
        }
        const slug = cell.slug.replaceAll('-', ' ');
        const labels = cell.button.dataset.variants?.split('|') ?? [];
        // The search terms find a design; its own name, accents and all, is what the cell shows.
        const names = cell.button.dataset.labels?.split('|') ?? labels;
        const ids = cell.button.dataset.designs?.split('|') ?? [];
        const id = ids.indexOf(words.join('-'));
        const alt = id >= 0 ? id : labels.indexOf(typed);
        const exact = typed === slug || typed === cell.name.toLowerCase();
        preview(cell, Math.max(0, alt));
        const named = alt > 0 ? `${names[alt]} icon` : `${cell.name} icon`;
        if (cell.button.getAttribute('aria-label') !== named) cell.button.setAttribute('aria-label', named);
        if (typed) score.set(cell, exact ? 0 : alt >= 0 ? 1 : slug.startsWith(typed) ? 2 : 3);
        const label = cell.button.querySelector('.icon-name');
        const text = alt > 0 ? (names[alt] ?? cell.name).replace(/^./, (c) => c.toUpperCase()) : cell.name;
        if (label && label.textContent !== text) label.textContent = text;
        cell.shown = true;
        cell.button.hidden = false;
        continue;
      }
      if (!cell.shown) continue;
      cell.shown = false;
      const at = before.get(cell);
      if (moving && at && seen(at[1])) {
        // It shrinks away where it is drawn, out of the grid, so the rest can take their places at once.
        pin(cell, ...at);
        cell.leaving = true;
        cell.dx.jump(0);
        cell.dy.jump(0);
        cell.presence.to(0, SPRING.snappy);
      } else {
        cell.button.hidden = true;
        cell.settle();
      }
    }
    // Reorder the actual buttons so the visual, focus and reading orders stay together.
    const sorted = [...cells].sort(
      (a, b) => (score.get(a) ?? 3) - (score.get(b) ?? 3) || (originalOrder.get(a) ?? 0) - (originalOrder.get(b) ?? 0),
    );
    if (sorted.some((cell, i) => cell !== cells[i])) {
      cells.splice(0, cells.length, ...sorted);
      let nextButton: HTMLElement | null = null;
      for (let index = cells.length - 1; index >= 0; index--) {
        const cell = cells[index];
        if (!cell) continue;
        if (cell.button.nextElementSibling !== nextButton) field.insertBefore(cell.button, nextButton);
        nextButton = cell.button;
      }
    }
    stale = true;
    measure();
    const list = shown();
    if (!active?.shown || document.activeElement === query) activate(list[0]);
    tally(list.length, !moving);
    counts(!moving);
    if (!moving) {
      // Everything lands at once, a cell still leaving from an earlier change included.
      window.clearTimeout(shrinking);
      for (const cell of cells) {
        if (cell.leaving) {
          cell.leaving = false;
          cell.button.hidden = true;
          unpin(cell);
        }
        cell.settle();
      }
      height.stop();
      field.style.removeProperty('height');
      return;
    }
    const now = performance.now();
    const rtl = getComputedStyle(field).direction === 'rtl';
    for (const cell of list) {
      const at = before.get(cell);
      const x = cell.button.offsetLeft;
      const y = cell.button.offsetTop;
      if (at && (seen(at[1]) || seen(y))) {
        // It flies from where it was drawn, and keeps any speed it had.
        cell.dx.value = at[0] - x;
        cell.dy.value = at[1] - y;
        cell.dx.to(0, SPRING.smooth);
        cell.dy.to(0, SPRING.smooth);
        if (cell.presence.target < 1) cell.presence.to(1, SPRING.pop);
        changed(cell);
      } else if (!at && seen(y)) {
        // It pops in where it lands, in a sweep from the field's first corner.
        cell.settle();
        cell.presence.jump(0);
        const inline = rtl ? field.clientWidth - cell.x : cell.x;
        schedule(cell, now + Math.min((inline * 0.45 + cell.y) / 2.4, 420), 'enter');
      } else cell.settle();
    }
    // The height runs from what was drawn to what the new set needs; a shrinking field waits a beat for what leaves.
    window.clearTimeout(shrinking);
    field.style.removeProperty('height');
    const to = field.getBoundingClientRect().height;
    if (Math.abs(to - from) < 1 && height.resting) return;
    if (height.resting) height.jump(from);
    field.style.height = `${height.value}px`;
    if (to < from) shrinking = window.setTimeout(() => height.to(to, SPRING.smooth), 90);
    else height.to(to, SPRING.smooth);
  };

  const remember = (): void => {
    const url = new URL(location.href);
    const text = query.value.trim();
    if (text) url.searchParams.set('q', text);
    else url.searchParams.delete('q');
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    history.replaceState(history.state, '', url);
  };
  const choose = (moving: boolean): void => {
    words = searchTerms(query.value.trim().replace(/^icon-/i, ''));
    if (loaded && field.getBoundingClientRect().top < 0) {
      root.querySelector('[data-icon-tools]')?.parentElement?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    rearrange(moving && !calm());
    remember();
  };

  // The categories: a list beside the field on wide screens, its plate resting on the one chosen, and a select above the
  // field on narrower ones. Both show the one choice; whichever changes it, the other follows.
  const radios = [...groups.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const plate = glide(groups, {
    items: 'label',
    selected: () => groups.querySelector('input:checked')?.closest('label'),
  });
  const pick = (value: string, instant: boolean): void => {
    category = radios.some((radio) => radio.value === value) ? value : 'all';
    for (const radio of radios) radio.checked = radio.value === category;
    picker.value = category;
    plate.select({ instant });
  };
  // Typing rearranges on the springs as it goes; a category chosen with the keys lands at once.
  query.addEventListener('input', () => choose(true));
  groups.addEventListener('change', (event) => {
    const radio = event.target;
    if (!(radio instanceof HTMLInputElement) || !radio.checked) return;
    pick(radio.value, byKeyboard());
    choose(!byKeyboard());
  });
  picker.addEventListener('change', () => {
    pick(picker.value, true);
    choose(!byKeyboard());
  });
  root.querySelector('[data-icon-reset]')?.addEventListener('click', () => {
    query.value = '';
    pick('all', byKeyboard());
    choose(!byKeyboard());
    query.focus();
  });

  // Each category's count follows the search: how many of its icons the words find.
  const tallies = new Map(
    [...groups.querySelectorAll<HTMLElement>('[data-icon-group-count]')].map((element) => [
      element.dataset.iconGroupCount ?? '',
      element,
    ]),
  );
  function counts(instant: boolean): void {
    const found = new Map<string, number>([['all', 0]]);
    for (const cell of cells) {
      if (!matchesIcon(cell.keywords, words)) continue;
      found.set('all', (found.get('all') ?? 0) + 1);
      found.set(cell.group, (found.get(cell.group) ?? 0) + 1);
    }
    for (const [group, element] of tallies) {
      const total = found.get(group) ?? 0;
      element.closest('label')?.toggleAttribute('data-empty', total === 0);
      if (element.dataset.value === String(total) || (!element.dataset.value && element.textContent === String(total)))
        continue;
      if (instant) {
        element.textContent = String(total);
        element.dataset.value = String(total);
      } else void roll(element, total);
    }
  }

  // The address restores a set: the page's first lines hid what it leaves out, and this brings the rest in line.
  const address = new URL(location.href).searchParams;
  query.value = address.get('q') ?? query.value;
  pick(address.get('category') ?? 'all', true);
  const chosen = groups.querySelector('input:checked')?.closest('label');
  if (chosen) reveal(chosen, groups, { top: 8 });
  choose(false);

  // Sweep just the viewport. A stagger caps simultaneous SVG work on phones
  // and preserves the diagonal order at any scroll position.
  wave.addEventListener('click', () => {
    if (calm() || due.some((pending) => pending.kind === 'wave')) return;
    const now = performance.now();
    const direction = getComputedStyle(field).direction === 'rtl' ? -1 : 1;
    const gap = matchMedia('(pointer: coarse)').matches ? 195 : 95;
    const order = [...visible]
      .filter((cell) => cell.shown && !cell.leaving)
      .map((cell) => {
        const rect = cell.button.getBoundingClientRect();
        return { cell, distance: rect.left * direction + rect.top * 0.65 };
      });
    order.sort((a, b) => a.distance - b.distance);
    for (const [index, { cell }] of order.entries()) schedule(cell, now + index * gap, 'wave');
  });

  return {
    lend: (icon) => {
      const cell = byButton.get(icon.button);
      if (!cell) {
        icon.glyph.style.visibility = 'hidden';
        return;
      }
      cell.lent = true;
      cell.glyph.style.visibility = 'hidden';
    },
    restore: (icon, pop) => {
      const cell = byButton.get(icon.button);
      if (!cell) {
        icon.glyph.style.removeProperty('visibility');
        return;
      }
      cell.lent = false;
      cell.glyph.style.removeProperty('visibility');
      if (pop && !calm()) {
        cell.presence.jump(0.35);
        cell.presence.to(1, SPRING.pop);
      }
    },
  };
}
