import type { ComponentDoc } from '../types.ts';

/** One scrub field as plain HTML writes it. */
const field = (label: string, name: string, value: number, extra = '', unit = ''): string =>
  `<label class="cz-scrub"><span class="cz-scrub-handle">${label}</span><input class="cz-scrub-input" value="${value}" aria-label="${name}"${extra}>${unit ? `<span class="cz-scrub-unit">${unit}</span>` : ''}</label>`;

export const scrub: ComponentDoc = {
  slug: 'scrub',
  name: 'Scrub field',
  group: 'Forms',
  summary:
    'A number you drag sideways to change, as design tools do: drag the handle, faster the faster you move, type a sum such as 240/2, or step with the arrow keys. Past a limit the field leans and springs back.',
  examples: [
    {
      html: `
<div class="cz-scrub-row">
  ${field('X', 'X position', 96)}
  ${field('Y', 'Y position', 150)}
</div>`,
      react: `
import { useRef } from 'react';
import { behavior } from './crumza/components/scrub';
import { useBehavior } from './crumza/lib/react';

function Scrub({ label, name, value }: { label: string; name: string; value: number }) {
  const ref = useRef<HTMLLabelElement>(null);
  useBehavior(ref, behavior);
  return (
    <label ref={ref} className="cz-scrub">
      <span className="cz-scrub-handle">{label}</span>
      <input className="cz-scrub-input" defaultValue={value} aria-label={name} />
    </label>
  );
}

export function Example() {
  return (
    <div className="cz-scrub-row">
      <Scrub label="X" name="X position" value={96} />
      <Scrub label="Y" name="Y position" value={150} />
    </div>
  );
}`,
    },
    {
      title: 'Limits, steps and units',
      description:
        '<code>data-min</code>, <code>data-max</code> and <code>data-step</code> on the input bound it and set its step; the number shows as many decimals as the step has. With both limits, a line under the field shows where the value sits while it is dragged. A <code>.cz-scrub-unit</code> after the input names the unit.',
      html: `
<div class="cz-scrub-row">
  ${field('O', 'Opacity', 80, ' data-min="0" data-max="100"', '%')}
  ${field('Lh', 'Line height', 1.4, ' data-min="0.8" data-max="3" data-step="0.1"')}
</div>`,
      react: `
import { useRef } from 'react';
import { behavior } from './crumza/components/scrub';
import { useBehavior } from './crumza/lib/react';

export function Example() {
  const opacity = useRef<HTMLLabelElement>(null);
  const line = useRef<HTMLLabelElement>(null);
  useBehavior(opacity, behavior);
  useBehavior(line, behavior);
  return (
    <div className="cz-scrub-row">
      <label ref={opacity} className="cz-scrub">
        <span className="cz-scrub-handle">O</span>
        <input className="cz-scrub-input" defaultValue={80} aria-label="Opacity" data-min="0" data-max="100" />
        <span className="cz-scrub-unit">%</span>
      </label>
      <label ref={line} className="cz-scrub">
        <span className="cz-scrub-handle">Lh</span>
        <input
          className="cz-scrub-input"
          defaultValue={1.4}
          aria-label="Line height"
          data-min="0.8"
          data-max="3"
          data-step="0.1"
        />
      </label>
    </div>
  );
}`,
    },
  ],
  props: [
    {
      name: 'data-min',
      html: 'data-min',
      values: 'number',
      description: 'The lowest value, on the input. Default: none.',
    },
    {
      name: 'data-max',
      html: 'data-max',
      values: 'number',
      description: 'The highest value, on the input. Default: none.',
    },
    {
      name: 'data-step',
      html: 'data-step',
      values: 'number',
      fallback: '1',
      description:
        'How far one step goes, on the input; the number shows as many decimals as the step has, up to four.',
    },
  ],
  html: [
    'A <code>.cz-scrub</code> (a <code>&lt;label&gt;</code>, so a press on it reaches the input) holds a <code>.cz-scrub-handle</code> to drag and a <code>.cz-scrub-input</code>, and a <code>.cz-scrub-unit</code> after it if you like. The limits and the step are read from the input as it is used, so ones changed later count at once.',
    "The input fires <code>input</code> while the number changes and one <code>change</code> when a change is kept, carrying the number worked out from a sum such as <code>5+5</code>, never the sum itself, so React's <code>onChange</code> hears every change too. A press on the handle with no drag puts the caret in the field.",
    'A <code>readonly</code> or <code>disabled</code> input neither drags nor steps; a disabled one dims.',
    'While it is dragged the field carries <code>data-scrubbing</code>; with both limits it carries <code>data-bounded</code> and shows where the value sits between them. A sum it cannot read marks the input <code>aria-invalid="true"</code> until Enter or leaving puts a good one back.',
    '<code>scrub(root)</code> wires one field, such as one added after <code>enhance()</code> ran, and returns a function that undoes it, letting go of a drag under way. <code>sum(text, locale)</code> works out a typed sum, reading a comma as that language does (<code>1,200</code> is twelve hundred in English), and <code>formatNumber(value, step)</code> writes a number as the field does.',
  ],
  keyboard: [
    ['Arrow Up or Arrow Down', 'Steps up or down; with Shift ten steps, with Alt a tenth of one.'],
    ['Page Up or Page Down', 'Steps ten steps up or down.'],
    ['Ctrl+Home or Ctrl+End', 'Goes to the lowest or the highest value, where the field has one.'],
    ['Enter', 'Keeps what was typed, a sum such as 240/2 included, and selects it.'],
    ['Escape', 'Puts the last kept value back and leaves the field.'],
  ],
  accessibility: [
    'The input is a <code>spinbutton</code>, with <code>aria-valuenow</code> and, where it has limits, <code>aria-valuemin</code> and <code>aria-valuemax</code>. Name it with <code>aria-label</code>, or with a label of your own.',
    'The handle is hidden from assistive technology: the keys do all it does. The field says no words of its own.',
    'Dragging with a mouse holds the pointer in place where the browser allows, so the drag can go on past the edge of the screen; a finger scrubs once it moves sideways, and up or down scrolls the page.',
  ],
  notes: [
    'In React, wire each field with <code>useBehavior(ref, behavior)</code> from <code>lib/react</code> and give the input a <code>defaultValue</code>: the behaviour keeps the number.',
    'With less motion, the number changes in place without sliding, and the field does not lean at a limit.',
  ],
  mistakes: [
    'Limits written as <code>min</code> and <code>max</code> on the <code>.cz-scrub</code> are never read; put <code>data-min</code>, <code>data-max</code> and <code>data-step</code> on the input.',
    'A handle with words such as X or W names nothing, since it is hidden from assistive technology; give the input its own <code>aria-label</code>.',
    'In React, a <code>value</code> on the input fights the behaviour, which writes the number itself; use <code>defaultValue</code> and follow <code>onChange</code>.',
  ],
};
