import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

/** The mark a chosen option shows: the check icon, as the option's own. */
const check = svg('check').replace('class="cz-icon"', 'class="cz-icon cz-option-check"');

/** One option of the list, as plain HTML writes it. */
const option = (value: string, label: string, selected = false): string =>
  `<div class="cz-option" role="option" tabindex="-1" aria-selected="${selected}" data-value="${value}"><span class="cz-option-label">${label}</span>${check}</div>`;

export const combobox: ComponentDoc = {
  slug: 'combobox',
  name: 'Combobox',
  group: 'Forms',
  summary:
    'Picks from a long list by typing. The list grows out of the field and filters as you type, inking the part that matches; one plate follows the arrow keys and the pointer.',
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="combobox-city-label" for="combobox-city">City</label>
  <div class="cz-combobox">
    <input class="cz-input" id="combobox-city" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="combobox-city-list" aria-labelledby="combobox-city-label" placeholder="Search cities" autocomplete="off">
    <button class="cz-combobox-toggle" type="button" tabindex="-1" aria-label="Show options">${svg('chevron')}</button>
  </div>
  <div class="cz-popover cz-listbox" id="combobox-city-list" role="listbox" popover="manual" aria-labelledby="combobox-city-label">
    ${option('bengaluru', 'Bengaluru')}
    ${option('dubai', 'Dubai')}
    ${option('lisbon', 'Lisbon')}
    ${option('mumbai', 'Mumbai')}
    ${option('new-york', 'New York')}
    ${option('san-francisco', 'San Francisco')}
    ${option('singapore', 'Singapore')}
    ${option('tokyo', 'Tokyo')}
    <div class="cz-option-empty" hidden>No matching city</div>
  </div>
</div>`,
      react: `
import { Combobox, ComboboxEmpty } from './crumza/components/combobox';

export function Example() {
  return (
    <div className="cz-field">
      <label className="cz-field-label" id="combobox-city-label" htmlFor="combobox-city">
        City
      </label>
      <Combobox
        id="combobox-city"
        aria-labelledby="combobox-city-label"
        placeholder="Search cities"
        options={[
          { value: 'bengaluru', label: 'Bengaluru' },
          { value: 'dubai', label: 'Dubai' },
          { value: 'lisbon', label: 'Lisbon' },
          { value: 'mumbai', label: 'Mumbai' },
          { value: 'new-york', label: 'New York' },
          { value: 'san-francisco', label: 'San Francisco' },
          { value: 'singapore', label: 'Singapore' },
          { value: 'tokyo', label: 'Tokyo' },
        ]}
      >
        <ComboboxEmpty>No matching city</ComboboxEmpty>
      </Combobox>
    </div>
  );
}`,
    },
    {
      title: 'Options as elements',
      description:
        'Options can be <code>ComboboxOption</code> children; here <code>value</code> and <code>onValueChange</code> keep the choice in your state, and the field shows its label. In plain HTML, mark the chosen option <code>aria-selected="true"</code> and give the field its label as <code>value</code>.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="combobox-owner-label" for="combobox-owner">Owner</label>
  <div class="cz-combobox">
    <input class="cz-input" id="combobox-owner" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="combobox-owner-list" aria-labelledby="combobox-owner-label" placeholder="Search people" autocomplete="off" value="Mira Kale">
    <button class="cz-combobox-toggle" type="button" tabindex="-1" aria-label="Show options">${svg('chevron')}</button>
  </div>
  <div class="cz-popover cz-listbox" id="combobox-owner-list" role="listbox" popover="manual" aria-labelledby="combobox-owner-label">
    ${option('asha', 'Asha Rao')}
    ${option('dev', 'Dev Iyer')}
    ${option('jon', 'Jon Silva')}
    ${option('lena', 'Lena Ortiz')}
    ${option('mira', 'Mira Kale', true)}
    <div class="cz-option-empty" hidden>No one by that name</div>
  </div>
</div>`,
      react: `
import { useState } from 'react';
import { Combobox, ComboboxEmpty, ComboboxOption } from './crumza/components/combobox';

export function Example() {
  const [owner, setOwner] = useState('mira');
  return (
    <div className="cz-field">
      <label className="cz-field-label" id="combobox-owner-label" htmlFor="combobox-owner">
        Owner
      </label>
      <Combobox
        id="combobox-owner"
        aria-labelledby="combobox-owner-label"
        placeholder="Search people"
        value={owner}
        onValueChange={setOwner}
      >
        <ComboboxOption value="asha">Asha Rao</ComboboxOption>
        <ComboboxOption value="dev">Dev Iyer</ComboboxOption>
        <ComboboxOption value="jon">Jon Silva</ComboboxOption>
        <ComboboxOption value="lena">Lena Ortiz</ComboboxOption>
        <ComboboxOption value="mira">Mira Kale</ComboboxOption>
        <ComboboxEmpty>No one by that name</ComboboxEmpty>
      </Combobox>
    </div>
  );
}`,
    },
  ],
  props: [
    {
      name: 'options',
      html: '[role="option"]',
      values: '{ value, label }[]',
      description: 'The options. <code>ComboboxOption</code> children work too, and come after these.',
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
      description: 'The option chosen at first, when the combobox keeps its own choice.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string) => void',
      description: "Called with the chosen option's value. In plain HTML, follow <code>cz:select</code>.",
    },
    {
      name: 'filter',
      html: '',
      values: '(label: string, query: string) => number',
      fallback: 'contains',
      description:
        'Which options match the typed text, and where the match is inked: the index the match starts at, or -1. The default, <code>contains</code>, matches anywhere in the label, ignoring case; plain HTML always does.',
    },
    {
      name: 'disabled',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'Disables the field and its toggle.',
    },
    {
      name: 'children',
      html: '.cz-option, .cz-option-empty',
      values: 'ComboboxOption, ComboboxEmpty',
      description:
        'Options as elements, directly or in fragments, and a <code>ComboboxEmpty</code> that shows when nothing matches.',
    },
    {
      name: 'value (ComboboxOption)',
      html: 'data-value',
      values: 'string',
      description: 'What the option stands for; the combobox reports it when the option is chosen.',
    },
    {
      name: 'children (ComboboxOption)',
      html: '.cz-option-label',
      values: 'string',
      description:
        "The option's words: what the list shows, what the typed text is matched against, and what the field takes.",
    },
  ],
  html: [
    'The input needs <code>role="combobox"</code> and <code>aria-controls</code> with the id of its list: a <code>popover="manual"</code> element with <code>role="listbox"</code>, holding <code>role="option"</code> items with their words in a <code>.cz-option-label</code>. A <code>.cz-option-empty</code> in the list shows when nothing matches.',
    'Choosing fires <code>cz:select</code> on the <code>.cz-combobox</code>, bubbling, with the option as <code>item</code>, its <code>data-value</code> (or its label) as <code>value</code>, and its <code>label</code>. The option is marked <code>aria-selected="true"</code> and the field takes its label.',
    'While the list is open, the <code>.cz-combobox</code> carries <code>data-open</code> and the input <code>aria-expanded="true"</code>.',
    '<code>combobox(root)</code> wires one combobox, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    [
      'Arrow Down or Arrow Up',
      'Opens the list with the first match in hand; in an open list, moves to the next or previous match, wrapping round at either end.',
    ],
    [
      'Enter',
      'Chooses the option in hand. An Enter that commits text from an input method, as in Japanese or Chinese, does not.',
    ],
    ['Escape', 'Closes the list; with the list closed, clears the text.'],
    ['Tab', 'Closes the list and moves focus on.'],
  ],
  accessibility: [
    'The field is an input with <code>role="combobox"</code>, <code>aria-autocomplete="list"</code>, <code>aria-expanded</code> and <code>aria-controls</code>. Focus stays in it: the option in hand is its <code>aria-activedescendant</code>.',
    'Options have <code>role="option"</code>, with <code>aria-selected="true"</code> on the chosen one; the check is hidden from assistive technology.',
    'Name it with <code>aria-labelledby</code> or <code>aria-label</code>. In React the list takes the same name; in plain HTML, name the list too.',
    'The toggle sits out of the tab order and keeps focus in the field. In React it is named Show options.',
  ],
  notes: [
    'Every other prop, <code>className</code> included, goes to the input.',
    'With less motion, the plate moves to each option at once.',
    'The examples lay it out with the classes of a <a href="/docs/components/text-field/">field</a>, from <code>npx crumza add field</code>.',
  ],
};
