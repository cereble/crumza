import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';
import { option } from './select.ts';

/** One chip, as plain HTML writes it: the option's words, its remove button and, with a name, its hidden input. */
const chip = (value: string, label: string, name?: string): string =>
  `<span class="cz-chip-input-item" data-value="${value}"><span class="cz-chip-input-value">${label}</span><button class="cz-chip-input-remove" type="button" tabindex="-1" aria-label="Remove ${label}">${svg('close')}</button>${name ? `<input type="hidden" name="${name}" value="${value}">` : ''}</span>`;

export const multiSelect: ComponentDoc = {
  slug: 'multi-select',
  name: 'Multi select',
  group: 'Forms',
  summary:
    "Picks any number of options. The chosen ones sit in the field as chips that pop in, slide to make room and shrink away, while the field grows with its rows; the list stays open while you choose and each option's tick draws in.",
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="multi-select-labels-label" for="multi-select-labels">Labels</label>
  <div class="cz-multi-select" data-name="labels" data-placeholder="Add labels" data-label-count="{count} chosen" data-label-remove="Remove {label}">
    <div class="cz-multi-select-field">
      <button class="cz-multi-select-trigger" type="button" id="multi-select-labels" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="multi-select-labels-list" aria-labelledby="multi-select-labels-label multi-select-labels-value"><span class="cz-select-value" id="multi-select-labels-value">2 chosen</span></button>
      ${chip('design', 'Design', 'labels')}
      ${chip('research', 'Research', 'labels')}
    </div>
    <div class="cz-select-popup" popover="manual">
      <div class="cz-select-list" id="multi-select-labels-list" role="listbox" tabindex="-1" aria-multiselectable="true" aria-labelledby="multi-select-labels-label">
        ${option('bug', 'Bug')}
        ${option('design', 'Design', { selected: true })}
        ${option('docs', 'Docs')}
        ${option('feature', 'Feature')}
        ${option('research', 'Research', { selected: true })}
        ${option('security', 'Security')}
      </div>
    </div>
  </div>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { MultiSelect } from './crumza/components/multi-select';

export function Example() {
  return (
    <Field label="Labels">
      <MultiSelect
        name="labels"
        placeholder="Add labels"
        countLabel={(count) => \`\${count} chosen\`}
        removeLabel={(label) => \`Remove \${label}\`}
        defaultValue={['design', 'research']}
        options={[
          { value: 'bug', label: 'Bug' },
          { value: 'design', label: 'Design' },
          { value: 'docs', label: 'Docs' },
          { value: 'feature', label: 'Feature' },
          { value: 'research', label: 'Research' },
          { value: 'security', label: 'Security' },
        ]}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Search, select all and clear',
      description:
        '<code>search</code> puts a search field above the options, and <code>actions</code> adds Select all and Clear under them, which act on the options the search shows; each brings words of its own to give. Here <code>value</code> and <code>onValueChange</code> keep the choice in your state. In plain HTML, write <code>data-search</code> and <code>data-actions</code> with the words each needs, as the example does, and follow <code>cz:change</code>.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="multi-select-people-label" for="multi-select-people">Reviewers</label>
  <div class="cz-multi-select" data-placeholder="Add reviewers" data-search data-actions data-label-search="Search people" data-label-empty="No one by that name" data-label-select-all="Select all" data-label-clear="Clear" data-label-count="{count} chosen" data-label-remove="Remove {label}">
    <div class="cz-multi-select-field">
      <button class="cz-multi-select-trigger" type="button" id="multi-select-people" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="multi-select-people-list" aria-labelledby="multi-select-people-label multi-select-people-value"><span class="cz-select-value" id="multi-select-people-value">1 chosen</span></button>
      ${chip('asha', 'Asha Rao')}
    </div>
    <div class="cz-select-popup" popover="manual">
      <div class="cz-select-list" id="multi-select-people-list" role="listbox" tabindex="-1" aria-multiselectable="true" aria-labelledby="multi-select-people-label">
        ${option('asha', 'Asha Rao', { selected: true })}
        ${option('dev', 'Dev Iyer')}
        ${option('jon', 'Jon Silva')}
        ${option('lena', 'Lena Ortiz')}
        ${option('mira', 'Mira Kale')}
        ${option('sam', 'Sam Park', { disabled: true })}
      </div>
    </div>
  </div>
</div>`,
      react: `
import { useState } from 'react';
import { Field } from './crumza/components/field';
import { MultiSelect } from './crumza/components/multi-select';

export function Example() {
  const [reviewers, setReviewers] = useState(['asha']);
  return (
    <Field label="Reviewers">
      <MultiSelect
        search
        searchLabel="Search people"
        emptyLabel="No one by that name"
        actions
        selectAllLabel="Select all"
        clearLabel="Clear"
        countLabel={(count) => \`\${count} chosen\`}
        removeLabel={(label) => \`Remove \${label}\`}
        placeholder="Add reviewers"
        value={reviewers}
        onValueChange={setReviewers}
        options={[
          { value: 'asha', label: 'Asha Rao' },
          { value: 'dev', label: 'Dev Iyer' },
          { value: 'jon', label: 'Jon Silva' },
          { value: 'lena', label: 'Lena Ortiz' },
          { value: 'mira', label: 'Mira Kale' },
          { value: 'sam', label: 'Sam Park', disabled: true },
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
      html: '[role="option"], .cz-select-group',
      values: '{ value, label, disabled }[], and { label, options } for a group',
      description: 'The options, in order. A disabled one cannot be chosen, nor taken off when it is.',
    },
    {
      name: 'value',
      html: '.cz-chip-input-item',
      values: 'string[]',
      description: 'The chosen values, in the order the chips show them, when the parent keeps them.',
    },
    {
      name: 'defaultValue',
      html: '.cz-chip-input-item',
      values: 'string[]',
      description: 'The values chosen at first, when the select keeps its own. A form reset brings them back.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string[]) => void',
      description:
        'Called with every chosen value whenever one is added or taken off. In plain HTML, follow <code>cz:change</code>.',
    },
    {
      name: 'placeholder',
      html: 'data-placeholder',
      values: 'string',
      description: 'What the field says while nothing is chosen.',
    },
    {
      name: 'name',
      html: 'data-name',
      values: 'string',
      description: 'Each value goes with a form under this name, as a hidden input in its chip.',
    },
    {
      name: 'required',
      html: 'aria-required',
      values: 'true, false',
      fallback: 'false',
      description: 'The form will not send without at least one value.',
    },
    {
      name: 'disabled',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'Disables the field and the remove buttons; the values do not go with the form.',
    },
    {
      name: 'search',
      html: 'data-search',
      values: 'true, false',
      fallback: 'false',
      description: 'A search field above the options, which filters them as you type and inks what matches.',
    },
    {
      name: 'actions',
      html: 'data-actions',
      values: 'true, false',
      fallback: 'false',
      description: 'Select all and Clear under the options, for the options a search shows.',
    },
    {
      name: 'searchLabel, emptyLabel',
      html: 'data-label-search, data-label-empty',
      values: 'string',
      description:
        "With <code>search</code>: the search field's name and placeholder, such as Search, and what the list says when nothing matches, such as No matches.",
    },
    {
      name: 'selectAllLabel, clearLabel',
      html: 'data-label-select-all, data-label-clear',
      values: 'string',
      description: "With <code>actions</code>: the actions' words, such as Select all and Clear.",
    },
    {
      name: 'removeLabel',
      html: 'data-label-remove',
      values: '(label: string) => string',
      description:
        "Required. The name of a chip's remove button, from the option's words: Remove Design. In plain HTML, a template where <code>{label}</code> is the option's words.",
    },
    {
      name: 'countLabel',
      html: 'data-label-count',
      values: '(count: number) => string',
      description:
        'Required. How many are chosen, in words, such as 2 chosen: the field shows them, and a screen reader hears them after each change. In plain HTML, a template with <code>{count}</code>.',
    },
  ],
  html: [
    `Inside a <code>.cz-multi-select</code>: a <code>.cz-multi-select-field</code> holding a <code>.cz-multi-select-trigger</code> button with <code>role="combobox"</code> and a chip for each chosen option, then the select's <code>.cz-select-popup</code> whose <code>.cz-select-list</code> has <code>aria-multiselectable="true"</code>. A chip is the chip input's: a <code>.cz-chip-input-item</code> with <code>data-value</code>, its words in a <code>.cz-chip-input-value</code> and a <code>.cz-chip-input-remove</code> button. The chips the behaviour makes look the same.`,
    'Every change fires <code>cz:change</code> on the <code>.cz-multi-select</code>, bubbling, with every chosen value, in the order of the chips, as <code>detail.value</code>.',
    'To set the values from a script, dispatch <code>cz:value-set</code> on the <code>.cz-multi-select</code> with a list of them as <code>detail</code>; an empty list clears it. The chips move to their places at once and, as with a native select, no <code>cz:change</code> fires.',
    'The words come from the page, on the <code>.cz-multi-select</code>, so the kit holds no English: <code>data-label-count</code> (<code>{count} chosen</code>), <code>data-label-remove</code> (<code>Remove {label}</code>), and with a search or actions <code>data-label-search</code>, <code>data-label-empty</code>, <code>data-label-select-all</code> and <code>data-label-clear</code>. One that is missing is named in a warning on the console.',
    "The options are read as the list has them each time, so options added later count, and a chip made before its option comes, as after a fetch, takes the option's words then. The option the keys are on carries <code>data-active</code>, which the stylesheet paints as focus. A form reset, also after the select has left the page and come back, brings back the values chosen at first.",
    '<code>multiSelect(root)</code> wires one multi select, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    ['Enter, Space, Arrow Down or Arrow Up', 'Opens the list on the first chosen option.'],
    ['Arrow Down, Arrow Up, Home, End, Page Down, Page Up', 'Move through the options, stopping at either end.'],
    ['Letters', 'Move to the option they start; with a search, typing filters the list instead.'],
    ['Enter or Space', 'Chooses or clears the option in hand; the list stays open. In the search field, Space types.'],
    ['Backspace', 'On the field, takes the last chip off.'],
    ['Escape', 'Closes the list and puts focus back on the field, also from Select all or Clear.'],
    ['Tab', 'Moves to Select all and Clear when there are any, then on; the list closes as focus leaves the select.'],
  ],
  accessibility: [
    'The trigger is a button with <code>role="combobox"</code> that fills the field under the chips. It is named by its label and then by how many are chosen, so a screen reader hears Labels, 2 chosen; the page\'s one status region says the new count after each change.',
    'The list has <code>aria-multiselectable="true"</code>, and each option <code>aria-selected</code>. While it is open the option in hand is the <code>aria-activedescendant</code> of the trigger, or of the search field.',
    "Each chip's remove button is named Remove and the option's words. It sits out of the tab order, so the field is one Tab stop: from the keys, Backspace or the list takes a value off.",
  ],
  notes: [
    "On a narrow touch screen the list comes up as a sheet from the bottom, as the select's does, and stays up while you choose; a drag or a flick throws it away.",
    "Chips come and go with the chip input's motion; with less motion, new chips only fade in and the rest land at once.",
    'The examples lay it out with the classes of a <a href="/docs/components/text-field/">field</a>, from <code>npx crumza add field</code>.',
  ],
  mistakes: [
    '<code>cz:change</code> bubbles, and the select, the chip input and other parts fire it too; a listener on a form or the page should check that <code>event.target</code> is its own <code>.cz-multi-select</code>.',
  ],
};
