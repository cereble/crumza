import { announce } from '../lib/announce.ts';
import { composing, emit, label, localeOf, reveal, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { roll } from '../lib/motion/effects.ts';
import { byKeyboard, calm, type Disposer, dragHold, uniqueId } from '../lib/motion/env.ts';
import { type Edges, edgePlate } from '../lib/motion/plate.ts';
import {
  type At,
  cellName,
  columnName,
  editText,
  formatValue,
  impliedFormat,
  parseCell,
  rangeName,
  readPaste,
  Sheet,
  span,
  toRaw,
} from './spreadsheet-model.ts';

export { columnName, parseCell } from './spreadsheet-model.ts';

/** What `cz:select` carries from a spreadsheet: the active cell's name and the range, such as A1 and A1:C4. */
export interface CellSelectDetail {
  readonly ref: string;
  readonly range: string;
}
/** One cell a change wrote: its name, what it holds now, and what it shows. */
export interface CellWrite {
  readonly ref: string;
  readonly raw: string;
  readonly value: string;
}
/**
 * What `cz:change` carries: the first cell written (the only one for a typed edit, the top left of a paste or a
 * cleared range), the range written, such as A1:C4, and every cell in it.
 */
export interface CellChangeDetail extends CellWrite {
  readonly range: string;
  readonly cells: readonly CellWrite[];
}

/** How far one key press widens or narrows a column. */
const NUDGE = 8;
const NARROWEST = 32;

/**
 * A spreadsheet (`.cz-spreadsheet` around a table: a header row of column letters, then rows that start with their
 * number in a `th`). Cells keep what was typed in `data-raw` (a number, words, or a formula such as `=SUM(B2:B6)`,
 * with SUM, AVERAGE, MIN, MAX and COUNT over ranges, cell names and + − × ÷) and show it formatted by `data-format`
 * (money or percent) in the page's language. Arrows move (Shift extends, Cmd or Ctrl jumps to the edge), Tab and
 * Enter move on, typing or F2 or a double-click edits, Delete clears, Ctrl Space and Shift Space take the column or
 * the row, Alt Shift and the side arrows widen or narrow the column, and copying and pasting carry tab-separated rows.
 * Clicking a column letter or a row number takes it whole; dragging a letter's edge widens the column. On a touch
 * screen a tap takes a cell, a letter or a number, a swipe scrolls, and a finger that rests on a cell drags out a
 * range. With `data-formula="id"`, that `.cz-formula` shows the active cell and edits it. A cell edited in the page's
 * language reads back as the same number, and closing an edit that changed nothing writes nothing. What the cells hold
 * is the sheet's value: an edit stays when the behaviour is undone. Fires `cz:select` and `cz:change`; the words it
 * reads out come from `data-label-*` on the root.
 */
export function spreadsheet(root: HTMLElement): Disposer {
  const table = root.querySelector('table');
  if (!table) return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);

  // A grid for assistive technology: the focusable root is the grid, the table only lays it out, and every row, header
  // and cell says what it is.
  if (!root.hasAttribute('tabindex')) t.attr(root, 'tabindex', '0');
  t.attr(root, 'role', 'grid');
  t.attr(root, 'aria-multiselectable', 'true');
  t.attr(table, 'role', 'presentation');

  const sheet = new Sheet();
  let rows: HTMLTableRowElement[] = [];
  let grid: HTMLTableCellElement[][] = [];
  const places = new Map<Element, At>();
  const cell = ({ r, c }: At): HTMLTableCellElement | undefined => grid[r]?.[c];
  const height = (): number => grid.length;
  const width = (): number => grid[0]?.length ?? 0;
  const letters = (): HTMLElement[] => [...table.querySelectorAll<HTMLElement>(':scope > thead > tr > th')];
  // The cells marked selected, so a new selection changes only the cells that join or leave it.
  let chosen: { from: At; to: At } | null = null;
  // What each cell held and showed when the sheet first drew it. What the cells hold and show is the sheet's value, as
  // a select's choice is: a cell that holds or shows something else when the behaviour is undone, by an edit, a paste
  // or the page's own write, keeps it, written back once the recorder has put back everything else. A page with no
  // edits is left exactly as it was.
  const firsts = new WeakMap<HTMLTableCellElement, { readonly raw: string; readonly text: string }>();

  /** Reads the table: its rows and cells, once, and what every cell holds. */
  const read = (): void => {
    rows = [...table.querySelectorAll<HTMLTableRowElement>(':scope > tbody > tr')];
    grid = rows.map((tr) => [...tr.querySelectorAll<HTMLTableCellElement>(':scope > td')]);
    places.clear();
    for (const tr of table.querySelectorAll(':scope > thead > tr')) t.attr(tr, 'role', 'row');
    for (const th of letters()) t.attr(th, 'role', 'columnheader');
    rows.forEach((tr, r) => {
      t.attr(tr, 'role', 'row');
      const number = tr.querySelector(':scope > th');
      if (number) t.attr(number, 'role', 'rowheader');
      grid[r]?.forEach((td, c) => {
        places.set(td, { r, c });
        if (td.dataset.raw === undefined) t.attr(td, 'data-raw', td.textContent?.trim() ?? '');
        t.attr(td, 'role', 'gridcell');
        t.attr(td, 'aria-selected', 'false');
      });
    });
    sheet.load(grid.map((row) => row.map((td) => td.dataset.raw ?? '')));
    chosen = null;
  };

  /** The span that holds a cell's shown value, so a roll moves the words and never the cell. */
  const holder = (td: HTMLElement): HTMLElement => {
    let value = td.querySelector<HTMLElement>(':scope > .cz-spreadsheet-value');
    if (!value) {
      for (const node of [...td.childNodes]) t.place(node, null);
      value = t.made(document.createElement('span'));
      value.className = 'cz-spreadsheet-value';
      td.append(value);
    }
    return value;
  };
  /** Shows the cells' values; with `animate`, the ones that change roll into place. */
  const show = (cells: Iterable<At>, animate: boolean): void => {
    const locale = localeOf(root);
    const rolls = animate && !calm(root);
    for (const at of cells) {
      const td = cell(at);
      if (!td) continue;
      const raw = sheet.raw(at);
      const value = sheet.value(at);
      const text = formatValue(value, {
        format: td.dataset.format || impliedFormat(raw),
        currency: td.dataset.currency,
        locale,
      });
      const type = typeof value === 'number' ? 'number' : 'text';
      if (td.dataset.type !== type) t.attr(td, 'data-type', type);
      if (td.hasAttribute('data-formula') !== raw.startsWith('='))
        t.attr(td, 'data-formula', raw.startsWith('=') ? '' : null);
      if (!firsts.has(td)) firsts.set(td, { raw, text });
      const was = td.dataset.value ?? '';
      const words = holder(td);
      if (was === text && words.textContent === text) continue;
      t.attr(td, 'data-value', text);
      if (rolls && was !== '') void roll(words, text);
      else {
        words.textContent = text;
        words.dataset.value = text;
      }
    }
  };
  const everyCell = function* (): Generator<At> {
    for (let r = 0; r < height(); r++) for (let c = 0; c < (grid[r]?.length ?? 0); c++) yield { r, c };
  };
  read();
  show(everyCell(), false);

  // Selection: the active cell, and the anchor a range grows from.
  let active: At = { r: 0, c: 0 };
  let anchor: At = { r: 0, c: 0 };
  const clamp = (at: At): At => ({
    r: Math.max(0, Math.min(height() - 1, at.r)),
    c: Math.max(0, Math.min(width() - 1, at.c)),
  });
  const cursor = t.made(document.createElement('div'));
  cursor.className = 'cz-spreadsheet-cursor';
  const range = t.made(document.createElement('div'));
  range.className = 'cz-spreadsheet-range';
  root.append(range, cursor);
  const frameOf = (a: At, b: At): Edges => {
    const { from, to } = span(a, b);
    const first = cell(from);
    const last = cell(to);
    if (!first || !last) return { l: 0, t: 0, r: 0, b: 0 };
    return {
      l: table.offsetLeft + first.offsetLeft - 1,
      t: table.offsetTop + first.offsetTop - 1,
      r: table.offsetLeft + last.offsetLeft + last.offsetWidth,
      b: table.offsetTop + last.offsetTop + last.offsetHeight,
    };
  };
  // One plate each for the active cell and the range: the edge in front leads and the edge behind lags.
  const cursorPlate = edgePlate(cursor);
  const rangePlate = edgePlate(range);
  let placed = false;
  const formula = root.dataset.formula ? document.getElementById(root.dataset.formula) : null;
  const formulaRef = formula?.querySelector<HTMLElement>('.cz-formula-ref');
  const formulaInput = formula?.querySelector<HTMLInputElement>('.cz-formula-input');
  const refWords = formulaRef?.textContent ?? '';

  /** Draws the selection where it is: the frames and the lit headers. A resize repaints only this. */
  const paint = (instant: boolean): void => {
    const many = active.r !== anchor.r || active.c !== anchor.c;
    // A range grows out of its anchor: it starts on the anchor cell's frame the first time it shows.
    if (many && !('shown' in range.dataset)) rangePlate.move(frameOf(anchor, anchor), { instant: true });
    rangePlate.move(frameOf(anchor, active), { instant: instant && placed, stretch: true });
    range.toggleAttribute('data-shown', many);
    cursorPlate.move(frameOf(active, active), { instant, stretch: true });
    placed = true;
    const { from, to } = span(anchor, active);
    letters().forEach((th, i) => {
      const lit = i > 0 && i - 1 >= from.c && i - 1 <= to.c;
      if (th.hasAttribute('data-lit') !== lit) t.attr(th, 'data-lit', lit ? '' : null);
    });
    rows.forEach((tr, r) => {
      const number = tr.querySelector(':scope > th');
      const lit = r >= from.r && r <= to.r;
      if (number && number.hasAttribute('data-lit') !== lit) t.attr(number, 'data-lit', lit ? '' : null);
    });
  };

  const mark = (box: { from: At; to: At }, value: string, skip: { from: At; to: At } | null): void => {
    for (let r = box.from.r; r <= box.to.r; r++) {
      for (let c = box.from.c; c <= box.to.c; c++) {
        if (skip && r >= skip.from.r && r <= skip.to.r && c >= skip.from.c && c <= skip.to.c) continue;
        const td = cell({ r, c });
        if (td) t.attr(td, 'aria-selected', value);
      }
    }
  };

  let saying = 0;
  /** Draws the selection, tells assistive technology and the page about it, and scrolls the active cell into view. */
  const select = (): void => {
    paint(!placed || calm(root) || byKeyboard());
    const now = span(anchor, active);
    if (chosen) mark(chosen, 'false', now);
    mark(now, 'true', chosen);
    chosen = now;
    const td = cell(active);
    if (td && !td.id) t.attr(td, 'id', uniqueId('cz-cell'));
    t.attr(root, 'aria-activedescendant', td?.id ?? null);
    if (formulaRef) formulaRef.textContent = cellName(active);
    if (formulaInput && document.activeElement !== formulaInput) {
      formulaInput.value = editText(sheet.raw(active), localeOf(root));
    }
    // Only the grid scrolls, keeping clear of its frozen letters and numbers.
    const head = table.querySelector<HTMLElement>(':scope > thead');
    const numbers = table.querySelector<HTMLElement>(':scope > tbody > tr > th');
    if (td) reveal(td, root, { top: head?.offsetHeight ?? 0, start: numbers?.offsetWidth ?? 0 });
    const many = active.r !== anchor.r || active.c !== anchor.c;
    const detail: CellSelectDetail = { ref: cellName(active), range: rangeName(anchor, active) };
    emit(root, 'cz:select', detail);
    // A range is read out once it settles; one cell is read out by the grid as it becomes active.
    window.clearTimeout(saying);
    if (many) {
      saying = window.setTimeout(() => {
        const words = label(root, 'selected', { range: detail.range, from: cellName(now.from), to: cellName(now.to) });
        announce(words);
      }, 250);
    }
  };
  const go = (to: At, extend = false): void => {
    active = clamp(to);
    if (!extend) anchor = { ...active };
    select();
  };
  select();

  /** Writes cells, works out what depends on them, rolls whatever changed, and tells the page. */
  const write = (entries: readonly (readonly [At, string])[], say: 'changed' | 'cleared' | 'pasted'): void => {
    const inside = entries.filter(([at]) => cell(at));
    if (inside.length === 0) return;
    const changed = sheet.setMany(inside);
    const cells: CellWrite[] = [];
    for (const [at, raw] of inside) {
      const td = cell(at);
      if (td) td.dataset.raw = raw;
    }
    show([...inside.map(([at]) => at), ...changed], true);
    for (const [at] of inside) {
      cells.push({ ref: cellName(at), raw: sheet.raw(at), value: cell(at)?.dataset.value ?? '' });
    }
    const first = cells[0] as CellWrite;
    const from = { ...inside[0]?.[0] } as { r: number; c: number };
    const to = { ...from };
    for (const [{ r, c }] of inside) {
      from.r = Math.min(from.r, r);
      from.c = Math.min(from.c, c);
      to.r = Math.max(to.r, r);
      to.c = Math.max(to.c, c);
    }
    const detail: CellChangeDetail = { ...first, range: rangeName(from, to), cells };
    emit(root, 'cz:change', detail);
    if (formulaInput && document.activeElement !== formulaInput) {
      formulaInput.value = editText(sheet.raw(active), localeOf(root));
    }
    const words =
      say === 'changed'
        ? label(root, 'changed', { cell: first.ref, value: first.value })
        : say === 'cleared'
          ? label(root, 'cleared', { range: detail.range })
          : label(root, 'pasted', { range: detail.range });
    announce(words);
  };
  const writeOne = (at: At, raw: string): void => write([[at, raw.trim()]], 'changed');

  // Editing in place: a field over the cell.
  let editor: { readonly input: HTMLInputElement; cancel(): void } | null = null;
  const edit = (start?: string): void => {
    const td = cell(active);
    if (!td || editor) return;
    const box = frameOf(active, active);
    const at = { ...active };
    const input = document.createElement('input');
    input.className = 'cz-spreadsheet-editor';
    // What the cell shows while it is edited; closing it on these same words writes nothing and tells no one.
    const opened = editText(sheet.raw(at), localeOf(root));
    input.value = start ?? opened;
    const name = label(root, 'edit', { cell: cellName(at) });
    input.setAttribute('aria-label', name);
    Object.assign(input.style, {
      translate: `${box.l + 1}px ${box.t + 1}px`,
      width: `${box.r - box.l - 1}px`,
      height: `${box.b - box.t - 1}px`,
      textAlign: td.dataset.type === 'number' && start === undefined ? 'end' : 'start',
    });
    root.append(input);
    input.focus({ preventScroll: true });
    if (start === undefined) input.select();
    const listening = new AbortController();
    let done = false;
    // `away` is where focus went when the editor lost it: the grid takes focus back only when it went nowhere or stays
    // in the sheet, so a click on another field, such as the formula bar, keeps focus there. The keys always hand it
    // back to the grid.
    const finish = (keep: boolean, then?: At, away?: EventTarget | null): void => {
      if (done) return;
      done = true;
      editor = null;
      listening.abort();
      if (keep && input.value !== opened) writeOne(at, toRaw(input.value, localeOf(root)));
      input.remove();
      if (!(away instanceof Node) || root.contains(away)) root.focus({ preventScroll: true });
      if (then) go(then);
    };
    editor = {
      input,
      cancel: () => {
        done = true;
        editor = null;
        listening.abort();
        input.remove();
      },
    };
    input.addEventListener(
      'keydown',
      (event) => {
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
      },
      { signal: listening.signal },
    );
    input.addEventListener('blur', (event) => finish(true, undefined, event.relatedTarget), {
      signal: listening.signal,
    });
  };

  const cols = (): HTMLTableColElement[] => [...table.querySelectorAll<HTMLTableColElement>(':scope > colgroup > col')];
  // A column's width as written on its col, which a table stretched to fill its grid draws wider: changes start from
  // it, so a column never jumps by the stretch as it starts to change.
  const widthOf = (col: HTMLTableColElement, head: HTMLElement): number =>
    Number.parseFloat(col.style.width) || head.offsetWidth;
  /** Widens (or narrows, with a negative `by`) the columns from `first` to `last`. */
  const widen = (first: number, last: number, by: number): void => {
    const heads = letters();
    const list = cols();
    let width = 0;
    for (let c = first; c <= last; c++) {
      const col = list[c + 1];
      const head = heads[c + 1];
      if (!col || !head) continue;
      width = Math.max(NARROWEST, widthOf(col, head) + by);
      t.style(col, 'width', `${width}px`);
    }
    paint(true);
    const words = width ? label(root, 'resized', { column: columnName(active.c), width }) : '';
    announce(words);
  };

  /** Takes every cell from the anchor to the active cell, as a block. */
  const cellsOf = (a: At, b: At): At[] => {
    const { from, to } = span(a, b);
    const out: At[] = [];
    for (let r = from.r; r <= to.r; r++) for (let c = from.c; c <= to.c; c++) out.push({ r, c });
    return out;
  };

  root.addEventListener(
    'keydown',
    (event) => {
      if (event.target !== root || composing(event)) return;
      const meta = event.metaKey || event.ctrlKey;
      // Left and right swap on a right-to-left page, where the next column is on the left.
      const ahead = rtl(root) ? -1 : 1;
      const side = event.key === 'ArrowRight' ? ahead : event.key === 'ArrowLeft' ? -ahead : 0;
      if (side !== 0 && event.altKey && event.shiftKey) {
        event.preventDefault();
        const { from, to } = span(anchor, active);
        // The arrow that points out of the column's end side widens it.
        widen(from.c, to.c, side * NUDGE);
        return;
      }
      if (event.key === ' ' && (event.ctrlKey || event.shiftKey) && !event.altKey && !event.metaKey) {
        event.preventDefault();
        // Ctrl Space takes the whole columns of the selection; Shift Space its whole rows.
        if (event.ctrlKey) {
          anchor = { r: height() - 1, c: anchor.c };
          active = { r: 0, c: active.c };
        } else {
          anchor = { r: anchor.r, c: width() - 1 };
          active = { r: active.r, c: 0 };
        }
        select();
        return;
      }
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
        ArrowRight: step(0, side),
        ArrowLeft: step(0, side),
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
        // At the first or the last column Tab leaves the grid, as it leaves any other control.
        const next = active.c + (event.shiftKey ? -1 : 1);
        if (next < 0 || next >= width()) return;
        event.preventDefault();
        go({ r: active.r, c: next });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (event.shiftKey) go({ r: active.r - 1, c: active.c });
        else edit();
      } else if (event.key === 'F2') {
        event.preventDefault();
        edit();
      } else if (event.key === 'Delete' || event.key === 'Backspace') {
        event.preventDefault();
        write(
          cellsOf(anchor, active).map((at) => [at, ''] as const),
          'cleared',
        );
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
      const { from, to } = span(anchor, active);
      const lines: string[] = [];
      for (let r = from.r; r <= to.r; r++) {
        const values: string[] = [];
        for (let c = from.c; c <= to.c; c++) values.push(cell({ r, c })?.dataset.value ?? '');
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
      const locale = localeOf(root);
      const entries: [At, string][] = [];
      readPaste(text).forEach((line, dr) => {
        line.forEach((value, dc) => {
          entries.push([{ r: active.r + dr, c: active.c + dc }, toRaw(value, locale)]);
        });
      });
      write(entries, entries.length === 1 ? 'changed' : 'pasted');
    },
    { signal },
  );

  // Pointer: press a cell to make it active, drag to take a range; letters and numbers take a column or a row.
  const atOf = (element: Element | null): At | null => {
    const td = element?.closest('td');
    return (td && places.get(td)) ?? null;
  };
  // Every drag below ends when its pointer lifts or the page takes it back to scroll.
  const follow = (
    event: PointerEvent,
    moved: (next: PointerEvent) => void,
    stop: (ended: PointerEvent) => void,
  ): void => {
    const on = (next: PointerEvent): void => {
      if (next.pointerId === event.pointerId) moved(next);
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
      if (event.button !== 0 || editor?.input.contains(event.target as Node)) return;
      const target = event.target instanceof Element ? event.target : null;
      const resize = target?.closest('.cz-spreadsheet-resize');
      const header = target?.closest('th');
      if (resize && header) {
        event.preventDefault();
        const col = cols()[letters().indexOf(header)];
        const start = event.clientX;
        const from = col ? widthOf(col, header) : header.offsetWidth;
        // The handle sits on the column's end side: right on a left-to-right page, left on a right-to-left one.
        const ahead = rtl(root) ? -1 : 1;
        follow(
          event,
          (moved) => {
            if (col) t.style(col, 'width', `${Math.max(NARROWEST, from + (moved.clientX - start) * ahead)}px`);
            paint(true);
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
        const index = letters().indexOf(header) - 1;
        if (index >= 0) {
          tapped(() => {
            anchor = { r: height() - 1, c: index };
            active = { r: 0, c: index };
            select();
          });
        }
        return;
      }
      if (header?.closest('tbody')) {
        const r = rows.indexOf(header.closest('tr') as HTMLTableRowElement);
        tapped(() => {
          anchor = { r, c: width() - 1 };
          active = { r, c: 0 };
          select();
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
  for (const th of letters().slice(1)) {
    const handle = t.made(document.createElement('span'));
    handle.className = 'cz-spreadsheet-resize';
    handle.setAttribute('aria-hidden', 'true');
    th.append(handle);
  }

  /** Reads the whole table again and shows it; the selection starts over at the first cell, or keeps its place. */
  const reload = (restart: boolean): void => {
    read();
    show(everyCell(), false);
    active = restart ? { r: 0, c: 0 } : clamp(active);
    anchor = restart ? { r: 0, c: 0 } : clamp(anchor);
    select();
    watcher.takeRecords();
  };
  // A page may change cells itself: what a cell holds or how it shows, or the rows. A cell is worked out again from
  // its data-raw; new or removed rows read the table again.
  const watcher = new MutationObserver((records) => {
    let again = false;
    const touched = new Set<HTMLTableCellElement>();
    for (const record of records) {
      if (record.type === 'childList') {
        const node = record.target;
        if (node === table || (node instanceof Element && node.matches('thead, tbody, tr'))) again = true;
      } else if (record.target instanceof HTMLTableCellElement && places.has(record.target)) {
        touched.add(record.target);
      }
    }
    if (again) {
      reload(false);
      return;
    }
    if (touched.size === 0) return;
    const entries: [At, string][] = [];
    const ats: At[] = [];
    for (const td of touched) {
      const at = places.get(td) as At;
      ats.push(at);
      const raw = td.dataset.raw ?? '';
      if (raw !== sheet.raw(at)) entries.push([at, raw]);
    }
    show([...ats, ...sheet.setMany(entries)], true);
  });
  watcher.observe(table, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['data-raw', 'data-format', 'data-currency'],
  });

  // A workbook can replace the existing cells' data-raw values in a batch, then ask for one refresh, which starts the
  // selection, the formula bar and the status over at the first cell.
  root.addEventListener('cz:sheet-refresh', () => reload(true), { signal });

  // A page sets a cell by dispatching cz:cell-set with { ref, raw }, as if it were typed.
  root.addEventListener(
    'cz:cell-set',
    (event) => {
      const { ref, raw } = (event as CustomEvent<{ ref: string; raw: string }>).detail ?? {};
      const at = ref ? parseCell(ref) : null;
      if (at && raw !== undefined) writeOne(at, raw);
    },
    { signal },
  );
  formulaInput?.addEventListener(
    'keydown',
    (event) => {
      if (composing(event)) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        // The words the bar showed for the cell, unchanged, write nothing and tell no one.
        const locale = localeOf(root);
        if (formulaInput.value !== editText(sheet.raw(active), locale))
          writeOne(active, toRaw(formulaInput.value, locale));
        root.focus({ preventScroll: true });
      } else if (event.key === 'Escape') {
        formulaInput.value = editText(sheet.raw(active), localeOf(root));
        root.focus({ preventScroll: true });
      }
    },
    { signal },
  );
  // A resize moves the frames to where the cells are now, and nothing else: no event, no scroll.
  const resized = new ResizeObserver(() => paint(true));
  resized.observe(table);
  return () => {
    editor?.cancel();
    window.clearTimeout(saying);
    hold.destroy();
    watcher.disconnect();
    resized.disconnect();
    cursorPlate.stop();
    rangePlate.stop();
    if (formulaRef) formulaRef.textContent = refWords;
    const changed = grid.flat().flatMap((td) => {
      const first = firsts.get(td);
      const now = { td, raw: td.dataset.raw ?? '', text: td.dataset.value ?? '' };
      return first && (first.raw !== now.raw || first.text !== now.text) ? [{ ...now, first }] : [];
    });
    controller.abort();
    for (const { td, raw, text, first } of changed) {
      if (raw !== first.raw) td.setAttribute('data-raw', raw);
      if (text !== first.text) td.textContent = text;
    }
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-spreadsheet', attach: spreadsheet };
