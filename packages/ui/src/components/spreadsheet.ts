import { composing, emit, reveal } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { roll } from '../lib/motion/effects.ts';
import { byKeyboard, calm, type Disposer, dragHold } from '../lib/motion/env.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';
import { sum } from './scrub.ts';

/** What `cz:select` carries from a spreadsheet: the active cell's name and the range, such as A1 and A1:C4. */
export interface CellSelectDetail {
  readonly ref: string;
  readonly range: string;
}
/** What `cz:change` carries when a cell changes: its name, what was typed, and what it now shows. */
export interface CellChangeDetail {
  readonly ref: string;
  readonly raw: string;
  readonly value: string;
}

interface At {
  r: number;
  c: number;
}

/** A column's letters: 0 is A, 25 is Z, 26 is AA. */
export function columnName(c: number): string {
  let name = '';
  for (let n = c + 1; n > 0; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + ((n - 1) % 26)) + name;
  return name;
}

/** Reads a cell name such as B4 into a zero-based row and column. */
export function parseCell(ref: string): At | null {
  const match = /^([A-Z]+)(\d+)$/i.exec(ref.trim());
  if (!match) return null;
  let c = 0;
  for (const letter of (match[1] ?? '').toUpperCase()) c = c * 26 + (letter.charCodeAt(0) - 64);
  return { r: Number(match[2]) - 1, c: c - 1 };
}

const FUNCTIONS: Record<string, (values: number[]) => number> = {
  SUM: (values) => values.reduce((a, b) => a + b, 0),
  AVERAGE: (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0),
  MIN: (values) => (values.length ? Math.min(...values) : 0),
  MAX: (values) => (values.length ? Math.max(...values) : 0),
  COUNT: (values) => values.length,
};

/**
 * A spreadsheet (`.cz-spreadsheet` around a table: a header row of column letters, then rows that start with their
 * number in a `th`). Cells keep what was typed in `data-raw` (a number, words, or a formula such as `=SUM(B2:B6)`,
 * with SUM, AVERAGE, MIN, MAX and COUNT over ranges, cell names and + − × ÷) and show it formatted by `data-format`
 * (money or percent). Arrows move (Shift extends, Cmd or Ctrl jumps to the edge), Tab and Enter move on, typing or
 * F2 or a double-click edits, Delete clears, and copying and pasting carry tab-separated rows. Clicking a column
 * letter or a row number takes it whole; dragging a letter's edge widens the column. On a touch screen a tap takes a
 * cell, a letter or a number, a swipe scrolls, and a finger that rests on a cell drags out a range. With
 * `data-formula="id"`, that `.cz-formula` shows the active cell and edits it. Fires `cz:select` and `cz:change`.
 */
export function spreadsheet(root: HTMLElement): Disposer {
  const table = root.querySelector('table');
  if (!table) return () => {};
  if (!root.hasAttribute('tabindex')) root.tabIndex = 0;
  root.setAttribute('role', 'grid');
  const rows = (): HTMLTableRowElement[] => [...table.querySelectorAll<HTMLTableRowElement>('tbody > tr')];
  const cell = ({ r, c }: At): HTMLTableCellElement | null => rows()[r]?.querySelectorAll('td')[c] ?? null;
  const height = (): number => rows().length;
  const width = (): number => rows()[0]?.querySelectorAll('td').length ?? 0;
  const name = ({ r, c }: At): string => `${columnName(c)}${r + 1}`;
  const rawOf = (td: HTMLElement): string => td.dataset.raw ?? td.textContent?.trim() ?? '';
  for (const td of table.querySelectorAll<HTMLElement>('tbody td')) {
    if (td.dataset.raw === undefined) td.dataset.raw = td.textContent?.trim() ?? '';
    td.setAttribute('role', 'gridcell');
  }

  // Values: what a cell works out to, formulas included, with a guard against cells that refer to themselves.
  const worth = (at: At, seen = new Set<string>()): number | string => {
    const td = cell(at);
    if (!td) return 0;
    const raw = rawOf(td);
    if (!raw.startsWith('=')) {
      const number = Number(raw.replace(/[$,%\s]/g, ''));
      return raw !== '' && Number.isFinite(number) ? number : raw;
    }
    const key = name(at);
    if (seen.has(key)) return '#CYCLE';
    seen.add(key);
    const numbers = (from: At, to: At): number[] => {
      const out: number[] = [];
      for (let r = Math.min(from.r, to.r); r <= Math.max(from.r, to.r); r++) {
        for (let c = Math.min(from.c, to.c); c <= Math.max(from.c, to.c); c++) {
          const value = worth({ r, c }, new Set(seen));
          if (typeof value === 'number') out.push(value);
        }
      }
      return out;
    };
    let expression = raw
      .slice(1)
      .replace(
        /\b(SUM|AVERAGE|MIN|MAX|COUNT)\(\s*([A-Z]+\d+)\s*:\s*([A-Z]+\d+)\s*\)/gi,
        (_, fn: string, a: string, b: string) => {
          const from = parseCell(a);
          const to = parseCell(b);
          return from && to ? String(FUNCTIONS[fn.toUpperCase()]?.(numbers(from, to)) ?? 0) : '0';
        },
      );
    expression = expression.replace(/\b([A-Z]+\d+)\b/gi, (ref: string) => {
      const at2 = parseCell(ref);
      const value = at2 ? worth(at2, new Set(seen)) : 0;
      return typeof value === 'number' ? String(value) : '0';
    });
    const result = sum(expression);
    return result === null ? '#ERROR' : result;
  };
  const show = (td: HTMLElement, value: number | string): string => {
    if (typeof value !== 'number') return value;
    const format = td.dataset.format;
    if (format === 'money')
      return value.toLocaleString('en-US', { style: 'currency', currency: td.dataset.currency ?? 'USD' });
    if (format === 'percent') return `${Number((value * 100).toFixed(1))}%`;
    return Number.isInteger(value)
      ? value.toLocaleString('en-US')
      : value.toLocaleString('en-US', { maximumFractionDigits: 4 });
  };
  /** The span that holds a cell's shown value, so a roll moves the words and never the cell. */
  const holder = (td: HTMLElement): HTMLElement => {
    let span = td.querySelector<HTMLElement>(':scope > .cz-spreadsheet-value');
    if (!span) {
      span = document.createElement('span');
      span.className = 'cz-spreadsheet-value';
      td.replaceChildren(span);
    }
    return span;
  };
  /** Shows every cell's value; the ones that change roll into place. */
  const recalc = (animate: boolean): void => {
    rows().forEach((tr, r) => {
      tr.querySelectorAll<HTMLElement>('td').forEach((td, c) => {
        const value = worth({ r, c });
        const text = show(td, value);
        td.dataset.type = typeof value === 'number' ? 'number' : 'text';
        td.toggleAttribute('data-formula', rawOf(td).startsWith('='));
        const was = td.dataset.value ?? '';
        const span = holder(td);
        if (was === text && span.textContent === text) return;
        td.dataset.value = text;
        if (animate && !calm(root) && was !== '') void roll(span, text);
        else {
          span.textContent = text;
          span.dataset.value = text;
        }
      });
    });
  };
  recalc(false);

  // Selection: the active cell, and the anchor a range grows from.
  let active: At = { r: 0, c: 0 };
  let anchor: At = { r: 0, c: 0 };
  const clamp = (at: At): At => ({
    r: Math.max(0, Math.min(height() - 1, at.r)),
    c: Math.max(0, Math.min(width() - 1, at.c)),
  });
  const cursor = document.createElement('div');
  cursor.className = 'cz-spreadsheet-cursor';
  const range = document.createElement('div');
  range.className = 'cz-spreadsheet-range';
  root.append(range, cursor);
  const frameOf = (from: At, to: At): { l: number; t: number; r: number; b: number } => {
    const a = cell({ r: Math.min(from.r, to.r), c: Math.min(from.c, to.c) });
    const z = cell({ r: Math.max(from.r, to.r), c: Math.max(from.c, to.c) });
    if (!a || !z) return { l: 0, t: 0, r: 0, b: 0 };
    return {
      l: table.offsetLeft + a.offsetLeft - 1,
      t: table.offsetTop + a.offsetTop - 1,
      r: table.offsetLeft + z.offsetLeft + z.offsetWidth,
      b: table.offsetTop + z.offsetTop + z.offsetHeight,
    };
  };
  const plate = (element: HTMLElement): Record<'l' | 't' | 'r' | 'b', Spring> => {
    const box = { l: 0, t: 0, r: 0, b: 0 };
    let queued = false;
    const paint = (): void => {
      queued = false;
      element.style.translate = `${box.l}px ${box.t}px`;
      element.style.width = `${Math.max(0, box.r - box.l)}px`;
      element.style.height = `${Math.max(0, box.b - box.t)}px`;
    };
    const edge = (key: keyof typeof box): Spring =>
      new Spring(0, {
        config: SPRING.lead,
        onUpdate: (value) => {
          box[key] = value;
          if (queued) return;
          queued = true;
          queueMicrotask(paint);
        },
      });
    return { l: edge('l'), t: edge('t'), r: edge('r'), b: edge('b') };
  };
  const cursorSprings = plate(cursor);
  const rangeSprings = plate(range);
  let placed = false;
  const move = (
    springs: Record<'l' | 't' | 'r' | 'b', Spring>,
    to: ReturnType<typeof frameOf>,
    instant: boolean,
  ): void => {
    const right = to.l > springs.l.target;
    const down = to.t > springs.t.target;
    for (const key of ['l', 't', 'r', 'b'] as const) {
      if (instant) springs[key].jump(to[key]);
      else {
        const leads = key === 'l' || key === 'r' ? (key === 'r') === right : (key === 'b') === down;
        springs[key].to(to[key], leads ? SPRING.lead : SPRING.lag);
      }
    }
  };
  const formula = root.dataset.formula ? document.getElementById(root.dataset.formula) : null;
  const formulaRef = formula?.querySelector<HTMLElement>('.cz-formula-ref');
  const formulaInput = formula?.querySelector<HTMLInputElement>('.cz-formula-input');
  const paintSelection = (): void => {
    const instant = !placed || calm(root) || byKeyboard();
    // A range grows out of its anchor: it starts on the anchor cell's frame the first time it shows.
    const many = active.r !== anchor.r || active.c !== anchor.c;
    if (many && !('shown' in range.dataset)) move(rangeSprings, frameOf(anchor, anchor), true);
    move(rangeSprings, frameOf(anchor, active), instant && placed);
    range.toggleAttribute('data-shown', many);
    move(cursorSprings, frameOf(active, active), instant);
    placed = true;
    // The headers of what is selected light up.
    const [r0, r1] = [Math.min(anchor.r, active.r), Math.max(anchor.r, active.r)];
    const [c0, c1] = [Math.min(anchor.c, active.c), Math.max(anchor.c, active.c)];
    table.querySelectorAll<HTMLElement>('thead th').forEach((th, i) => {
      th.toggleAttribute('data-lit', i > 0 && i - 1 >= c0 && i - 1 <= c1);
    });
    rows().forEach((tr, r) => {
      tr.querySelector('th')?.toggleAttribute('data-lit', r >= r0 && r <= r1);
    });
    const td = cell(active);
    if (formulaRef) formulaRef.textContent = name(active);
    if (formulaInput && document.activeElement !== formulaInput) formulaInput.value = td ? rawOf(td) : '';
    // Only the grid scrolls, keeping clear of its frozen letters and numbers.
    const letters = table.querySelector('thead');
    const numbers = table.querySelector('tbody th');
    if (td)
      reveal(td, root, { top: letters?.offsetHeight ?? 0, start: (numbers as HTMLElement | null)?.offsetWidth ?? 0 });
    root.setAttribute('aria-activedescendant', td?.id || '');
    const detail: CellSelectDetail = {
      ref: name(active),
      range: many ? `${name({ r: r0, c: c0 })}:${name({ r: r1, c: c1 })}` : name(active),
    };
    emit(root, 'cz:select', detail);
  };
  const go = (to: At, extend = false): void => {
    active = clamp(to);
    if (!extend) anchor = { ...active };
    paintSelection();
  };
  paintSelection();

  /** Sets what a cell holds, works the sheet out again and rolls whatever changed. */
  const write = (at: At, raw: string): void => {
    const td = cell(at);
    if (!td) return;
    td.dataset.raw = raw.trim();
    recalc(true);
    const detail: CellChangeDetail = { ref: name(at), raw: td.dataset.raw, value: td.dataset.value ?? '' };
    emit(root, 'cz:change', detail);
  };

  // Editing in place: a field over the cell.
  let editor: HTMLInputElement | null = null;
  const edit = (start?: string): void => {
    const td = cell(active);
    if (!td || editor) return;
    const box = frameOf(active, active);
    const input = document.createElement('input');
    input.className = 'cz-spreadsheet-editor';
    input.value = start ?? rawOf(td);
    input.setAttribute('aria-label', `Edit ${name(active)}`);
    Object.assign(input.style, {
      translate: `${box.l + 1}px ${box.t + 1}px`,
      width: `${box.r - box.l - 1}px`,
      height: `${box.b - box.t - 1}px`,
      textAlign: td.dataset.type === 'number' && start === undefined ? 'end' : 'start',
    });
    root.append(input);
    editor = input;
    input.focus({ preventScroll: true });
    if (start === undefined) input.select();
    const at = { ...active };
    let done = false;
    const finish = (keep: boolean, then?: At): void => {
      if (done) return;
      done = true;
      editor = null;
      if (keep) write(at, input.value);
      input.remove();
      root.focus({ preventScroll: true });
      if (then) go(then);
    };
    input.addEventListener('keydown', (event) => {
      event.stopPropagation();
      if (composing(event)) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        finish(true, { r: at.r + (event.shiftKey ? -1 : 1), c: at.c });
      } else if (event.key === 'Tab') {
        event.preventDefault();
        finish(true, { r: at.r, c: at.c + (event.shiftKey ? -1 : 1) });
      } else if (event.key === 'Escape') {
        event.preventDefault();
        finish(false);
      }
    });
    input.addEventListener('blur', () => finish(true));
  };

  const controller = new AbortController();
  const { signal } = controller;
  root.addEventListener(
    'keydown',
    (event) => {
      if (event.target !== root || composing(event)) return;
      const meta = event.metaKey || event.ctrlKey;
      const step = (dr: number, dc: number): At =>
        meta
          ? {
              r: dr === 0 ? active.r : dr > 0 ? height() - 1 : 0,
              c: dc === 0 ? active.c : dc > 0 ? width() - 1 : 0,
            }
          : { r: active.r + dr, c: active.c + dc };
      const moves: Record<string, At> = {
        ArrowDown: step(1, 0),
        ArrowUp: step(-1, 0),
        ArrowRight: step(0, 1),
        ArrowLeft: step(0, -1),
        PageDown: { r: active.r + 10, c: active.c },
        PageUp: { r: active.r - 10, c: active.c },
        Home: meta ? { r: 0, c: 0 } : { r: active.r, c: 0 },
        End: meta ? { r: height() - 1, c: width() - 1 } : { r: active.r, c: width() - 1 },
      };
      const to = moves[event.key];
      if (to) {
        event.preventDefault();
        go(to, event.shiftKey);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        go({ r: active.r, c: active.c + (event.shiftKey ? -1 : 1) });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (event.shiftKey) go({ r: active.r - 1, c: active.c });
        else edit();
      } else if (event.key === 'F2') {
        event.preventDefault();
        edit();
      } else if (event.key === 'Delete' || event.key === 'Backspace') {
        event.preventDefault();
        for (let r = Math.min(anchor.r, active.r); r <= Math.max(anchor.r, active.r); r++) {
          for (let c = Math.min(anchor.c, active.c); c <= Math.max(anchor.c, active.c); c++) {
            const td = cell({ r, c });
            if (td) td.dataset.raw = '';
          }
        }
        recalc(true);
        emit(root, 'cz:change', { ref: name(active), raw: '', value: '' });
      } else if (event.key.length === 1 && !meta && !event.altKey) {
        event.preventDefault();
        edit(event.key);
      }
    },
    { signal },
  );
  root.addEventListener(
    'copy',
    (event) => {
      if (editor) return;
      const lines: string[] = [];
      for (let r = Math.min(anchor.r, active.r); r <= Math.max(anchor.r, active.r); r++) {
        const values: string[] = [];
        for (let c = Math.min(anchor.c, active.c); c <= Math.max(anchor.c, active.c); c++) {
          values.push(cell({ r, c })?.dataset.value ?? '');
        }
        lines.push(values.join('\t'));
      }
      event.clipboardData?.setData('text/plain', lines.join('\n'));
      event.preventDefault();
    },
    { signal },
  );
  root.addEventListener(
    'paste',
    (event) => {
      if (editor) return;
      const text = event.clipboardData?.getData('text/plain');
      if (!text) return;
      event.preventDefault();
      text
        .replace(/\r/g, '')
        .split('\n')
        .forEach((line, dr) => {
          line.split('\t').forEach((value, dc) => {
            const td = cell({ r: active.r + dr, c: active.c + dc });
            if (td) td.dataset.raw = value;
          });
        });
      recalc(true);
      emit(root, 'cz:change', { ref: name(active), raw: text, value: '' });
    },
    { signal },
  );

  // Pointer: press a cell to make it active, drag to take a range; letters and numbers take a column or a row.
  const atOf = (element: Element | null): At | null => {
    const td = element?.closest('td');
    const tr = td?.closest('tbody > tr');
    if (!td || !tr) return null;
    return { r: rows().indexOf(tr as HTMLTableRowElement), c: [...tr.querySelectorAll('td')].indexOf(td) };
  };
  // Every drag below ends when its pointer lifts or the page takes it back to scroll.
  const follow = (
    event: PointerEvent,
    move: (moved: PointerEvent) => void,
    stop: (ended: PointerEvent) => void,
  ): void => {
    const on = (moved: PointerEvent): void => {
      if (moved.pointerId === event.pointerId) move(moved);
    };
    const off = (ended: PointerEvent): void => {
      if (ended.pointerId !== event.pointerId) return;
      window.removeEventListener('pointermove', on);
      window.removeEventListener('pointerup', off);
      window.removeEventListener('pointercancel', off);
      stop(ended);
    };
    window.addEventListener('pointermove', on, { signal });
    window.addEventListener('pointerup', off, { signal });
    window.addEventListener('pointercancel', off, { signal });
  };
  const hold = dragHold(root);
  root.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 || editor?.contains(event.target as Node)) return;
      const target = event.target instanceof Element ? event.target : null;
      const resize = target?.closest('.cz-spreadsheet-resize');
      const header = target?.closest('th');
      if (resize && header) {
        event.preventDefault();
        const index = [...(header.parentElement?.children ?? [])].indexOf(header);
        const col = table.querySelectorAll('col')[index];
        const start = event.clientX;
        const from = header.offsetWidth;
        follow(
          event,
          (moved) => {
            const next = `${Math.max(32, from + moved.clientX - start)}px`;
            if (col) col.style.width = next;
            paintSelection();
          },
          () => {},
        );
        return;
      }
      // A mouse or a pen takes what it presses at once. A finger takes it as it lifts, so a swipe only scrolls, or,
      // resting on a cell, takes the cell and drags out a range from it.
      const touch = event.pointerType === 'touch';
      let far = false;
      const tapped = (take: () => void): void => {
        if (!touch) {
          take();
          return;
        }
        follow(
          event,
          (moved) => {
            far ||= Math.hypot(moved.clientX - event.clientX, moved.clientY - event.clientY) > 8;
          },
          (ended) => {
            if (ended.type === 'pointerup' && !far) take();
          },
        );
      };
      root.focus({ preventScroll: true });
      // A column letter or a row number takes the whole line, the active cell at its start.
      if (header?.closest('thead')) {
        const index = [...(header.parentElement?.children ?? [])].indexOf(header) - 1;
        if (index >= 0) {
          tapped(() => {
            anchor = { r: height() - 1, c: index };
            active = { r: 0, c: index };
            paintSelection();
          });
        }
        return;
      }
      if (header?.closest('tbody')) {
        const r = rows().indexOf(header.closest('tr') as HTMLTableRowElement);
        tapped(() => {
          anchor = { r, c: width() - 1 };
          active = { r, c: 0 };
          paintSelection();
        });
        return;
      }
      const at = atOf(target);
      if (!at) return;
      let ready = false;
      const release = hold.press(event, () => {
        ready = true;
        go(at, !touch && event.shiftKey);
      });
      follow(
        event,
        (moved) => {
          far ||= Math.hypot(moved.clientX - event.clientX, moved.clientY - event.clientY) > 8;
          if (!ready) return;
          const over = atOf(document.elementFromPoint(moved.clientX, moved.clientY));
          if (over && (over.r !== active.r || over.c !== active.c)) go(over, true);
        },
        (ended) => {
          release();
          if (!ready && ended.type === 'pointerup' && !far) go(at);
        },
      );
    },
    { signal },
  );
  root.addEventListener(
    'dblclick',
    (event) => {
      const at = atOf(event.target instanceof Element ? event.target : null);
      if (!at) return;
      go(at);
      edit();
    },
    { signal },
  );
  for (const th of [...table.querySelectorAll<HTMLElement>('thead th')].slice(1)) {
    const handle = document.createElement('span');
    handle.className = 'cz-spreadsheet-resize';
    handle.setAttribute('aria-hidden', 'true');
    th.append(handle);
  }

  // A workbook can replace the existing cells' data-raw values in a batch.
  // Recompute once, then reset selection, formula and status to the first cell.
  root.addEventListener(
    'cz:sheet-refresh',
    () => {
      recalc(false);
      go({ r: 0, c: 0 });
    },
    { signal },
  );

  // A page sets a cell by dispatching cz:cell-set with { ref, raw }, as if it were typed.
  root.addEventListener(
    'cz:cell-set',
    (event) => {
      const { ref, raw } = (event as CustomEvent<{ ref: string; raw: string }>).detail ?? {};
      const at = ref ? parseCell(ref) : null;
      if (at && raw !== undefined) write(at, raw);
    },
    { signal },
  );
  formulaInput?.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        write(active, formulaInput.value);
        root.focus({ preventScroll: true });
      } else if (event.key === 'Escape') {
        const td = cell(active);
        formulaInput.value = td ? rawOf(td) : '';
        root.focus({ preventScroll: true });
      }
    },
    { signal },
  );
  const observer = new ResizeObserver(() => paintSelection());
  observer.observe(table);
  return () => {
    controller.abort();
    hold.destroy();
    observer.disconnect();
    for (const spring of [...Object.values(cursorSprings), ...Object.values(rangeSprings)]) spring.stop();
    cursor.remove();
    range.remove();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-spreadsheet', attach: spreadsheet };
