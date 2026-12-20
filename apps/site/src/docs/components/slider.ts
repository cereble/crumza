import type { ComponentDoc } from '../types.ts';

export const slider: ComponentDoc = {
  slug: 'slider',
  name: 'Slider',
  group: 'Forms',
  summary:
    'Picks a value from a range. It fills up to its thumb, the thumb grows under the finger, and a value bubble springs up above it while it moves.',
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="slider-volume">Volume</label>
  <span class="cz-slider-wrap">
    <input class="cz-slider" id="slider-volume" type="range" min="0" max="100" value="60">
    <output class="cz-slider-bubble" aria-hidden="true">60</output>
  </span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Slider } from './crumza/components/slider';

export function Example() {
  return (
    <Field label="Volume">
      <Slider defaultValue={60} />
    </Field>
  );
}`,
    },
    {
      title: 'Range and step',
      description: '<code>min</code>, <code>max</code> and <code>step</code> work as on a native range.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="slider-zoom">Zoom</label>
  <span class="cz-slider-wrap">
    <input class="cz-slider" id="slider-zoom" type="range" min="50" max="200" step="25" value="100">
    <output class="cz-slider-bubble" aria-hidden="true">100</output>
  </span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Slider } from './crumza/components/slider';

export function Example() {
  return (
    <Field label="Zoom">
      <Slider min={50} max={200} step={25} defaultValue={100} />
    </Field>
  );
}`,
    },
    {
      title: 'Without the bubble',
      description:
        'With <code>bubble</code> off, no value rises above the thumb. In plain HTML, leave out the <code>.cz-slider-bubble</code>.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="slider-opacity">Opacity</label>
  <span class="cz-slider-wrap">
    <input class="cz-slider" id="slider-opacity" type="range" min="0" max="100" value="80">
  </span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Slider } from './crumza/components/slider';

export function Example() {
  return (
    <Field label="Opacity">
      <Slider defaultValue={80} bubble={false} />
    </Field>
  );
}`,
    },
  ],
  props: [
    { name: 'min', html: 'min', values: 'number', fallback: '0' },
    { name: 'max', html: 'max', values: 'number', fallback: '100' },
    { name: 'step', html: 'step', values: 'number', fallback: '1' },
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
        'The value at first, when the slider keeps its own, and after a form reset. Default: halfway, as a native range starts.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: number) => void',
      description: 'Called with each new value. In plain HTML, follow <code>input</code>.',
    },
    {
      name: 'bubble',
      html: '.cz-slider-bubble',
      values: 'true, false',
      fallback: 'true',
      description: 'Shows the value in a bubble above the thumb while it is dragged or moved with keys.',
    },
  ],
  html: [
    'A native range, <code>input.cz-slider</code>, in a <code>.cz-slider-wrap</code>, with an <code>&lt;output class="cz-slider-bubble"&gt;</code> after it for the bubble.',
    'The behaviour keeps <code>--cz-value</code> (0 to 1) on the wrap in step with the input, so the track fills up to the thumb, and writes the value into the bubble, also after a form reset.',
    'The wrap carries <code>data-active</code>, which shows the bubble, while the slider is held, and for 600 ms after it is let go or after the last key.',
    '<code>slider(wrap)</code> wires one slider, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    ['Arrow Right or Arrow Up', 'Steps up, and the bubble shows the value.'],
    ['Arrow Left or Arrow Down', 'Steps down.'],
    ['Home', 'Goes to the lowest value.'],
    ['End', 'Goes to the highest value.'],
  ],
  accessibility: [
    'A native range input, so it is announced as a slider with its value, and the arrow keys move it.',
    'The bubble is hidden from screen readers, since the input already speaks its value.',
    'Name it with a label. In a field, the label points at it.',
  ],
  notes: [
    'Native props go to the input; <code>className</code> and <code>style</code> go to the <code>.cz-slider-wrap</code> around it.',
    'With less motion, the bubble fades in where it stands instead of rising. Focus never rests on motion alone: the focused thumb paints itself in the focus colour with a mark of the focus ink at its heart, and grows as well where motion is on.',
    'The examples put it in a <a href="/docs/components/text-field/">field</a>, for its label: <code>npx crumza add field</code>.',
  ],
};
