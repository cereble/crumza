import { sum } from './scrub.ts';

/**
 * The spreadsheet's model, with no page in it: what each cell holds, what it works out to and how it shows. Values are
 * worked out once and kept; a dependency graph says which cells read which, so an edit works out again only the cells
 * that depend on it. The behaviour in spreadsheet.ts draws it; React and plain HTML share it, and its tests pin it.
 */

/** A cell's place: its zero-based row and column. */
export interface At {
  readonly r: number;
  readonly c: number;
}

/** What a cell works out to: a number, its words, or an error code. */
export type Value = number | string;

/** Shown by cells that refer to themselves, directly or round a loop, and by every cell that reads one. */
export const CYCLE = '#CYCLE';
/** Shown by a formula that cannot be worked out, such as `=A1+`. */
export const ERROR = '#ERROR';

const isError = (value: Value): boolean => value === CYCLE || value === ERROR;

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

/** A cell's name: B4. */
export const cellName = ({ r, c }: At): string => `${columnName(c)}${r + 1}`;

/** The cells between two corners, top left first. */
export function span(a: At, b: At): { readonly from: At; readonly to: At } {
  return {
    from: { r: Math.min(a.r, b.r), c: Math.min(a.c, b.c) },
    to: { r: Math.max(a.r, b.r), c: Math.max(a.c, b.c) },
  };
}

/** A range's name: A1:C4, or one cell's name when it is one cell. */
export function rangeName(a: At, b: At = a): string {
  const { from, to } = span(a, b);
  return from.r === to.r && from.c === to.c ? cellName(from) : `${cellName(from)}:${cellName(to)}`;
}

const NUMBER = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i;
const MINUS = /[\u2212\u2012\u2013\uFE63\uFF0D]/g;
const CURRENCY = /\p{Sc}/gu;
// A percent sign at either end, as languages write it on either side: the Latin one, the Arabic one and the wide one.
const PERCENT = /^[%\u066a\uff05]\s*|\s*[%\u066a\uff05]$/;
// The marks that only steer the direction of text, which Intl writes around numbers in Arabic, Persian and Hebrew.
const STEERING = /\p{Cf}/gu;
const DIGIT = /\p{Nd}/gu;

/** A stored number with its percent, currency, grouping and plus taken out, as code writes it; the minus kept. */
const plainOf = (text: string): string =>
  text.replace(PERCENT, '').replace(CURRENCY, '').replace(/[,\s]/g, '').replace(MINUS, '-');

/**
 * What a stored cell (`data-raw`) works out to when it is not a formula: a number, written as code writes one, with
 * grouping commas, a currency sign or a percent sign allowed (50% is 0.5); otherwise its words.
 */
export function readRaw(raw: string): Value {
  const text = raw.trim();
  if (text === '') return '';
  const percent = PERCENT.test(text);
  const plain = plainOf(text);
  if (!NUMBER.test(plain)) return text;
  const number = Number(plain) / (percent ? 100 : 1);
  return Number.isFinite(number) ? number : text;
}

const values = new Map<string, string>();
/**
 * A digit of any script as the Latin digit it stands for. Unicode keeps the digits of every script in runs of ten,
 * zero first, and where runs sit back to back they still start at a zero, so a digit's place in its run is its value.
 */
function latin(digit: string): string {
  let found = values.get(digit);
  if (found === undefined) {
    const code = digit.codePointAt(0) ?? 0;
    let start = code;
    while (start > 0 && /\p{Nd}/u.test(String.fromCodePoint(start - 1))) start -= 1;
    found = String((code - start) % 10);
    values.set(digit, found);
  }
  return found;
}

/** The format a stored number implies when its cell names none: a percent typed as one shows as one. */
export function impliedFormat(raw: string): 'percent' | undefined {
  const text = raw.trim();
  return PERCENT.test(text) && typeof readRaw(text) === 'number' ? 'percent' : undefined;
}

const languages = new Map<string, string | undefined>();
/** The language as Intl takes it; a tag Intl refuses (en_US) falls back to the browser's own. */
function language(locale?: string): string | undefined {
  if (!locale) return undefined;
  if (!languages.has(locale)) {
    try {
      languages.set(locale, Intl.NumberFormat.supportedLocalesOf(locale).length > 0 ? locale : undefined);
    } catch {
      languages.set(locale, undefined);
    }
  }
  return languages.get(locale);
}

const marks = new Map<string, { readonly group: string; readonly decimal: string }>();
/** The grouping and decimal marks a language writes numbers with. */
function marksOf(locale?: string): { readonly group: string; readonly decimal: string } {
  const key = locale ?? '';
  let found = marks.get(key);
  if (!found) {
    const parts = new Intl.NumberFormat(language(locale)).formatToParts(12345.6);
    found = {
      group: parts.find((part) => part.type === 'group')?.value ?? ',',
      decimal: parts.find((part) => part.type === 'decimal')?.value ?? '.',
    };
    marks.set(key, found);
  }
  return found;
}

/**
 * What a person typed or pasted, as the cell stores it: a number written in the page's language (1.234,5 in German,
 * what the cell showed when it was copied) becomes one written as code writes it (1234.5), a percent keeps its sign,
 * and words and formulas stay as they are.
 */
export function toRaw(text: string, locale?: string): string {
  const typed = text.trim();
  if (typed === '' || typed.startsWith('=')) return typed;
  const { group, decimal } = marksOf(locale);
  // Digits of any script read as Latin ones, as a page in Arabic or Hindi shows them.
  const read = typed.replace(STEERING, '').replace(DIGIT, latin).trim();
  const percent = PERCENT.test(read);
  let plain = read.replace(PERCENT, '').replace(CURRENCY, '').trim().replace(MINUS, '-');
  plain = /\s/.test(group) ? plain.replace(/\s/g, '') : plain.replaceAll(group, '');
  plain = plain.replaceAll(decimal, '.');
  // The digits stay as typed, so a long number keeps every one of them.
  if (!NUMBER.test(plain) || !Number.isFinite(Number(plain))) return typed;
  return `${plain}${percent ? '%' : ''}`;
}

/**
 * What a stored cell shows while it is edited: any number it holds with the page's decimal mark and no grouping, a
 * percent keeping its sign, so `toRaw` reads it back as the same number in every language; else what it holds.
 */
export function editText(raw: string, locale?: string): string {
  if (typeof readRaw(raw) !== 'number') return raw;
  const text = raw.trim();
  const plain = plainOf(text).replace(/^\+/, '');
  return `${plain.replace('.', marksOf(locale).decimal)}${PERCENT.test(text) ? '%' : ''}`;
}

/** How a cell shows its value: `data-format` (money or percent), `data-currency` and the page's language. */
export interface FormatOptions {
  readonly format?: string | undefined;
  readonly currency?: string | undefined;
  readonly locale?: string | undefined;
}

const formatters = new Map<string, Intl.NumberFormat>();
function formatter(options: Intl.NumberFormatOptions, locale?: string): Intl.NumberFormat {
  const key = `${locale ?? ''} ${JSON.stringify(options)}`;
  let found = formatters.get(key);
  if (!found) {
    try {
      found = new Intl.NumberFormat(language(locale), options);
    } catch {
      // A currency Intl does not know shows as a plain number rather than breaking the sheet.
      found = new Intl.NumberFormat(language(locale));
    }
    formatters.set(key, found);
  }
  return found;
}

/** A value as its cell shows it, through Intl in the page's language. Words and error codes show as they are. */
export function formatValue(value: Value, { format, currency, locale }: FormatOptions = {}): string {
  if (typeof value !== 'number') return value;
  if (format === 'money') return formatter({ style: 'currency', currency: currency || 'USD' }, locale).format(value);
  if (format === 'percent') return formatter({ style: 'percent', maximumFractionDigits: 1 }, locale).format(value);
  return formatter(Number.isInteger(value) ? {} : { maximumFractionDigits: 4 }, locale).format(value);
}

/**
 * Where a quoted cell that starts at `at` ends: the index of its closing quote, or -1 when it is not one, because the
 * quote never closes or words follow it before the next tab or line. Two quotes inside stand for one.
 */
function closing(text: string, at: number): number {
  for (let from = at + 1; ; ) {
    const quote = text.indexOf('"', from);
    if (quote < 0) return -1;
    const next = text[quote + 1];
    if (next === '"') {
      from = quote + 2;
      continue;
    }
    return next === undefined || next === '\t' || next === '\n' ? quote : -1;
  }
}

/**
 * A block copied from a spreadsheet: rows of tab-separated cells. A cell that holds a line break, a tab or a quote
 * comes in quotes, as spreadsheets copy it, with two quotes for one inside. The newline a spreadsheet ends every copy
 * with starts no row of its own.
 */
export function readPaste(text: string): string[][] {
  const source = text.replace(/\r\n?/g, '\n');
  const rows: string[][] = [];
  let row: string[] = [];
  let at = 0;
  for (;;) {
    const quoted = source[at] === '"' ? closing(source, at) : -1;
    let end = quoted + 1;
    if (quoted >= 0) row.push(source.slice(at + 1, quoted).replaceAll('""', '"'));
    else {
      end = at;
      while (end < source.length && source[end] !== '\t' && source[end] !== '\n') end += 1;
      row.push(source.slice(at, end));
    }
    at = end + 1;
    if (source[end] === '\t') continue;
    rows.push(row);
    row = [];
    if (at >= source.length) return rows;
  }
}

/** Rows of cells as a spreadsheet copies them: `readPaste()` reads the same cells back. */
export function writeCopy(rows: readonly (readonly string[])[]): string {
  const lines = rows.map((row) =>
    row.map((cell) => (/[\t\n\r"]/.test(cell) ? `"${cell.replaceAll('"', '""')}"` : cell)).join('\t'),
  );
  // A last row that is empty would read as the newline a copy ends with, so it gets one of its own.
  if (lines.length > 1 && lines.at(-1) === '') lines.push('');
  return lines.join('\n');
}

const FUNCTIONS: Readonly<Record<string, (values: number[]) => number>> = {
  SUM: (values) => values.reduce((a, b) => a + b, 0),
  AVERAGE: (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0),
  MIN: (values) => (values.length ? Math.min(...values) : 0),
  MAX: (values) => (values.length ? Math.max(...values) : 0),
  COUNT: (values) => values.length,
};

/** A formula read once: its text between references, the references, and every cell it reads. */
interface Formula {
  readonly parts: readonly (string | { readonly fn?: string; readonly cells: readonly number[] })[];
  readonly reads: readonly number[];
}

const REFERENCE = /\b(SUM|AVERAGE|MIN|MAX|COUNT)\(\s*([A-Z]+\d+)\s*:\s*([A-Z]+\d+)\s*\)|\b([A-Z]+\d+)\b/gi;

/**
 * A grid of cells. Give it what each cell holds, row by row; ask for values; set cells and learn which values changed.
 *
 * ```ts
 * const sheet = new Sheet([['1', '=A1*2']]);
 * sheet.value({ r: 0, c: 1 }); // 2
 * sheet.set({ r: 0, c: 0 }, '5'); // [{ r: 0, c: 0 }, { r: 0, c: 1 }]
 * ```
 */
export class Sheet {
  #rows = 0;
  #cols = 0;
  #raw: string[] = [];
  #formula: (Formula | null)[] = [];
  #memo: (Value | undefined)[] = [];
  #dependents: (Set<number> | undefined)[] = [];

  constructor(raws: readonly (readonly string[])[] = []) {
    this.load(raws);
  }

  /** How many rows and columns it has. */
  get rows(): number {
    return this.#rows;
  }
  get cols(): number {
    return this.#cols;
  }

  /** Replaces every cell, row by row. */
  load(raws: readonly (readonly string[])[]): void {
    this.#rows = raws.length;
    this.#cols = raws.reduce((most, row) => Math.max(most, row.length), 0);
    const size = this.#rows * this.#cols;
    this.#raw = new Array<string>(size).fill('');
    this.#formula = new Array<Formula | null>(size).fill(null);
    this.#memo = new Array<Value | undefined>(size).fill(undefined);
    this.#dependents = new Array<Set<number> | undefined>(size).fill(undefined);
    raws.forEach((row, r) => {
      row.forEach((raw, c) => {
        this.#raw[r * this.#cols + c] = raw;
      });
    });
    for (let i = 0; i < size; i++) this.#link(i);
  }

  #index({ r, c }: At): number {
    return r >= 0 && c >= 0 && r < this.#rows && c < this.#cols ? r * this.#cols + c : -1;
  }

  #at(i: number): At {
    return { r: Math.floor(i / this.#cols), c: i % this.#cols };
  }

  /** What a cell holds, as typed: a number, words or a formula. */
  raw(at: At): string {
    const i = this.#index(at);
    return i < 0 ? '' : (this.#raw[i] ?? '');
  }

  /** What a cell works out to. A cell outside the grid is empty. */
  value(at: At): Value {
    const i = this.#index(at);
    return i < 0 ? '' : this.#evaluate(i);
  }

  /** Sets one cell. Returns the cells whose values changed, in reading order. */
  set(at: At, raw: string): At[] {
    return this.setMany([[at, raw]]);
  }

  /** Sets several cells at once, as a paste does. Returns the cells whose values changed, in reading order. */
  setMany(entries: readonly (readonly [At, string])[]): At[] {
    const written = entries.map(([at]) => this.#index(at)).filter((i) => i >= 0);
    // Everything that reads a written cell, however far down, is worked out again, and nothing else. Who reads a cell
    // does not change by writing it, so this is known before the writes.
    const dirty = new Set<number>(written);
    const queue = [...written];
    for (let next = queue.pop(); next !== undefined; next = queue.pop()) {
      for (const reader of this.#dependents[next] ?? []) {
        if (dirty.has(reader)) continue;
        dirty.add(reader);
        queue.push(reader);
      }
    }
    const before = new Map<number, Value>();
    for (const i of dirty) before.set(i, this.#evaluate(i));
    for (const [at, raw] of entries) {
      const i = this.#index(at);
      if (i < 0) continue;
      this.#unlink(i);
      this.#raw[i] = raw;
      this.#link(i);
    }
    for (const i of dirty) this.#memo[i] = undefined;
    const changed: number[] = [];
    for (const i of dirty) if (this.#evaluate(i) !== before.get(i)) changed.push(i);
    return changed.sort((a, b) => a - b).map((i) => this.#at(i));
  }

  /** Reads a cell's formula, once, and records the cells it reads. */
  #link(i: number): void {
    const raw = this.#raw[i] ?? '';
    if (!raw.startsWith('=')) {
      this.#formula[i] = null;
      return;
    }
    const parts: Formula['parts'][number][] = [];
    const reads = new Set<number>();
    const body = raw.slice(1);
    let last = 0;
    for (const match of body.matchAll(REFERENCE)) {
      const [whole, fn, a, b, one] = match;
      parts.push(body.slice(last, match.index));
      last = (match.index ?? 0) + whole.length;
      const cells: number[] = [];
      if (fn && a && b) {
        const from = parseCell(a);
        const to = parseCell(b);
        if (from && to) {
          // Only the part of a range inside the grid holds cells.
          const { from: start, to: end } = span(from, to);
          for (let r = Math.max(0, start.r); r <= Math.min(this.#rows - 1, end.r); r++) {
            for (let c = Math.max(0, start.c); c <= Math.min(this.#cols - 1, end.c); c++)
              cells.push(r * this.#cols + c);
          }
        }
        parts.push({ fn: fn.toUpperCase(), cells });
      } else {
        const at = parseCell(one ?? '');
        const index = at ? this.#index(at) : -1;
        if (index >= 0) cells.push(index);
        parts.push({ cells });
      }
      for (const cell of cells) reads.add(cell);
    }
    parts.push(body.slice(last));
    this.#formula[i] = { parts, reads: [...reads] };
    for (const cell of reads) {
      const readers = this.#dependents[cell] ?? new Set<number>();
      readers.add(i);
      this.#dependents[cell] = readers;
    }
  }

  #unlink(i: number): void {
    for (const cell of this.#formula[i]?.reads ?? []) this.#dependents[cell]?.delete(i);
    this.#formula[i] = null;
  }

  /**
   * A cell's value, kept once worked out. Formulas are worked out from the cells they read first, by a stack rather
   * than recursion, so a long chain (a running total down thousands of rows) never runs out of stack. A cell reached
   * again while it is still being worked out closes a loop, and every cell on it shows CYCLE.
   */
  #evaluate(start: number): Value {
    const known = this.#memo[start];
    if (known !== undefined) return known;
    const open = new Set<number>();
    const stack = [start];
    while (stack.length > 0) {
      const i = stack[stack.length - 1] as number;
      if (this.#memo[i] !== undefined) {
        stack.pop();
        continue;
      }
      const formula = this.#formula[i];
      if (!formula) {
        this.#memo[i] = readRaw(this.#raw[i] ?? '');
        stack.pop();
        continue;
      }
      if (!open.has(i)) {
        open.add(i);
        for (const cell of formula.reads) if (this.#memo[cell] === undefined && !open.has(cell)) stack.push(cell);
        continue;
      }
      this.#memo[i] = this.#compute(formula);
      open.delete(i);
      stack.pop();
    }
    return this.#memo[start] as Value;
  }

  /** A formula's value from the values of the cells it reads; one still open is part of a loop. */
  #compute(formula: Formula): Value {
    let text = '';
    for (const part of formula.parts) {
      if (typeof part === 'string') {
        text += part;
        continue;
      }
      const numbers: number[] = [];
      for (const cell of part.cells) {
        const value = this.#memo[cell];
        if (value === undefined) return CYCLE;
        if (isError(value)) return value;
        if (typeof value === 'number') numbers.push(value);
      }
      // A function over a range counts only its numbers; a single cell of words, or an empty one, is 0.
      const worth = part.fn ? (FUNCTIONS[part.fn]?.(numbers) ?? 0) : (numbers[0] ?? 0);
      text += String(worth);
    }
    const result = sum(text);
    return result === null ? ERROR : result;
  }
}

/**
 * What `cz:select` carries from a spreadsheet: the active cell's name, the range, such as A1 and A1:C4, and the
 * range's cells row by row, each what it works out to: a number, or its words.
 */
export interface CellSelectDetail {
  readonly ref: string;
  readonly range: string;
  readonly values: readonly (readonly Value[])[];
}

/**
 * The detail of a selection from `anchor` to `active`. A drag selects on every move and a column can be thousands of
 * cells, so `values` is worked out from the sheet only when something reads it, and then once.
 */
export function selectDetail(sheet: Pick<Sheet, 'value'>, anchor: At, active: At): CellSelectDetail {
  const { from, to } = span(anchor, active);
  let values: Value[][] | undefined;
  return {
    ref: cellName(active),
    range: rangeName(anchor, active),
    get values(): readonly (readonly Value[])[] {
      if (values === undefined) {
        values = [];
        for (let r = from.r; r <= to.r; r++) {
          const row: Value[] = [];
          for (let c = from.c; c <= to.c; c++) row.push(sheet.value({ r, c }));
          values.push(row);
        }
      }
      return values;
    },
  };
}
