import { SPRING, Spring } from '../crumza/lib/motion';
import { at, curves, type Place } from './curves';

/** A moment on the chart. */
export interface Moment {
  /** Its value; null when there is none, as for an hour that has not come yet. */
  readonly value: number | null;
  /** Its value and its name as they are read out. */
  readonly said: string;
  readonly full: string;
  /** Its name under the line, for the few that have one there, and whether that is left out where it is narrow. */
  readonly name?: string;
  readonly spare?: boolean;
}

/** The value a line has at `x`, between the places it is known at. */
function along(line: readonly Place[], x: number): number {
  const next = line.findIndex(([place]) => place >= x);
  const [b, a] = [line[next], line[next - 1]];
  if (!b) return line.at(-1)?.[1] ?? 0;
  return a ? a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) : b[1];
}

export interface LineChart {
  /** Draws other numbers: the line bends from what it showed to them. `top` is the value at the top of the scale. */
  show(moments: readonly Moment[], top: number, scale: (value: number) => string, label: string): void;
}

/**
 * A line of numbers over time. A pointer, a finger or the arrow keys pick a moment and read it out; at rest its dot
 * marks the last one. The part still under way, today or this hour, is drawn in dashes, since its number is not final.
 */
export function lineChart(chart: HTMLElement): LineChart {
  const find = <T extends Element>(selector: string): T => {
    const found = chart.querySelector<T>(selector);
    if (!found) throw new Error(`The chart has no ${selector}`);
    return found;
  };
  const plot = find<HTMLElement>('.stats-plot');
  const scale = find<HTMLElement>('.stats-scale');
  const slots = find<HTMLElement>('.stats-slots');
  const [area, line, running] = [...plot.querySelectorAll('path')];
  const value = find<HTMLElement>('.stats-readout strong');
  const name = find<HTMLElement>('.stats-readout span');

  // The moments that have a value, and the line through them: as it is drawn, what it bends from and what it bends to,
  // across 0 to 100 and up 0 to 1.
  let known: readonly Moment[] = [];
  let drawn: Place[] = [];
  let from: number[] = [];
  let to: Place[] = [];
  let picked = -1;

  /** Puts the dot on the picked moment, or on the last one there is. */
  const mark = (): void => {
    const [x, y] = drawn[picked] ?? drawn.at(-1) ?? [100, 0];
    plot.style.setProperty('--x', String(x / 100));
    plot.style.setProperty('--y', String(y));
  };
  const paint = (): void => {
    const places = drawn.map(([x, y]): Place => [x, 100 - y * 100]);
    const parts = curves(places);
    const [first, last, before] = [places[0], places.at(-1), places.at(-2)];
    const start = first ? `M${at(first[0])} ${at(first[1])}` : '';
    area?.setAttribute('d', first && last ? `${start}${parts.join('')}L${at(last[0])} 100L${at(first[0])} 100Z` : '');
    line?.setAttribute('d', start + parts.slice(0, -1).join(''));
    running?.setAttribute('d', before ? `M${at(before[0])} ${at(before[1])}${parts.at(-1)}` : '');
    mark();
  };
  const spring = new Spring(1, {
    config: SPRING.smooth,
    precision: 0.001,
    element: chart,
    onUpdate: (share) => {
      drawn = to.map(([x, y], i) => [x, (from[i] ?? 0) + (y - (from[i] ?? 0)) * share]);
      paint();
    },
  });

  /** Picks a moment by its place among the known ones, or none, and says it. */
  const pick = (index: number): void => {
    const moment = known[index];
    picked = moment ? index : -1;
    plot.toggleAttribute('data-picked', Boolean(moment));
    if (moment) {
      value.textContent = moment.said;
      name.textContent = moment.full;
    }
    const heard = moment ?? known.at(-1);
    chart.setAttribute('aria-valuenow', String(moment ? index : Math.max(0, known.length - 1)));
    chart.setAttribute('aria-valuetext', heard ? `${heard.full}: ${heard.said}` : 'Nothing yet');
    mark();
  };
  const within = (index: number): number => Math.min(known.length - 1, Math.max(0, index));

  const under = (event: PointerEvent): void => {
    const box = plot.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const far = to.map(([place]) => Math.abs(place - x));
    const nearest = far.indexOf(Math.min(...far));
    if (nearest !== picked) pick(nearest);
  };
  plot.addEventListener('pointerdown', under);
  plot.addEventListener('pointermove', under);
  for (const type of ['pointerleave', 'pointercancel']) plot.addEventListener(type, () => pick(-1));
  chart.addEventListener('blur', () => pick(-1));
  chart.addEventListener('focus', () => chart.matches(':focus-visible') && pick(known.length - 1));
  chart.addEventListener('keydown', (event) => {
    const here = picked < 0 ? known.length - 1 : picked;
    const moves: Readonly<Record<string, number>> = {
      ArrowRight: here + 1,
      ArrowUp: here + 1,
      ArrowLeft: here - 1,
      ArrowDown: here - 1,
      PageUp: here + 7,
      PageDown: here - 7,
      Home: 0,
      End: known.length - 1,
    };
    const next = moves[event.key];
    if (next === undefined || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    pick(within(next));
  });

  const label = (words: string, place: string, position: number): HTMLElement => {
    const span = document.createElement('span');
    span.textContent = words;
    span.style.setProperty(place, String(position));
    return span;
  };
  return {
    show(moments, top, write, called) {
      const across = (i: number): number => (moments.length > 1 ? (i / (moments.length - 1)) * 100 : 100);
      const before = known;
      known = moments.filter(({ value }) => value !== null);
      to = moments.flatMap(({ value }, i): Place[] => (value === null ? [] : [[across(i), value / top]]));
      from = to.map(([x]) => (drawn.length > 0 ? along(drawn, x) : 0));
      chart.setAttribute('aria-label', called);
      chart.setAttribute('aria-valuemax', String(Math.max(0, known.length - 1)));
      scale.replaceChildren(...[1, 0.5, 0].map((share) => label(write(top * share), '--y', share)));
      slots.replaceChildren(
        ...moments.flatMap(({ name, spare = false }, i) => {
          if (!name) return [];
          const span = label(name, '--x', across(i) / 100);
          span.toggleAttribute('data-spare', spare);
          return [span];
        }),
      );
      spring.jump(0);
      spring.to(1);
      // Fresh numbers for the same moments leave the one being read where it is.
      pick(before.length === known.length ? picked : -1);
    },
  };
}
