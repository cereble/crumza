import type { ComponentDoc } from '../types.ts';

/** One option of a select's list, as plain HTML writes it. */
export const option = (
  value: string,
  label: string,
  state: { readonly selected?: boolean; readonly disabled?: boolean } = {},
): string =>
  `<div class="cz-select-option" role="option" tabindex="-1" aria-selected="${state.selected === true}"${state.disabled ? ' aria-disabled="true"' : ''} data-value="${value}">${label}</div>`;

/** A group of options under a heading. */
const group = (id: string, label: string, options: readonly string[]): string =>
  `<div class="cz-select-group" role="group" aria-labelledby="${id}">
          <div class="cz-select-heading" role="presentation" id="${id}">${label}</div>
          ${options.join('\n          ')}
        </div>`;

export const select: ComponentDoc = {
  slug: 'select',
  name: 'Select',
  group: 'Forms',
  summary:
    "Picks one option from a list that grows out of the field. One plate glides over the option in hand, the chosen option's check draws in and the field's words change on a spring. Type to jump to an option, or search a long list; on a phone the list comes up as a sheet you can throw away.",
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="select-country-label" for="select-country">Country</label>
  <div class="cz-select">
    <button class="cz-select-trigger" type="button" id="select-country" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="select-country-list" aria-labelledby="select-country-label select-country-value"><span class="cz-select-value" id="select-country-value">India</span></button>
    <input type="hidden" name="country" value="in">
    <div class="cz-select-popup" popover="manual">
      <div class="cz-select-list" id="select-country-list" role="listbox" tabindex="-1" aria-labelledby="select-country-label">
        ${option('br', 'Brazil')}
        ${option('de', 'Germany')}
        ${option('in', 'India', { selected: true })}
        ${option('jp', 'Japan')}
        ${option('ke', 'Kenya')}
        ${option('ae', 'United Arab Emirates')}
        ${option('us', 'United States')}
      </div>
    </div>
  </div>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Select } from './crumza/components/select';

export function Example() {
  return (
    <Field label="Country">
      <Select
        name="country"
        defaultValue="in"
        options={[
          { value: 'br', label: 'Brazil' },
          { value: 'de', label: 'Germany' },
          { value: 'in', label: 'India' },
          { value: 'jp', label: 'Japan' },
          { value: 'ke', label: 'Kenya' },
          { value: 'ae', label: 'United Arab Emirates' },
          { value: 'us', label: 'United States' },
        ]}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Search and groups',
      description:
        'With <code>search</code>, a long list opens with a search field: typing filters the options and inks the letters that match, the arrow keys move through what is left and Enter chooses. Options can sit in groups under a heading, and a disabled one stays in the list but cannot be chosen. <code>placeholder</code> says what to do until something is chosen. In plain HTML, write <code>data-search</code>, <code>data-label-search</code>, <code>data-label-empty</code> and <code>data-placeholder</code> on the select.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="select-zone-label" for="select-zone">Time zone</label>
  <div class="cz-select" data-search data-label-search="Search time zones" data-label-empty="No time zone by that name" data-placeholder="Choose a time zone">
    <button class="cz-select-trigger" type="button" id="select-zone" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="select-zone-list" aria-labelledby="select-zone-label select-zone-value"><span class="cz-select-value" id="select-zone-value" data-placeholder>Choose a time zone</span></button>
    <div class="cz-select-popup" popover="manual">
      <div class="cz-select-list" id="select-zone-list" role="listbox" tabindex="-1" aria-labelledby="select-zone-label">
        ${group('select-zone-americas', 'Americas', [option('new-york', 'New York'), option('sao-paulo', 'São Paulo')])}
        ${group('select-zone-europe', 'Europe', [option('lisbon', 'Lisbon'), option('zurich', 'Zurich')])}
        ${group('select-zone-asia', 'Asia', [option('kolkata', 'Kolkata'), option('singapore', 'Singapore'), option('tokyo', 'Tokyo', { disabled: true })])}
      </div>
    </div>
  </div>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Select } from './crumza/components/select';

export function Example() {
  return (
    <Field label="Time zone">
      <Select
        search
        searchLabel="Search time zones"
        emptyLabel="No time zone by that name"
        placeholder="Choose a time zone"
        options={[
          {
            label: 'Americas',
            options: [
              { value: 'new-york', label: 'New York' },
              { value: 'sao-paulo', label: 'São Paulo' },
            ],
          },
          {
            label: 'Europe',
            options: [
              { value: 'lisbon', label: 'Lisbon' },
              { value: 'zurich', label: 'Zurich' },
            ],
          },
          {
            label: 'Asia',
            options: [
              { value: 'kolkata', label: 'Kolkata' },
              { value: 'singapore', label: 'Singapore' },
              { value: 'tokyo', label: 'Tokyo', disabled: true },
            ],
          },
        ]}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Controlled',
      description:
        '<code>value</code> and <code>onValueChange</code> keep the choice in your state. In plain HTML, follow <code>cz:change</code> on the select, which carries the value.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="select-currency-label" for="select-currency">Currency</label>
  <div class="cz-select">
    <button class="cz-select-trigger" type="button" id="select-currency" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="select-currency-list" aria-labelledby="select-currency-label select-currency-value" aria-describedby="select-currency-hint"><span class="cz-select-value" id="select-currency-value">Euro</span></button>
    <div class="cz-select-popup" popover="manual">
      <div class="cz-select-list" id="select-currency-list" role="listbox" tabindex="-1" aria-labelledby="select-currency-label">
        ${option('usd', 'US dollar')}
        ${option('eur', 'Euro', { selected: true })}
        ${option('inr', 'Indian rupee')}
      </div>
    </div>
  </div>
  <span class="cz-field-hint" id="select-currency-hint">Invoices are sent in it.</span>
</div>`,
      react: `
import { useState } from 'react';
import { Field } from './crumza/components/field';
import { Select } from './crumza/components/select';

export function Example() {
  const [currency, setCurrency] = useState('eur');
  return (
    <Field label="Currency" hint="Invoices are sent in it.">
      <Select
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
      title: 'Required, in a form',
      description:
        'With <code>name</code>, the value goes with the form in a hidden input, and a form reset brings back the first choice. With <code>required</code> the form waits for a choice, and the browser points at the select. In plain HTML, put the hidden input in the select and write <code>aria-required="true"</code> on the trigger.',
      layout: 'stack',
      html: `
<form class="cz-field">
  <label class="cz-field-label" id="select-plan-label" for="select-plan">Plan</label>
  <div class="cz-select" data-placeholder="Choose a plan">
    <button class="cz-select-trigger" type="button" id="select-plan" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="select-plan-list" aria-labelledby="select-plan-label select-plan-value" aria-required="true"><span class="cz-select-value" id="select-plan-value" data-placeholder>Choose a plan</span></button>
    <input type="hidden" name="plan" value="">
    <div class="cz-select-popup" popover="manual">
      <div class="cz-select-list" id="select-plan-list" role="listbox" tabindex="-1" aria-labelledby="select-plan-label">
        ${option('free', 'Free')}
        ${option('team', 'Team')}
        ${option('enterprise', 'Enterprise', { disabled: true })}
      </div>
    </div>
  </div>
</form>`,
      react: `
import { Field } from './crumza/components/field';
import { Select } from './crumza/components/select';

export function Example() {
  return (
    <form>
      <Field label="Plan">
        <Select
          name="plan"
          required
          placeholder="Choose a plan"
          options={[
            { value: 'free', label: 'Free' },
            { value: 'team', label: 'Team' },
            { value: 'enterprise', label: 'Enterprise', disabled: true },
          ]}
        />
      </Field>
    </form>
  );
}`,
    },
  ],
  props: [
    {
      name: 'options',
      html: '[role="option"], .cz-select-group',
      values: '{ value, label, disabled }[], and { label, options } for a group',
      description: 'The options, in order. A disabled one stays in the list but cannot be chosen.',
    },
    {
      name: 'value',
      html: 'aria-selected',
      values: 'string',
      description: "The chosen option's value, when the parent keeps it.",
    },
    {
      name: 'defaultValue',
      html: 'aria-selected',
      values: 'string',
      description:
        'The option chosen at first, when the select keeps its own choice, and after a form reset. Default: none when there is a placeholder, otherwise the first option that is enabled.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string) => void',
      description: 'Called with the value of each new choice. In plain HTML, follow <code>cz:change</code>.',
    },
    {
      name: 'placeholder',
      html: 'data-placeholder',
      values: 'string',
      description: 'What the select says while nothing is chosen.',
    },
    {
      name: 'name',
      html: 'input[type="hidden"]',
      values: 'string',
      description: 'The value goes with a form under this name, in a hidden input.',
    },
    {
      name: 'required',
      html: 'aria-required',
      values: 'true, false',
      fallback: 'false',
      description: 'The form will not send without a choice.',
    },
    {
      name: 'disabled',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'Disables the select; its value does not go with the form.',
    },
    {
      name: 'search',
      html: 'data-search',
      values: 'true, false',
      fallback: 'false',
      description: 'A search field above the options, which filters them as you type and inks what matches.',
    },
    {
      name: 'searchLabel',
      html: 'data-label-search',
      values: 'string',
      description:
        "With <code>search</code>: the search field's name and placeholder, in the page's language, such as Search.",
    },
    {
      name: 'emptyLabel',
      html: 'data-label-empty',
      values: 'string',
      description: 'With <code>search</code>: what the list says when nothing matches, such as No matches.',
    },
  ],
  html: [
    'Inside a <code>.cz-select</code>: a <code>.cz-select-trigger</code> button with <code>role="combobox"</code> whose <code>.cz-select-value</code> shows the chosen option, an optional hidden input that takes the value for a form, and a <code>.cz-select-popup</code> with <code>popover="manual"</code> holding the <code>.cz-select-list</code> listbox. Options are <code>role="option"</code> rows of plain words with <code>data-value</code>; mark the chosen one <code>aria-selected="true"</code>. A group is a <code>.cz-select-group</code> with <code>role="group"</code>, named by its <code>.cz-select-heading</code>.',
    'Every choice fires <code>cz:change</code> on the <code>.cz-select</code>, bubbling, with the value as <code>detail.value</code>. The hidden input and <code>aria-selected</code> follow it.',
    'To set the value from a script, dispatch <code>cz:value-set</code> on the <code>.cz-select</code> with the value as <code>detail</code>, or an empty string to go back to the placeholder. The select shows it at once and, as a native select does, fires no <code>cz:change</code>. A value whose option has not come yet is kept and shown once it does.',
    'The options are read as the list has them each time, so options added later count. A value the hidden input names before its option is in the list, as when options come after a fetch, stays in the form and is shown once its option comes; while nothing is chosen, an option that comes marked <code>aria-selected="true"</code> is taken as the choice. A form reset, also after the select has left the page and come back, puts back the option chosen at first.',
    'The option the keys are on carries <code>data-active</code>, which the stylesheet paints as focus: focus itself stays on the trigger or the search. The search words come from the page, as <code>data-label-search</code> and <code>data-label-empty</code> on the <code>.cz-select</code>; one that is missing is named in a warning on the console.',
    "Whatever the markup leaves out, the behaviour fills in: ids for the list and the options, the trigger's ARIA, and its name from its label and its words.",
    '<code>select(root)</code> wires one select, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    ['Enter, Space, Arrow Down or Arrow Up', 'Opens the list on the chosen option.'],
    [
      'Home or End',
      'Opens the list on the first or the last option; in an open list, moves there. In the search field, they move through the text.',
    ],
    ['Arrow Down or Arrow Up', 'In an open list, moves to the next or the previous option, stopping at either end.'],
    ['Alt+Arrow Up', 'In an open list, chooses the option in hand and closes the list.'],
    ['Page Down or Page Up', 'Moves ten options at a time.'],
    [
      'Letters',
      'Move to the option they start; one letter over and over goes round the options that start with it. With a search, typing filters the list instead.',
    ],
    ['Enter or Space', 'Chooses the option in hand and closes the list. In the search field, Space types a space.'],
    ['Escape', 'Closes the list and puts focus back on the select.'],
    ['Tab', 'Moves focus on; the list closes as focus leaves the select.'],
  ],
  accessibility: [
    'The trigger is a button with <code>role="combobox"</code>, <code>aria-haspopup="listbox"</code>, <code>aria-expanded</code> and <code>aria-controls</code>. It is named by its label and then its words, through <code>aria-labelledby</code>, so a screen reader hears Country, India.',
    'While the list is open, focus stays on the trigger and the option in hand is its <code>aria-activedescendant</code>. With a search, focus is in the search field, which points at the option in hand the same way; when a search matches nothing, a status line says so.',
    'Options have <code>role="option"</code> and <code>aria-selected</code>; a disabled one has <code>aria-disabled="true"</code>. A group has <code>role="group"</code> and is named by its heading.',
    'A click on the label focuses the select without opening it, as on a native select. A required select has <code>aria-required="true"</code>, and when the browser points at it, focus goes to the select.',
  ],
  notes: [
    'On a narrow touch screen the list comes up as a sheet from the bottom instead: it rises on a spring, follows a drag, and a drag past a third of its height or a flick throws it away. Its rows are at least 44 px tall, the chosen option is in view, and choosing closes it as the sheet leaves. The page behind dims and takes no presses. Its search waits for a tap, so the keyboard does not cover the list.',
    "The search field's text is 16 px on touch screens, under which phones zoom into a field.",
    'A <code>Select</code> that keeps its own choice, with no <code>placeholder</code> and no <code>defaultValue</code>, takes the first enabled option once its options come, as after a fetch, without calling <code>onValueChange</code>: it is the starting choice, as on a first render that had them.',
    'With less motion, the list fades in place, the sheet appears and leaves at once, and the plate and the words land at once. A choice made with the keys always lands at once.',
    'Where a browser has no CSS anchor positioning, script places the list under the select and keeps it there as the page scrolls or the window resizes.',
    `For the system's own picker, use the <a href="/docs/components/native-select/">native select</a>; to choose many, the <a href="/docs/components/multi-select/">multi select</a>.`,
    'Every other prop, such as <code>id</code>, <code>aria-describedby</code> or <code>aria-invalid</code>, goes to the trigger; <code>className</code> and <code>style</code> go to the <code>.cz-select</code>. The examples put it in a <a href="/docs/components/text-field/">field</a>, for its label: <code>npx crumza add field</code>.',
  ],
  mistakes: [
    'A <code>Select</code> with <code>value</code> and no <code>onValueChange</code> that sets it closes on a choice and changes nothing; keep the value in state, or use <code>defaultValue</code>.',
    "Listening for <code>change</code> hears nothing, since the plain HTML behaviour sets the hidden input from script, which fires no event, and React's <code>Select</code> takes no <code>onChange</code>; follow <code>cz:change</code> on the <code>.cz-select</code>, or <code>onValueChange</code>, which gets the value.",
    '<code>cz:change</code> bubbles, and other parts fire it too; a listener on a container should check that <code>event.target</code> is its own <code>.cz-select</code>.',
    'A select with no <code>&lt;label for&gt;</code> pointing at its trigger, no field, and no <code>aria-labelledby</code> or <code>aria-label</code> is named only by the option it shows; give it a label.',
    'In plain HTML, the select does nothing until <code>enhance()</code> runs, and <code>select(root)</code> finds the trigger, the hidden input and the popup only as direct children of the <code>.cz-select</code>; keep them there, as the examples do.',
    '<code>required</code> on the hidden input asks for nothing, as browsers never check hidden inputs; write <code>aria-required="true"</code> on the trigger, which makes the field the form checks.',
  ],
};
