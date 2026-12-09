import type { ComponentDoc } from '../types.ts';

export const segmented: ComponentDoc = {
  slug: 'segmented',
  name: 'Segmented control',
  group: 'Forms',
  summary:
    'Switches between views of the same thing. One plate glides to the choice, stretching as it travels, and squeezes while pressed.',
  examples: [
    {
      html: `
<div class="cz-segmented" role="radiogroup" aria-label="Period">
  <label><input type="radio" name="segmented-period" value="day">Day</label>
  <label><input type="radio" name="segmented-period" value="week" checked>Week</label>
  <label><input type="radio" name="segmented-period" value="month">Month</label>
  <label><input type="radio" name="segmented-period" value="year">Year</label>
</div>`,
      react: `
import { Segmented } from './crumza/components/segmented';

export function Example() {
  return (
    <Segmented
      aria-label="Period"
      defaultValue="week"
      options={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
        { value: 'month', label: 'Month' },
        { value: 'year', label: 'Year' },
      ]}
    />
  );
}`,
    },
    {
      title: 'Controlled',
      description:
        "<code>value</code> and <code>onValueChange</code> keep the choice in your state, to switch the view it names. Choices can differ in width: the plate takes each one's size as it travels.",
      html: `
<div class="cz-segmented" role="radiogroup" aria-label="Layout">
  <label><input type="radio" name="segmented-layout" value="list" checked>List</label>
  <label><input type="radio" name="segmented-layout" value="board">Board</label>
  <label><input type="radio" name="segmented-layout" value="calendar">Calendar view</label>
</div>`,
      react: `
import { useState } from 'react';
import { Segmented } from './crumza/components/segmented';

export function Example() {
  const [layout, setLayout] = useState('list');
  return (
    <Segmented
      aria-label="Layout"
      value={layout}
      onValueChange={setLayout}
      options={[
        { value: 'list', label: 'List' },
        { value: 'board', label: 'Board' },
        { value: 'calendar', label: 'Calendar view' },
      ]}
    />
  );
}`,
    },
  ],
  props: [
    {
      name: 'options',
      html: 'label &gt; input[type="radio"]',
      values: '{ value, label }[]',
      description: 'The choices, as value and label pairs.',
    },
    {
      name: 'value',
      html: 'checked',
      values: 'string',
      description: 'The chosen value, when the parent keeps it.',
    },
    {
      name: 'defaultValue',
      html: 'checked',
      values: 'string',
      description: 'The value chosen at first, when the control keeps its own choice.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string) => void',
      description: 'Called with the new choice. In plain HTML, follow <code>change</code>.',
    },
    {
      name: 'name',
      html: 'name',
      values: 'string',
      description: "The radios' name, so the choice is sent with a form. Default: a name of its own.",
    },
  ],
  html: [
    'Each choice is a <code>&lt;label&gt;</code> holding a radio. Give the radios one <code>name</code>, unique on the page, and the <code>.cz-segmented</code> <code>role="radiogroup"</code> and an <code>aria-label</code>.',
    'The behaviour adds the plate and moves it to the checked choice on every <code>change</code> and after a form reset. Without it, the checked choice is filled in place.',
    '<code>segmented(root)</code> wires one control, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    ['Tab', 'Moves focus to the chosen option, and on out of the control.'],
    ['Arrow Right or Arrow Down', 'Chooses the next option; the plate lands at once.'],
    ['Arrow Left or Arrow Up', 'Chooses the previous option.'],
  ],
  accessibility: [
    'A <code>role="radiogroup"</code> of native radios, so each choice is announced as a radio and the arrow keys move the choice.',
    'Give it an <code>aria-label</code> that names what it switches. The plate is hidden from assistive technology.',
  ],
  notes: [
    'On touch screens each choice keeps its look and gets a 44 px target.',
    'With less motion, the plate moves to the choice at once.',
  ],
};
