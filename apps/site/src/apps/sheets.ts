import { icon } from '../blocks/kit.ts';
import { share, titlebar, toasts, wireWindow } from './chrome.ts';

/**
 * A spreadsheet: a toolbar, the formula bar, a grid of invoices with live sums, sheet tabs at the foot and a status
 * bar that adds up whatever is selected.
 */

const CLIENTS: readonly (readonly [string, string, string, string, number, number])[] = [
  ['Northwind Studio', 'INV-1042', '2026-11-02', '2026-12-02', 4200, 4200],
  ['Lumen Coffee', 'INV-1043', '2026-11-05', '2026-12-05', 860, 0],
  ['Atlas Movers', 'INV-1044', '2026-11-09', '2026-12-09', 2310, 1000],
  ['Pine & Co', 'INV-1045', '2026-11-12', '2026-12-12', 1480, 1480],
  ['Kite Labs', 'INV-1046', '2026-11-15', '2026-12-15', 6400, 0],
  ['Harbor Dental', 'INV-1047', '2026-11-18', '2026-12-18', 940, 940],
  ['Orchard School', 'INV-1048', '2026-11-20', '2026-12-20', 3150, 1500],
  ['Rivet Bikes', 'INV-1049', '2026-11-23', '2026-12-23', 1275, 0],
  ['Marlow Books', 'INV-1050', '2026-11-26', '2026-12-26', 590, 590],
  ['Sable Films', 'INV-1051', '2026-11-30', '2026-12-30', 7800, 2000],
];
const paymentStatus = (amount: number, paid: number): string =>
  paid >= amount ? 'Paid' : paid > 0 ? 'Part paid' : 'Open';
const HEADS = ['Client', 'Invoice', 'Issued', 'Due', 'Amount', 'Paid', 'Balance', 'Status'];
const WIDTHS = [44, 168, 96, 104, 104, 112, 112, 112, 96];
const EMPTY_ROWS = 14;

const row = (n: number, cells: readonly string[]): string => `<tr><th scope="row">${n}</th>${cells.join('')}</tr>`;
const cell = (raw: string | number, format?: string): string =>
  `<td data-raw="${raw}"${format ? ` data-format="${format}"` : ''}></td>`;

const body = (): string => {
  const rows: string[] = [
    row(
      1,
      HEADS.map((head) => cell(head)),
    ),
  ];
  CLIENTS.forEach(([client, number, issued, due, amount, paid], i) => {
    const r = i + 2;
    rows.push(
      row(r, [
        cell(client),
        cell(number),
        cell(issued),
        cell(due),
        cell(amount, 'money'),
        cell(paid, 'money'),
        cell(`=E${r}-F${r}`, 'money'),
        cell(paymentStatus(amount, paid)),
      ]),
    );
  });
  const last = CLIENTS.length + 1;
  const total = last + 1;
  rows.push(
    row(total, [
      cell('Total'),
      cell(''),
      cell(''),
      cell(''),
      cell(`=SUM(E2:E${last})`, 'money'),
      cell(`=SUM(F2:F${last})`, 'money'),
      cell(`=SUM(G2:G${last})`, 'money'),
      cell(`=F${total}/E${total}`, 'percent'),
    ]),
  );
  for (let r = total + 1; r <= total + EMPTY_ROWS; r++)
    rows.push(
      row(
        r,
        HEADS.map(() => cell('')),
      ),
    );
  return rows.join('\n          ');
};

/** The spreadsheet's window. */
export const sheetsApp = (id = 'sheets'): string => `
<div class="app app-sheets" data-app="sheets" id="${id}">
  ${titlebar({
    start: `<span class="app-product">${icon('i-grid')} Harbor books</span>`,
    title: 'Invoices 2026',
    state: 'Saved',
    end: share,
  })}
  <div class="sx-tools">
    <div class="cz-toolbar" role="toolbar" aria-label="Sheet">
      <div class="cz-split-button">
        <button type="button" class="cz-button" data-variant="ghost" data-size="sm" data-sum="SUM" data-toast="">${icon('i-sigma')}<span>Sum</span></button>
        <button type="button" class="cz-button" data-variant="ghost" data-size="sm" aria-haspopup="menu" popovertarget="${id}-functions" aria-label="More functions" data-tip="More functions">${icon('i-chevron', 'cz-chevron')}</button>
      </div>
    </div>
  </div>
  <div class="cz-formula" id="${id}-formula">
    <span class="cz-formula-ref">A1</span>
    <span class="cz-formula-fx" aria-hidden="true">fx</span>
    <input class="cz-formula-input" aria-label="Cell contents">
  </div>
  <div class="cz-spreadsheet sx-grid" data-formula="${id}-formula" aria-label="Invoices" data-loop="sheet"
    data-label-edit="Edit {cell}" data-label-changed="{cell}: {value}" data-label-cleared="{range} cleared"
    data-label-pasted="Pasted into {range}" data-label-selected="{from} to {to} selected"
    data-label-resized="Column {column}, {width} pixels">
    <table>
      <colgroup>${WIDTHS.map((w) => `<col style="width: ${w}px">`).join('')}</colgroup>
      <thead><tr><th></th>${HEADS.map((_, i) => `<th scope="col"><span>${String.fromCharCode(65 + i)}</span></th>`).join('')}</tr></thead>
      <tbody>
          ${body()}
      </tbody>
    </table>
  </div>
  <div class="sx-foot">
    <div class="cz-doctabs sx-sheets" role="tablist" aria-label="Sheets" data-place="bottom" data-label-moved="{name}, moved to {position} of {total}">
      <div class="cz-doctab" role="tab" tabindex="0" aria-selected="true">${icon('i-grid')}<span class="cz-doctab-label">Invoices</span></div>
      <div class="cz-doctab" role="tab" tabindex="-1" aria-selected="false">${icon('i-grid')}<span class="cz-doctab-label">Clients</span></div>
      <div class="cz-doctab" role="tab" tabindex="-1" aria-selected="false">${icon('i-chart')}<span class="cz-doctab-label">Summary</span></div>
    </div>
    <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="New sheet" data-tip="New sheet" data-new-sheet>${icon('i-plus')}</button>
  </div>
  <footer class="cz-statusbar">
    <div class="cz-statusbar-start"><span class="cz-status-item">Ready</span></div>
    <div class="cz-statusbar-end">
      <span class="cz-status-item" data-roll id="${id}-sum">Sum $0.00</span>
      <span class="cz-status-item" data-roll id="${id}-average">Average $0.00</span>
      <span class="cz-status-item" data-roll id="${id}-count">Count 0</span>
    </div>
  </footer>
  ${toasts}
</div>

<div class="cz-popover cz-menu" id="${id}-functions" popover role="menu" aria-label="Functions">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="SUM" data-toast="">${icon('i-sigma')}Sum</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="AVERAGE" data-toast="">${icon('i-chart')}Average</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="COUNT" data-toast="">${icon('i-hash')}Count</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="MAX" data-toast="">${icon('i-arrow-up')}Largest</button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="MIN" data-toast="">${icon('i-minus')}Smallest</button>
</div>`;

/**
 * Plays the spreadsheet: the status bar adds up the selection, Sum writes a total under a column, and a new sheet
 * tab grows in.
 */
export function wireSheets(root: HTMLElement): void {
  const id = root.id;
  const grid = root.querySelector<HTMLElement>('.cz-spreadsheet');
  wireWindow(root);
  const money = (value: number): string => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  let range = 'A1';
  grid?.addEventListener('cz:select', (event) => {
    const detail = (event as CustomEvent<{ range: string; values: readonly (readonly (number | string)[])[] }>).detail;
    range = detail.range;
    // The selection's numbers, as the sheet worked them out.
    const values = detail.values.flat().filter((value): value is number => typeof value === 'number');
    const total = values.reduce((x, y) => x + y, 0);
    const set = (key: string, text: string): void => {
      const element = document.getElementById(`${id}-${key}`);
      if (element) element.textContent = text;
    };
    set('sum', `Sum ${money(total)}`);
    set('average', `Average ${money(values.length ? total / values.length : 0)}`);
    set('count', `Count ${values.length}`);
  });
  // Sum, and each function in its menu, writes a formula over the selected cells into the first empty cell below
  // them, as a spreadsheet's own sum button does. Each says where its result will go, in the toast it raises.
  const functions = document.getElementById(`${id}-functions`);
  const below = (): { cell: HTMLElement; name: string } | null => {
    if (!grid) return null;
    const [from = 'A1', to = from] = range.split(':');
    const column = (to.match(/[A-Z]+/)?.[0] ?? 'A').charCodeAt(0) - 65;
    const rows = [...grid.querySelectorAll('tbody tr')];
    let row = Math.max(Number(from.match(/\d+/)?.[0]), Number(to.match(/\d+/)?.[0]));
    while (rows[row]?.querySelectorAll<HTMLElement>('td')[column]?.dataset.raw) row++;
    const cell = rows[row]?.querySelectorAll<HTMLElement>('td')[column];
    return cell ? { cell, name: `${String.fromCharCode(65 + column)}${row + 1}` } : null;
  };
  const announce = (): void => {
    const name = below()?.name ?? '';
    for (const button of [
      root.querySelector<HTMLElement>('[data-sum]'),
      ...(functions?.querySelectorAll<HTMLElement>('[data-value]') ?? []),
    ]) {
      if (button) button.dataset.toast = `${button.textContent?.trim()} in ${name}`;
    }
  };
  const write = (fn: string): void => {
    const target = below();
    if (!target || !grid) return;
    const [from = 'A1', to = from] = range.split(':');
    target.cell.dataset.raw = `=${fn}(${from}:${to})`;
    grid.dispatchEvent(new CustomEvent('cz:sheet-refresh'));
    announce();
  };
  grid?.addEventListener('cz:select', announce);
  announce();
  root.querySelector('[data-sum]')?.addEventListener('click', () => write('SUM'));
  functions?.addEventListener('cz:select', (event) => {
    const { value } = (event as CustomEvent<{ value: string }>).detail;
    if (value) write(value);
  });
  // Keep edits with each tab, even when the tabs are rearranged. The same
  // grid owns the formula field, keyboard focus and selection throughout.
  const tabs = root.querySelector<HTMLElement>('.sx-sheets');
  if (tabs && grid) {
    const cells = [...grid.querySelectorAll<HTMLElement>('tbody td')];
    const snapshot = () => cells.map((cell) => ({ raw: cell.dataset.raw ?? '', format: cell.dataset.format ?? '' }));
    type Snapshot = ReturnType<typeof snapshot>;
    const sheets = new WeakMap<Element, Snapshot>();
    const [invoices, clients, summary] = tabs.querySelectorAll('.cz-doctab');
    let current = invoices;
    const page = (rows: (string | number)[][], moneyColumns: number[]): Snapshot =>
      cells.map((_, index) => {
        const col = index % HEADS.length;
        const row = Math.floor(index / HEADS.length);
        return { raw: String(rows[row]?.[col] ?? ''), format: row > 0 && moneyColumns.includes(col) ? 'money' : '' };
      });
    // Rebuild the two reports from the current invoices before leaving
    // that tab. Once edited, a report becomes its own working copy.
    const edited = new WeakSet<Element>();
    const reports = () => {
      const number = (td?: HTMLElement) => Number(td?.dataset.value?.replace(/[$,]/g, '')) || 0;
      const data = CLIENTS.map((_, i) => {
        const at = (i + 1) * HEADS.length;
        return {
          name: cells[at]?.dataset.raw ?? '',
          due: cells[at + 3]?.dataset.raw ?? '',
          amount: number(cells[at + 4]),
          paid: number(cells[at + 5]),
        };
      });
      if (clients && !edited.has(clients))
        sheets.set(
          clients,
          page(
            [
              ['Client', 'Account', 'Due', 'Terms', 'Billed', 'Received', 'Balance'],
              ...data.map(({ name, due, amount, paid }, i) => [
                name,
                `AC-${340 + i}`,
                due,
                'Net 30',
                amount,
                paid,
                `=E${i + 2}-F${i + 2}`,
              ]),
            ],
            [4, 5, 6],
          ),
        );
      if (summary && !edited.has(summary)) {
        const groups = ['Paid', 'Part paid', 'Open'].map((state) => {
          const group = data.filter(({ amount, paid }) => paymentStatus(amount, paid) === state);
          return [
            state,
            group.length,
            group.reduce((sum, item) => sum + item.amount, 0),
            group.reduce((sum, item) => sum + item.paid, 0),
          ];
        });
        sheets.set(
          summary,
          page(
            [
              ['Invoice status', 'Count', 'Billed', 'Received'],
              ...groups,
              ['Total', '=SUM(B2:B4)', '=SUM(C2:C4)', '=SUM(D2:D4)'],
            ],
            [2, 3],
          ),
        );
      }
    };
    tabs.addEventListener('cz:select', (event) => {
      const tab = (event as CustomEvent<{ item: HTMLElement }>).detail.item;
      if (tab === current) return;
      if (current === invoices) reports();
      if (current) sheets.set(current, snapshot());
      current = tab;
      const saved = sheets.get(tab);
      cells.forEach((cell, i) => {
        cell.dataset.raw = saved?.[i]?.raw ?? '';
        cell.dataset.format = saved?.[i]?.format ?? '';
      });
      grid.setAttribute('aria-label', tab.querySelector('.cz-doctab-label')?.textContent ?? 'Sheet');
      grid.dispatchEvent(new CustomEvent('cz:sheet-refresh'));
    });
    grid.addEventListener('cz:change', (event) => {
      if (current) edited.add(current);
      const ref = (event as CustomEvent<{ ref: string }>).detail.ref;
      if (current !== invoices || !/^[EF](?:[2-9]|1[01])$/.test(ref)) return;
      for (const row of grid.querySelectorAll('tbody tr')) {
        const cell = row.querySelector<HTMLElement>('td:last-child');
        if (!cell?.dataset.raw || cell.dataset.raw.startsWith('=')) continue;
        const total = Number(row.querySelector<HTMLElement>('td:nth-child(6)')?.dataset.raw);
        const paid = Number(row.querySelector<HTMLElement>('td:nth-child(7)')?.dataset.raw);
        if (!Number.isFinite(total) || !Number.isFinite(paid) || !total) continue;
        const status = paymentStatus(total, paid);
        if (cell.dataset.raw !== status) {
          cell.dataset.raw = cell.dataset.value = status;
          cell.querySelector('.cz-spreadsheet-value')?.replaceChildren(status);
        }
      }
    });
  }
  // A new sheet tab grows into the strip.
  let made = 0;
  root.querySelector('[data-new-sheet]')?.addEventListener('click', () => {
    const strip = root.querySelector('.sx-sheets');
    if (!strip) return;
    made += 1;
    const tab = document.createElement('div');
    tab.className = 'cz-doctab';
    tab.innerHTML = `<svg class="cz-icon" aria-hidden="true"><use href="#i-grid"/></svg><span class="cz-doctab-label">Sheet ${made + 3}</span>`;
    strip.append(tab);
    tab.dispatchEvent(new CustomEvent('cz:activate', { bubbles: true }));
  });
}
