import type { ComponentDoc } from '../types.ts';

const labels =
  'data-label-edit="Edit {cell}" data-label-changed="{cell}: {value}" data-label-cleared="{range} cleared" data-label-pasted="Pasted into {range}" data-label-selected="{from} to {to} selected" data-label-resized="Column {column}, {width} pixels"';

const ROWS = [
  ['Item', 'Cost', 'Share'],
  ['Rent', '1800', '=B2/B6'],
  ['Software', '240', '=B3/B6'],
  ['Travel', '620', '=B4/B6'],
  ['Hardware', '1100', '=B5/B6'],
  ['Total', '=SUM(B2:B5)', '=SUM(C2:C5)'],
];
const FORMATS = ['', 'money', 'percent'];

const body = ROWS.map(
  (row, r) =>
    `      <tr><th scope="row">${r + 1}</th>${row
      .map((raw, c) => `<td data-raw="${raw}"${r > 0 && FORMATS[c] ? ` data-format="${FORMATS[c]}"` : ''}></td>`)
      .join('')}</tr>`,
).join('\n');

const HOURS = [
  ['Mira', '12'],
  ['Ola', '8.5'],
  ['Kofi', '=B1+B2'],
]
  .map(
    (row, r) =>
      `      <tr><th scope="row">${r + 1}</th>${row.map((raw) => `<td data-raw="${raw}"></td>`).join('')}</tr>`,
  )
  .join('\n');

export const spreadsheet: ComponentDoc = {
  slug: 'spreadsheet',
  name: 'Spreadsheet',
  group: 'Display',
  summary:
    'A grid of cells with formulas: the active cell glides, a range grows out of its anchor, values roll as they change and every total that reads them rolls too.',
  examples: [
    {
      layout: 'block',
      description:
        'Each cell keeps what it holds in <code>data-raw</code> and shows it formatted by <code>data-format</code>, in the page’s language. Click a cell and type, or press F2; drag or Shift and an arrow to take a range; click a letter or a number to take a column or a row. The formula bar named by <code>data-formula</code> shows the active cell and edits it. There is no React component: in React, wire the same markup with <code>useBehavior</code>.',
      html: `
<div class="cz-formula" id="budget-formula">
  <span class="cz-formula-ref">A1</span>
  <span class="cz-formula-fx" aria-hidden="true">fx</span>
  <input class="cz-formula-input" aria-label="Cell contents">
</div>
<div class="cz-spreadsheet" data-formula="budget-formula" aria-label="Budget" ${labels} style="block-size: 220px">
  <table>
    <colgroup><col style="width: 44px"><col style="width: 160px"><col style="width: 120px"><col style="width: 120px"></colgroup>
    <thead><tr><th></th><th scope="col"><span>A</span></th><th scope="col"><span>B</span></th><th scope="col"><span>C</span></th></tr></thead>
    <tbody>
${body}
    </tbody>
  </table>
</div>`,
      react: `
import { useId, useRef } from 'react';
import { spreadsheet } from './crumza/components/spreadsheet';
import { useBehavior } from './crumza/lib/react';

const rows = [
  ['Item', 'Cost', 'Share'],
  ['Rent', '1800', '=B2/B6'],
  ['Software', '240', '=B3/B6'],
  ['Travel', '620', '=B4/B6'],
  ['Hardware', '1100', '=B5/B6'],
  ['Total', '=SUM(B2:B5)', '=SUM(C2:C5)'],
];
const formats = [undefined, 'money', 'percent'];

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const formula = useId();
  useBehavior(ref, spreadsheet);
  return (
    <>
      <div className="cz-formula" id={formula}>
        <span className="cz-formula-ref">A1</span>
        <span className="cz-formula-fx" aria-hidden="true">
          fx
        </span>
        <input className="cz-formula-input" aria-label="Cell contents" />
      </div>
      <div
        ref={ref}
        className="cz-spreadsheet"
        data-formula={formula}
        aria-label="Budget"
        data-label-edit="Edit {cell}"
        data-label-changed="{cell}: {value}"
        data-label-cleared="{range} cleared"
        data-label-pasted="Pasted into {range}"
        data-label-selected="{from} to {to} selected"
        data-label-resized="Column {column}, {width} pixels"
        style={{ blockSize: 220 }}
      >
        <table>
          <colgroup>
            {[44, 160, 120, 120].map((width, i) => (
              <col key={i} style={{ width }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th />
              {['A', 'B', 'C'].map((letter) => (
                <th key={letter} scope="col">
                  <span>{letter}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                <th scope="row">{r + 1}</th>
                {row.map((raw, c) => (
                  <td key={c} data-raw={raw} data-format={r > 0 ? formats[c] : undefined} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}`,
    },
    {
      title: 'Sum of the selection',
      layout: 'block',
      description:
        'A status bar that shows the sum and the count of the selection. <code>cz:select</code> carries the range’s <code>values</code>, row by row: a number for a number or a formula that works out to one, the words otherwise, and an empty string for an empty cell.',
      html: `
<div class="cz-spreadsheet" id="hours-sheet" aria-label="Hours" ${labels} style="block-size: 180px">
  <table>
    <colgroup><col style="width: 44px"><col style="width: 160px"><col style="width: 120px"></colgroup>
    <thead><tr><th></th><th scope="col"><span>A</span></th><th scope="col"><span>B</span></th></tr></thead>
    <tbody>
${HOURS}
    </tbody>
  </table>
</div>
<p data-docs-selection="hours-sheet">Sum <output>0</output>, count <output>0</output></p>`,
      code: `
<div class="cz-spreadsheet" id="hours-sheet" aria-label="Hours" ${labels}>
  <table>
    <colgroup><col style="width: 44px"><col style="width: 160px"><col style="width: 120px"></colgroup>
    <thead><tr><th></th><th scope="col"><span>A</span></th><th scope="col"><span>B</span></th></tr></thead>
    <tbody>
${HOURS}
    </tbody>
  </table>
</div>
<p>Sum <output id="hours-sum">0</output>, count <output id="hours-count">0</output></p>

<script type="module">
  const sheet = document.querySelector('#hours-sheet');
  sheet.addEventListener('cz:select', (event) => {
    if (event.target !== sheet) return;
    // Every cell of the range that holds something, and the numbers among them.
    const cells = event.detail.values.flat().filter((value) => value !== '');
    const numbers = cells.filter((value) => typeof value === 'number');
    document.querySelector('#hours-sum').value = numbers.reduce((sum, n) => sum + n, 0).toLocaleString();
    document.querySelector('#hours-count').value = String(cells.length);
  });
</script>`,
      react: `
import { useEffect, useRef, useState } from 'react';
import { type CellSelectDetail, spreadsheet } from './crumza/components/spreadsheet';
import { useBehavior } from './crumza/lib/react';

const rows = [
  ['Mira', '12'],
  ['Ola', '8.5'],
  ['Kofi', '=B1+B2'],
];

export function Example() {
  const ref = useRef<HTMLDivElement>(null);
  const [total, setTotal] = useState({ sum: 0, count: 0 });
  useBehavior(ref, spreadsheet);
  useEffect(() => {
    const sheet = ref.current;
    if (!sheet) return;
    const select = (event: Event): void => {
      if (event.target !== sheet || !(event instanceof CustomEvent)) return;
      // Every cell of the range that holds something, and the numbers among them.
      const cells = (event.detail as CellSelectDetail).values.flat().filter((value) => value !== '');
      const numbers = cells.filter((value): value is number => typeof value === 'number');
      setTotal({ sum: numbers.reduce((sum, n) => sum + n, 0), count: cells.length });
    };
    sheet.addEventListener('cz:select', select);
    return () => sheet.removeEventListener('cz:select', select);
  }, []);
  return (
    <>
      <div
        ref={ref}
        className="cz-spreadsheet"
        aria-label="Hours"
        data-label-edit="Edit {cell}"
        data-label-changed="{cell}: {value}"
        data-label-cleared="{range} cleared"
        data-label-pasted="Pasted into {range}"
        data-label-selected="{from} to {to} selected"
        data-label-resized="Column {column}, {width} pixels"
      >
        <table>
          <colgroup>
            {[44, 160, 120].map((width, i) => (
              <col key={i} style={{ width }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th />
              {['A', 'B'].map((letter) => (
                <th key={letter} scope="col">
                  <span>{letter}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                <th scope="row">{r + 1}</th>
                {row.map((raw, c) => (
                  <td key={c} data-raw={raw} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Sum <output>{total.sum.toLocaleString()}</output>, count <output>{total.count}</output>
      </p>
    </>
  );
}`,
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-spreadsheet</code>. <code>spreadsheet(root)</code> wires one and returns a function that undoes it: the frames, the column handles, an open editor and every attribute it set go, and the cells are left holding and showing what they hold: a cell that holds or shows something new since it was wired, by an edit, a paste or the page, keeps its <code>data-raw</code> and its words, as a select keeps its choice.',
    'The root holds a <code>table</code>: a <code>thead</code> row of column letters, each in a <code>th scope="col"</code> after an empty corner <code>th</code>, then <code>tbody</code> rows that start with their number in a <code>th scope="row"</code>. A <code>colgroup</code> with a <code>col</code> per column, the corner’s first, sets the widths and lets the columns be resized.',
    '<code>data-raw</code> on a cell is what it holds: a number written as code writes one (<code>1800</code>, <code>0.25</code> or <code>25%</code>), words, or a formula such as <code>=SUM(B2:B5)</code>. Formulas take SUM, AVERAGE, MIN, MAX and COUNT over a range, cell names, numbers, + − × ÷ and brackets. A formula that cannot be worked out shows <code>#ERROR</code>; cells that refer to themselves, directly or round a loop, show <code>#CYCLE</code>, and so does every cell that reads them.',
    '<code>data-format="money"</code> shows a number as money in <code>data-currency</code> (an ISO code, USD when there is none), and <code>data-format="percent"</code> as a percent; a number typed with a percent sign shows as one. Numbers show in the language of the nearest <code>lang</code> attribute, and what people type or paste is read in it, so 1.234,5 on a German page is 1234.5, and digits of any script, such as ١٢٣ on an Arabic page, read as numbers. A cell opens for editing with its number written in that language, with no grouping, and reads back as the same number; closing the editor, or Enter in the formula bar, on words that did not change writes nothing and fires nothing.',
    'The behaviour writes what each cell shows into it, and marks it with <code>data-value</code> (the words shown), <code>data-type</code> (<code>number</code> or <code>text</code>) and <code>data-formula</code> on a formula; the letters and numbers of the range get <code>data-lit</code>. Read them; write only <code>data-raw</code>, <code>data-format</code> and <code>data-currency</code>.',
    '<code>data-formula="id"</code> on the root names a <code>.cz-formula</code> bar: its <code>.cz-formula-ref</code> shows the active cell’s name and its <code>.cz-formula-input</code> what the cell holds, which Enter writes back.',
    'A change fires <code>cz:change</code> on the root, bubbling, with <code>{ ref, raw, value, range, cells }</code> (the type <code>CellChangeDetail</code>): the first cell written, what it holds and shows, the range written, such as B2:C3, and each cell in it. A typed edit writes one cell; a paste or a cleared range writes them all in one event.',
    'A move fires <code>cz:select</code> with <code>{ ref, range, values }</code> (the type <code>CellSelectDetail</code>): the active cell, the range, such as A1:C4, or one cell’s name, and the range’s cells row by row, each what it works out to (the type <code>CellValue</code>): a number for a number or a formula that works out to one, its words otherwise, and an empty string for an empty cell. <code>values</code> is worked out when first read, so a listener that does not read it costs nothing.',
    'To set a cell from the page, dispatch <code>cz:cell-set</code> on the root with <code>{ ref, raw }</code>; it is written as if typed. A change to a cell’s <code>data-raw</code>, <code>data-format</code> or <code>data-currency</code> is picked up too, and rows added or taken away are read again. After replacing many cells at once, dispatch <code>cz:sheet-refresh</code>: the sheet is read again and the selection starts over at A1.',
    'The words it reads out come from the root: <code>data-label-edit</code> names the editor (<code>{cell}</code>), <code>data-label-changed</code> is said after an edit (<code>{cell}</code>, <code>{value}</code>), <code>data-label-cleared</code> and <code>data-label-pasted</code> after a cleared or pasted range (<code>{range}</code>), <code>data-label-selected</code> when a range settles (<code>{range}</code>, <code>{from}</code>, <code>{to}</code>), and <code>data-label-resized</code> when a column’s width changes from the keyboard (<code>{column}</code>, <code>{width}</code>).',
    'What the sheet works out lives in <code>spreadsheet-model.ts</code>, with no page in it: <code>Sheet</code> keeps the cells, their values and which cells read which, and <code>formatValue</code>, <code>toRaw</code> and <code>readPaste</code> show, read and split what people see. Use it for totals on the server or in your own state. Import what follows from <code>./crumza/components/spreadsheet-model</code>. A cell is named by <code>At</code>, <code>{ r, c }</code> from 0, and a value is a number or words (<code>Value</code>).',
    '<code>parseCell(ref: string): At | null</code> reads a cell’s name, such as B4, into its row and column, or null when it is not one.',
    '<code>cellName(at: At): string</code> and <code>columnName(c: number): string</code> write a cell’s name and a column’s letters; <code>rangeName(a: At, b?: At): string</code> writes A1:C4, or one cell’s name.',
    '<code>readRaw(raw: string): Value</code> reads what a cell holds, a number written as code writes one or words, into its value; a formula is worked out by <code>Sheet</code>.',
    '<code>toRaw(text: string, locale?: string): string</code> turns what someone typed in their language, such as 1.234,5 on a German page, into what a cell holds, such as 1234.5.',
    '<code>formatValue(value: Value, options?: { format?: string; currency?: string; locale?: string }): string</code> shows a value as the cell does, with <code>format</code> money or percent, as <code>data-format</code> takes.',
  ],
  keyboard: [
    ['Arrow keys', 'Move the active cell. On a right-to-left page, left and right swap.'],
    ['Shift and an arrow', 'Grows or shrinks the range from its anchor.'],
    ['Cmd or Ctrl and an arrow', 'Jumps to the edge of the sheet that way.'],
    ['Home or End', 'Goes to the first or last column of the row; with Cmd or Ctrl, to the first or last cell.'],
    ['Page Up or Page Down', 'Moves ten rows up or down.'],
    [
      'Tab or Shift Tab',
      'Moves to the next or previous cell in the row. From the last or the first column it leaves the grid, as from any control.',
    ],
    [
      'Enter',
      'Edits the active cell. In the editor, keeps the edit and moves down; with Shift, up. On the grid, Shift Enter moves up.',
    ],
    ['F2', 'Edits the active cell, keeping what it holds.'],
    ['Typing', 'Starts an edit with what was typed.'],
    ['Escape', 'In the editor, drops the edit. In the formula bar, puts back what the cell holds.'],
    ['Delete or Backspace', 'Clears every cell in the range.'],
    ['Ctrl Space', 'Takes the whole columns of the range.'],
    ['Shift Space', 'Takes the whole rows of the range.'],
    [
      'Alt Shift and Arrow Right or Arrow Left',
      'Widens or narrows the columns of the range by 8 px: the arrow that points out of the column’s end side widens it, so the keys swap on a right-to-left page.',
    ],
    [
      'Cmd or Ctrl C or X, then Cmd or Ctrl V',
      'Copies the range as rows of tab-separated values, or cuts it, which clears its cells, and pastes such rows from the active cell. A cell that holds a line break, a tab or a quote comes in quotes, as spreadsheets copy it, and stays one cell.',
    ],
  ],
  accessibility: [
    'The root becomes the grid: <code>role="grid"</code> with <code>aria-multiselectable="true"</code>, and one Tab stop. The table only lays it out (<code>role="presentation"</code>); its rows, column letters, row numbers and cells get <code>row</code>, <code>columnheader</code>, <code>rowheader</code> and <code>gridcell</code>. Name the root with <code>aria-label</code>.',
    'Focus stays on the root, and <code>aria-activedescendant</code> points at the active cell, which is given an id when it first needs one. Every cell in the range has <code>aria-selected="true"</code>, the others <code>false</code>.',
    'Edits, cleared and pasted ranges, settled ranges and column widths changed from the keyboard are read out politely, in the words of the label attributes listed under In plain HTML. Without them nothing is read, and the console names the attribute to add.',
    'The editor is a text field named by <code>data-label-edit</code>. The frames and the column handles are hidden from assistive technology.',
  ],
  notes: [
    'In React, render the markup and wire it with <code>useBehavior(ref, spreadsheet)</code>. Render cells with <code>data-raw</code> and nothing inside: the behaviour draws what each cell shows. Changing <code>data-raw</code> from React is picked up, or dispatch <code>cz:cell-set</code>.',
    'Values are worked out once and kept. Each formula is read once into the cells it reads, so an edit works out again only the cells that depend on it: a running total 2,000 rows long takes about a millisecond an edit.',
    'Column widths start from the width written on each <code>col</code>, so a table stretched to fill its grid does not jump when a column starts to change.',
    'While a cell is edited, a click on another field, such as the formula bar, keeps focus in that field; Enter, Tab and Escape bring it back to the grid.',
    'On a touch screen a tap takes a cell, a letter or a number, a swipe scrolls, and a finger resting on a cell drags out a range. The column handles are 24 px wide under a finger.',
  ],
  mistakes: [
    'A cell written with its value inside and no <code>data-raw</code> is read once from its text; write what a cell holds in <code>data-raw</code> and leave the cell empty.',
    'A number in <code>data-raw</code> written for people, such as <code>1.234,5</code>, is read as code reads numbers; write <code>1234.5</code>, and let people type in their own language.',
    'A sheet without <code>aria-label</code> is announced only as "grid"; name what it holds.',
    '<code>cz:select</code> and <code>cz:change</code> bubble, and the combobox, the canvas and other parts fire events of the same names; a listener on a container or the page should check that <code>event.target</code> is its own sheet.',
    'Without a <code>colgroup</code> the column handles have nothing to widen; give every column a <code>col</code>, the corner’s first.',
    'In React, cells rendered with children fight the behaviour, which writes them; render empty cells with <code>data-raw</code>.',
  ],
};
