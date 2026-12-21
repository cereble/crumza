import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

const down = (attributes = ''): string =>
  `<button class="cz-number-step" type="button" data-step="down" tabindex="-1" aria-label="Decrease"${attributes}>${svg('minus')}</button>`;
const up = `<button class="cz-number-step" type="button" data-step="up" tabindex="-1" aria-label="Increase">${svg('plus')}</button>`;

export const numberField: ComponentDoc = {
  slug: 'number-field',
  name: 'Number field',
  group: 'Forms',
  summary:
    'Steps a number. Holding a stepper repeats, faster the longer you hold; the value rolls to the next number, the arrow keys step and Shift steps by ten, and at a limit the field shakes.',
  examples: [
    {
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="number-field-seats">Seats</label>
  <div class="cz-number">
    ${down()}
    <input id="number-field-seats" type="number" inputmode="numeric" min="1" max="20" step="1" value="3">
    ${up}
  </div>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { NumberField } from './crumza/components/number-field';

export function Example() {
  return (
    <Field label="Seats">
      <NumberField min={1} max={20} defaultValue={3} labels={{ decrease: 'Decrease', increase: 'Increase' }} />
    </Field>
  );
}`,
    },
    {
      title: 'Decimals',
      description:
        'The value shows as many decimals as the step has. In React, <code>inputMode</code> follows: decimal here, numeric for whole steps.',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="number-field-hours">Hours</label>
  <div class="cz-number">
    ${down()}
    <input id="number-field-hours" type="number" inputmode="decimal" min="0" max="40" step="0.5" value="7.5">
    ${up}
  </div>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { NumberField } from './crumza/components/number-field';

export function Example() {
  return (
    <Field label="Hours">
      <NumberField
        min={0}
        max={40}
        step={0.5}
        defaultValue={7.5}
        labels={{ decrease: 'Decrease', increase: 'Increase' }}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Controlled, at a limit',
      description:
        '<code>value</code> and <code>onValueChange</code> keep the number in your state. At a limit that stepper rests, and a step past it shakes the field.',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="number-field-guests">Guests</label>
  <div class="cz-number">
    ${down(' disabled')}
    <input id="number-field-guests" type="number" inputmode="numeric" min="1" max="8" step="1" value="1">
    ${up}
  </div>
</div>`,
      react: `
import { useState } from 'react';
import { Field } from './crumza/components/field';
import { NumberField } from './crumza/components/number-field';

export function Example() {
  const [guests, setGuests] = useState(1);
  return (
    <Field label="Guests">
      <NumberField
        min={1}
        max={8}
        value={guests}
        onValueChange={setGuests}
        labels={{ decrease: 'Fewer guests', increase: 'More guests' }}
      />
    </Field>
  );
}`,
    },
  ],
  props: [
    { name: 'min', html: 'min', values: 'number', description: 'The lowest value. Default: none.' },
    { name: 'max', html: 'max', values: 'number', description: 'The highest value. Default: none.' },
    {
      name: 'step',
      html: 'step',
      values: 'number',
      fallback: '1',
      description: 'How far one step goes; the value shows as many decimals as the step has.',
    },
    {
      name: 'value',
      html: 'value',
      values: 'number',
      description: 'The value, when the parent keeps it.',
    },
    {
      name: 'defaultValue',
      html: 'value',
      values: 'number',
      description:
        'The value at first, when the field keeps its own. Default: 0, or the nearer limit when 0 is out of range.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: number) => void',
      description:
        'Called with each new value. An emptied field calls nothing until a number is typed or stepped to. In plain HTML, follow <code>input</code> or <code>change</code>.',
    },
    {
      name: 'labels',
      html: 'aria-label',
      values: '{ decrease: string, increase: string }',
      description:
        "The steppers' names, in your page's language, such as Decrease and Increase. Required. In plain HTML, write them as each stepper's <code>aria-label</code>.",
    },
    {
      name: 'readOnly',
      html: 'readonly',
      values: 'true, false',
      fallback: 'false',
      description: 'Keeps the value: the arrow keys do nothing and both steppers rest.',
    },
    {
      name: 'disabled',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'Disables the input and both steppers. In HTML, set it on the input.',
    },
  ],
  html: [
    'A <code>.cz-number</code> holds the input between two buttons, <code>data-step="down"</code> and <code>data-step="up"</code>. The behaviour reads <code>min</code>, <code>max</code> and <code>step</code> from the input as it is used, so limits changed later count at once.',
    'Each step, from a stepper or a key, fires <code>input</code> and <code>change</code> on the input. At a limit the behaviour disables that stepper.',
    'A <code>disabled</code> or <code>readonly</code> input keeps both steppers off, and turning it off or on later reaches them too. <code>aria-invalid="true"</code> on the input tints the whole field as a wrong one.',
    'A typed value out of range is pulled back in when the field is left, with <code>input</code> and <code>change</code> as well. An emptied field stays empty, so a <code>required</code> one holds its form back.',
    '<code>numberField(root)</code> wires one field, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    ['Arrow Up', 'Steps up; at the highest value the field shakes instead.'],
    ['Arrow Down', 'Steps down; at the lowest value the field shakes instead.'],
    ['Shift+Arrow Up or Shift+Arrow Down', 'Steps ten steps at once.'],
  ],
  accessibility: [
    'The number is a native <code>type="number"</code> input, named by its label.',
    'The steppers sit out of the tab order, since the arrow keys do the same. A click with no press behind it, as assistive technology sends, steps once.',
    "Name the steppers in your page's language: in React with <code>labels</code>, in plain HTML with <code>aria-label</code>. The kit holds no words of its own.",
    'The rolling digits are hidden from screen readers; the input holds the new value at once.',
  ],
  mistakes: [
    'Steppers with no names read as two unnamed buttons; pass <code>labels</code> in React, or an <code>aria-label</code> on each in plain HTML.',
    'A <code>readonly</code> or <code>disabled</code> attribute on the <code>.cz-number</code> does nothing; put it on the input, which the steppers follow.',
  ],
  notes: [
    'Every other prop, <code>className</code> included, goes to the input.',
    'In React, emptying the field shows it empty while <code>value</code> keeps its last number; a new <code>value</code> from you shows again.',
    'A value that rounds to zero at the step is written as 0, never -0, and in React <code>onValueChange</code> never gets -0.',
    'With less motion, the new number lands in place with no roll, and the field does not shake.',
    'The examples put it in a <a href="/docs/components/text-field/">field</a>, for its label: <code>npx crumza add field</code>.',
  ],
};
