import type { ComponentDoc } from '../types.ts';

export const nativeSelect: ComponentDoc = {
  slug: 'native-select',
  name: 'Native select',
  group: 'Forms',
  summary:
    "Picks one option with the browser's own select, for forms that want the system's picker. In Chrome the list grows out of the field and its options settle in one after another; elsewhere it is the system list.",
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="native-select-country">Country</label>
  <span class="cz-native-select">
    <select class="cz-input" id="native-select-country">
      <option value="de">Germany</option>
      <option value="in" selected>India</option>
      <option value="jp">Japan</option>
      <option value="ae">United Arab Emirates</option>
      <option value="us">United States</option>
    </select>
  </span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { NativeSelect } from './crumza/components/native-select';

export function Example() {
  return (
    <Field label="Country">
      <NativeSelect
        defaultValue="in"
        options={[
          { value: 'de', label: 'Germany' },
          { value: 'in', label: 'India' },
          { value: 'jp', label: 'Japan' },
          { value: 'ae', label: 'United Arab Emirates' },
          { value: 'us', label: 'United States' },
        ]}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Controlled',
      description:
        '<code>value</code> and <code>onValueChange</code> keep the choice in your state. In plain HTML the select is native: read its <code>value</code> on <code>change</code>.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="native-select-currency">Currency</label>
  <span class="cz-native-select">
    <select class="cz-input" id="native-select-currency" aria-describedby="native-select-currency-hint">
      <option value="usd">US dollar</option>
      <option value="eur" selected>Euro</option>
      <option value="inr">Indian rupee</option>
    </select>
  </span>
  <span class="cz-field-hint" id="native-select-currency-hint">Invoices are sent in it.</span>
</div>`,
      react: `
import { useState } from 'react';
import { Field } from './crumza/components/field';
import { NativeSelect } from './crumza/components/native-select';

export function Example() {
  const [currency, setCurrency] = useState('eur');
  return (
    <Field label="Currency" hint="Invoices are sent in it.">
      <NativeSelect
        value={currency}
        onValueChange={setCurrency}
        options={[
          { value: 'usd', label: 'US dollar' },
          { value: 'eur', label: 'Euro' },
          { value: 'inr', label: 'Indian rupee' },
        ]}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Disabled options',
      description: 'An option with <code>disabled</code> stays in the list but cannot be chosen.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="native-select-plan">Plan</label>
  <span class="cz-native-select">
    <select class="cz-input" id="native-select-plan">
      <option value="free">Free</option>
      <option value="team" selected>Team</option>
      <option value="enterprise" disabled>Enterprise</option>
    </select>
  </span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { NativeSelect } from './crumza/components/native-select';

export function Example() {
  return (
    <Field label="Plan">
      <NativeSelect
        defaultValue="team"
        options={[
          { value: 'free', label: 'Free' },
          { value: 'team', label: 'Team' },
          { value: 'enterprise', label: 'Enterprise', disabled: true },
        ]}
      />
    </Field>
  );
}`,
    },
  ],
  props: [
    {
      name: 'options',
      html: '&lt;option&gt;',
      values: '{ value, label, disabled }[]',
      description: 'The choices, in order. A disabled one cannot be chosen.',
    },
    {
      name: 'value',
      html: 'selected',
      values: 'string',
      description: "The chosen option's value, when the parent keeps it.",
    },
    {
      name: 'defaultValue',
      html: 'selected',
      values: 'string',
      description:
        'The option chosen at first, when the select keeps its own choice, and after a form reset. Default: the first option that is enabled.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string) => void',
      description: 'Called with the value of each new choice. In plain HTML, follow <code>change</code>.',
    },
  ],
  html: [
    'A native <code>&lt;select class="cz-input"&gt;</code> inside a <code>&lt;span class="cz-native-select"&gt;</code>, which draws the chevron. It needs no script: mark the chosen option with <code>selected</code>.',
  ],
  accessibility: [
    'A native <code>&lt;select&gt;</code>, so the keyboard and screen readers work as they do for any select on the platform.',
    'Name it with a label. In a field, the label points at it and the hint and error describe it.',
  ],
  notes: [
    "The list is the browser's own. Where the browser supports <code>appearance: base-select</code>, as Chrome does, it grows out of the field and its options settle in one after another; elsewhere it is the system list.",
    'Native props go to the select; <code>className</code> and <code>style</code> go to the <code>.cz-native-select</code> frame around it, which draws the chevron.',
    'For a list that looks and moves the same everywhere, with search, groups and a sheet on phones, use the <a href="/docs/components/select/">select</a>.',
    'The examples put it in a <a href="/docs/components/text-field/">field</a>, for its label: <code>npx crumza add field</code>.',
  ],
};
