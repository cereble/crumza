import type { ComponentDoc } from '../types.ts';

/** One radio's box: a native radio, then the dot it draws. */
const box = (name: string, value: string, attributes = ''): string =>
  `<span class="cz-box"><input type="radio" name="${name}" value="${value}"${attributes}><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="cz-dot" cx="12" cy="12" r="5.5"/></svg></span>`;

export const radioGroup: ComponentDoc = {
  slug: 'radio-group',
  name: 'Radio group',
  group: 'Forms',
  summary:
    'Picks one of a few choices. The dot pops in with a spring and the one it leaves shrinks away; radios stay round, so they never read as checkboxes.',
  items: ['checkbox'],
  examples: [
    {
      layout: 'stack',
      html: `
<fieldset class="cz-radio-group">
  <legend class="cz-field-label" style="margin-bottom: 10px">Delivery</legend>
  <label class="cz-check">${box('radio-group-delivery', 'standard', ' checked')}<span class="cz-check-text">Standard<small>3 to 5 days, free</small></span></label>
  <label class="cz-check">${box('radio-group-delivery', 'express')}<span class="cz-check-text">Express<small>1 to 2 days</small></span></label>
  <label class="cz-check">${box('radio-group-delivery', 'pickup')}Pick up in store</label>
</fieldset>`,
      react: `
import { Radio, RadioGroup } from './crumza/components/checkbox';

export function Example() {
  return (
    <RadioGroup defaultValue="standard">
      <legend className="cz-field-label" style={{ marginBottom: 10 }}>
        Delivery
      </legend>
      <Radio value="standard" description="3 to 5 days, free">
        Standard
      </Radio>
      <Radio value="express" description="1 to 2 days">
        Express
      </Radio>
      <Radio value="pickup">Pick up in store</Radio>
    </RadioGroup>
  );
}`,
    },
    {
      title: 'Side by side',
      description:
        '<code>orientation="horizontal"</code> sets the choices in a row that wraps when it runs out of room. With no legend, name the group with <code>aria-label</code>.',
      layout: 'stack',
      html: `
<fieldset class="cz-radio-group" data-orientation="horizontal" aria-label="Size">
  <label class="cz-check">${box('radio-group-size', 's')}Small</label>
  <label class="cz-check">${box('radio-group-size', 'm', ' checked')}Medium</label>
  <label class="cz-check">${box('radio-group-size', 'l')}Large</label>
</fieldset>`,
      react: `
import { Radio, RadioGroup } from './crumza/components/checkbox';

export function Example() {
  return (
    <RadioGroup aria-label="Size" orientation="horizontal" defaultValue="m">
      <Radio value="s">Small</Radio>
      <Radio value="m">Medium</Radio>
      <Radio value="l">Large</Radio>
    </RadioGroup>
  );
}`,
    },
    {
      title: 'Controlled',
      description:
        '<code>value</code> and <code>onValueChange</code> keep the choice in your state. In plain HTML the radios are native: read the checked one on <code>change</code>.',
      layout: 'stack',
      html: `
<fieldset class="cz-radio-group">
  <legend class="cz-field-label" style="margin-bottom: 10px">Billing</legend>
  <label class="cz-check">${box('radio-group-billing', 'monthly')}Monthly</label>
  <label class="cz-check">${box('radio-group-billing', 'yearly', ' checked')}<span class="cz-check-text">Yearly<small>Two months free</small></span></label>
</fieldset>`,
      react: `
import { useState } from 'react';
import { Radio, RadioGroup } from './crumza/components/checkbox';

export function Example() {
  const [billing, setBilling] = useState('yearly');
  return (
    <RadioGroup value={billing} onValueChange={setBilling}>
      <legend className="cz-field-label" style={{ marginBottom: 10 }}>
        Billing
      </legend>
      <Radio value="monthly">Monthly</Radio>
      <Radio value="yearly" description="Two months free">
        Yearly
      </Radio>
    </RadioGroup>
  );
}`,
    },
  ],
  props: [
    {
      name: 'value',
      html: 'checked',
      values: 'string',
      description: "The chosen radio's value, when the parent keeps it.",
    },
    {
      name: 'defaultValue',
      html: 'checked',
      values: 'string',
      description: 'The radio chosen at first, when the group keeps its own choice, and after a form reset.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string) => void',
      description: "Called with the new choice's value. In plain HTML, follow <code>change</code>.",
    },
    {
      name: 'name',
      html: 'name',
      values: 'string',
      description: "The radios' name in a form. Default: one made up for the group.",
    },
    {
      name: 'orientation',
      html: 'data-orientation',
      values: 'vertical, horizontal',
      fallback: 'vertical',
    },
    {
      name: 'value (Radio)',
      html: 'value',
      values: 'string',
      description: "What this choice stands for: the group's value while it is chosen.",
    },
    {
      name: 'description (Radio)',
      html: '.cz-check-text small',
      values: 'ReactNode',
      description: 'A second line at the small size.',
    },
  ],
  html: [
    'Radios in a <code>&lt;fieldset class="cz-radio-group"&gt;</code> that share one <code>name</code>, unique on the page, so the browser keeps one chosen and the arrow keys move between them. It needs no script.',
    'Each radio is a native input in a <code>.cz-box</code>, with its dot drawn in the SVG after it, inside a <code>&lt;label class="cz-check"&gt;</code>.',
  ],
  keyboard: [
    ['Tab', 'Moves focus into the group, onto the chosen radio, and on out of it.'],
    ['Arrow Down or Arrow Right', 'Chooses the next radio.'],
    ['Arrow Up or Arrow Left', 'Chooses the previous radio.'],
    ['Space', 'Chooses the focused radio.'],
  ],
  accessibility: [
    'A <code>&lt;fieldset&gt;</code> of native radios, so it is announced as a group and each choice as a radio.',
    'Name the group with a <code>&lt;legend&gt;</code> inside, or with <code>aria-label</code>. Each radio is named by its text and description; the dot is hidden from assistive technology.',
  ],
  notes: [
    'Radios come with the checkbox item: its stylesheet draws both, and it holds <code>RadioGroup</code> and <code>Radio</code>.',
    "Native props go to each radio's input; <code>className</code> and <code>style</code> go to the label around it. On the group they go to the fieldset.",
    'Checked fills follow <code>data-tone</code>, on the group or on any element around it.',
    'The legends in the examples take the look of a field label, <code>cz-field-label</code>, from <code>npx crumza add field</code>.',
  ],
};
