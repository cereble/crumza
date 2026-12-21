import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const table: ComponentDoc = {
  slug: 'table',
  name: 'Table',
  group: 'Display',
  summary:
    'Rows of data with no rules between them. A row that acts takes a wash under the pointer, a row of data stays still, and sorting slides the rows to their new places.',
  examples: [
    {
      layout: 'block',
      html: `
<div class="cz-table-scroll">
  <table class="cz-table" aria-label="Invoices">
    <thead>
      <tr><th>Invoice</th><th>Customer</th><th>Status</th><th data-num>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td>2041</td><td>Asha Rao</td><td>Paid</td><td data-num>$1,240.00</td></tr>
      <tr><td>2040</td><td>Mira Kale</td><td>Due soon</td><td data-num>$860.50</td></tr>
      <tr><td>2039</td><td>Jon Silva</td><td>Overdue</td><td data-num>$3,100.00</td></tr>
      <tr><td>2038</td><td>Dev Iyer</td><td>Draft</td><td data-num>$95.00</td></tr>
    </tbody>
  </table>
</div>`,
      react: `
import { Table } from './crumza/components/table';

export function Example() {
  const invoices = [
    { id: '2041', customer: 'Asha Rao', status: 'Paid', amount: '$1,240.00' },
    { id: '2040', customer: 'Mira Kale', status: 'Due soon', amount: '$860.50' },
    { id: '2039', customer: 'Jon Silva', status: 'Overdue', amount: '$3,100.00' },
    { id: '2038', customer: 'Dev Iyer', status: 'Draft', amount: '$95.00' },
  ];
  return (
    <Table
      label="Invoices"
      columns={[
        { label: 'Invoice' },
        { label: 'Customer' },
        { label: 'Status' },
        { label: 'Amount', align: 'end' },
      ]}
    >
      {invoices.map((invoice) => (
        <tr key={invoice.id}>
          <td>{invoice.id}</td>
          <td>{invoice.customer}</td>
          <td>{invoice.status}</td>
          <td data-num="">{invoice.amount}</td>
        </tr>
      ))}
    </Table>
  );
}`,
    },
    {
      title: 'Sorting',
      description:
        'A column with <code>sort</code> gets a button in its header. Pressing it sorts the rows, which slide to their new places, or land at once from the keyboard; pressing it again turns the order round. A <code>caption</code> names the table above it.',
      layout: 'block',
      html: `
<div class="cz-table-scroll">
  <table class="cz-table">
    <caption>Invoices this month</caption>
    <thead>
      <tr>
        <th>Invoice</th>
        <th><button type="button" class="cz-table-sort">Customer${svg('chevron')}</button></th>
        <th>Status</th>
        <th data-num><button type="button" class="cz-table-sort">Amount${svg('chevron')}</button></th>
      </tr>
    </thead>
    <tbody>
      <tr><td>2041</td><td>Asha Rao</td><td>Paid</td><td data-num data-value="1240">$1,240.00</td></tr>
      <tr><td>2040</td><td>Mira Kale</td><td>Due soon</td><td data-num data-value="860.5">$860.50</td></tr>
      <tr><td>2039</td><td>Jon Silva</td><td>Overdue</td><td data-num data-value="3100">$3,100.00</td></tr>
      <tr><td>2038</td><td>Dev Iyer</td><td>Draft</td><td data-num data-value="95">$95.00</td></tr>
    </tbody>
  </table>
</div>`,
      react: `
import { Table } from './crumza/components/table';

export function Example() {
  const invoices = [
    { id: '2041', customer: 'Asha Rao', status: 'Paid', amount: 1240 },
    { id: '2040', customer: 'Mira Kale', status: 'Due soon', amount: 860.5 },
    { id: '2039', customer: 'Jon Silva', status: 'Overdue', amount: 3100 },
    { id: '2038', customer: 'Dev Iyer', status: 'Draft', amount: 95 },
  ];
  const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  return (
    <Table
      caption="Invoices this month"
      columns={[
        { label: 'Invoice' },
        { label: 'Customer', sort: true },
        { label: 'Status' },
        { label: 'Amount', align: 'end', sort: true },
      ]}
    >
      {invoices.map((invoice) => (
        <tr key={invoice.id}>
          <td>{invoice.id}</td>
          <td>{invoice.customer}</td>
          <td>{invoice.status}</td>
          <td data-num="" data-value={invoice.amount}>
            {dollars.format(invoice.amount)}
          </td>
        </tr>
      ))}
    </Table>
  );
}`,
    },
    {
      title: 'Without stripes',
      description: 'Rows sit on the page with no tone between them.',
      layout: 'block',
      html: `
<div class="cz-table-scroll">
  <table class="cz-table" data-striped="false" aria-label="Members">
    <thead>
      <tr><th>Name</th><th>Role</th><th>Last active</th></tr>
    </thead>
    <tbody>
      <tr><td>Asha Rao</td><td>Owner</td><td>Today</td></tr>
      <tr><td>Mira Kale</td><td>Admin</td><td>Yesterday</td></tr>
      <tr><td>Jon Silva</td><td>Member</td><td>3 days ago</td></tr>
      <tr><td>Lena Ortiz</td><td>Member</td><td>Last week</td></tr>
    </tbody>
  </table>
</div>`,
      react: `
import { Table } from './crumza/components/table';

export function Example() {
  return (
    <Table striped={false} label="Members" columns={[{ label: 'Name' }, { label: 'Role' }, { label: 'Last active' }]}>
      <tr>
        <td>Asha Rao</td>
        <td>Owner</td>
        <td>Today</td>
      </tr>
      <tr>
        <td>Mira Kale</td>
        <td>Admin</td>
        <td>Yesterday</td>
      </tr>
      <tr>
        <td>Jon Silva</td>
        <td>Member</td>
        <td>3 days ago</td>
      </tr>
      <tr>
        <td>Lena Ortiz</td>
        <td>Member</td>
        <td>Last week</td>
      </tr>
    </Table>
  );
}`,
    },
    {
      title: 'Rows that act',
      description:
        'A row that holds a link or a button takes the wash under the pointer and presses with it; rows that only show data stay still.',
      layout: 'block',
      html: `
<div class="cz-table-scroll">
  <table class="cz-table" aria-label="Recent invoices">
    <thead>
      <tr><th>Invoice</th><th>Customer</th><th data-num>Amount</th></tr>
    </thead>
    <tbody>
      <tr><td><a class="cz-link" href="#invoice-2041">2041</a></td><td>Asha Rao</td><td data-num>$1,240.00</td></tr>
      <tr><td><a class="cz-link" href="#invoice-2040">2040</a></td><td>Mira Kale</td><td data-num>$860.50</td></tr>
      <tr><td><a class="cz-link" href="#invoice-2039">2039</a></td><td>Jon Silva</td><td data-num>$3,100.00</td></tr>
    </tbody>
  </table>
</div>`,
      react: `
import { Table } from './crumza/components/table';

export function Example() {
  return (
    <Table label="Recent invoices" columns={[{ label: 'Invoice' }, { label: 'Customer' }, { label: 'Amount', align: 'end' }]}>
      <tr>
        <td>
          <a className="cz-link" href="#invoice-2041">
            2041
          </a>
        </td>
        <td>Asha Rao</td>
        <td data-num="">$1,240.00</td>
      </tr>
      <tr>
        <td>
          <a className="cz-link" href="#invoice-2040">
            2040
          </a>
        </td>
        <td>Mira Kale</td>
        <td data-num="">$860.50</td>
      </tr>
      <tr>
        <td>
          <a className="cz-link" href="#invoice-2039">
            2039
          </a>
        </td>
        <td>Jon Silva</td>
        <td data-num="">$3,100.00</td>
      </tr>
    </Table>
  );
}`,
    },
  ],
  props: [
    {
      name: 'columns',
      html: '&lt;th&gt;',
      values: 'label, align and sort for each column',
      description: 'The header cells, in order.',
    },
    { name: 'label (column)', html: '', values: 'ReactNode', description: "The header's words." },
    {
      name: 'align (column)',
      html: 'data-num',
      values: 'start, end',
      fallback: 'start',
      description:
        'End for numbers, which also sort as numbers. Give the cells in the column <code>data-num</code> too, so they line up under it.',
    },
    {
      name: 'sort (column)',
      html: '.cz-table-sort',
      values: 'true, false',
      fallback: 'false',
      description:
        'A button in the header sorts the rows by this column; pressing it again turns the order round. A cell sorts by its <code>data-value</code>, or else its text.',
    },
    {
      name: 'caption',
      html: '&lt;caption&gt;',
      values: 'ReactNode',
      description:
        'Words above the table that name it. A sighted reader sees them; a screen reader hears them as the name.',
    },
    {
      name: 'label',
      html: 'aria-label on the table',
      values: 'Text',
      description:
        "The table's name for assistive technology when it has no caption, in the page's language, such as Invoices.",
    },
    {
      name: 'striped',
      html: 'data-striped',
      values: 'true, false',
      fallback: 'true',
      description:
        'Alternate rows carry a faint tone. In HTML, <code>data-striped="false"</code> on the table turns it off.',
    },
    {
      name: 'children',
      html: '&lt;tbody&gt;',
      values: '&lt;tr&gt; rows of &lt;td&gt; cells',
      description: 'The rows.',
    },
  ],
  html: [
    '<code>enhance()</code> wires every <code>.cz-table-scroll</code>: a wash that glides over a row that acts, under the pointer, and the <code>.cz-table-sort</code> buttons in its header. A row acts when it holds a link, a button or a field, or carries <code>data-interactive</code>; a row of data alone never lights up or presses, so it never reads as something to click.',
    "A sort sets <code>aria-sort</code> on the header, moves the rows into their new order in the <code>&lt;tbody&gt;</code>, and slides each one from where it stood; a sort from the keyboard lands at once. The order is the page's from then on: disposing the table leaves it sorted.",
    'While the table is wider or taller than its <code>.cz-table-scroll</code>, the scroll area takes <code>tabindex="0"</code>, so the keyboard can reach it, and <code>role="region"</code> named after the table\'s caption or <code>aria-label</code>. It gives them back when the table fits again, and leaves any the page wrote itself.',
    '<code>table(root)</code> wires one table, given its <code>.cz-table-scroll</code>, and returns a function that undoes it.',
  ],
  keyboard: [['Enter or Space', 'On a sort button, sorts by its column; again, turns the order round.']],
  accessibility: [
    'A native <code>&lt;table&gt;</code>, so screen readers announce its rows, columns and header cells. Name it: a <code>&lt;caption&gt;</code> that shows, or <code>aria-label</code> on the <code>&lt;table&gt;</code> itself, which React writes from <code>caption</code> or <code>label</code>.',
    'A table too wide or too tall for its box can be reached with Tab, and the arrow keys scroll it. Focused, the box takes a tint of the focus tone and its scrollbar the tone itself.',
    'The header of the sorted column carries <code>aria-sort</code>, <code>ascending</code> or <code>descending</code>; the other headers carry none.',
    'A sort button is a native button named by its label. Its chevron is hidden from assistive technology, and so is the wash.',
    'When focus moves to a control inside a row, the wash moves to that row.',
    'Rows that only show data take no wash and no press, so nothing suggests a click that does nothing.',
  ],
  notes: [
    "Under a header with <code>data-num</code>, which <code>align: 'end'</code> sets in React, a sort compares numbers, read the way the page writes them, by the nearest <code>lang</code>: <code>$1,240.00</code> is 1240 in English and <code>1.240,00 €</code> is 1240 in German, a minus sign anywhere before the digits counts, as in <code>-$1,200.00</code>, <code>$-5</code> or with a true minus sign, and so do brackets, as accounts write <code>($3.00)</code>. Other columns compare words in the page's language, with numbers inside them in order, so Item 9 comes before Item 10. Empty cells, and cells with no number in a column of numbers, go last whichever way it turns.",
    'Give a cell <code>data-value</code> when its text sorts the wrong way, such as a date: <code>data-value="2026-03-01"</code>. In a column of numbers, write it as a plain number, such as <code>1240.5</code>, whatever the page\'s language.',
    'In React the sort reads the rows you pass, so write each row as a <code>&lt;tr&gt;</code> with <code>&lt;td&gt;</code> cells, not inside a component of your own. A cell may hold a component, such as one that writes an amount: the sort reads the words the cell shows on the page. <code>ref</code> and every other prop go on to the <code>.cz-table-scroll</code> wrapper, not the table; name the table with <code>caption</code> or <code>label</code>.',
    'A wide table scrolls sideways inside its wrapper, and the page does not. When the system asks for less motion, rows land in their new places at once and the wash moves without gliding.',
  ],
  mistakes: [
    'An <code>aria-label</code> on the <code>.cz-table-scroll</code> wrapper names a box with no role, which most screen readers skip; name the <code>&lt;table&gt;</code> itself, with a <code>&lt;caption&gt;</code> or its own <code>aria-label</code>.',
    'A column of figures without <code>data-num</code> on its header sorts as words, so $1,240.00 comes before $95.00; mark the header, and its cells to line them up.',
  ],
};
