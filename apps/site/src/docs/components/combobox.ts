import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

/** The mark a chosen option shows: the check icon, as the option's own. */
const check = svg('check').replace('class="cz-icon"', 'class="cz-icon cz-option-check"');

/** One option of the list, as plain HTML writes it. */
const option = (value: string, label: string, state: { selected?: boolean; disabled?: boolean } = {}): string =>
  `<div class="cz-option" role="option" tabindex="-1" aria-selected="${state.selected === true}"${state.disabled ? ' aria-disabled="true"' : ''} data-value="${value}"><span class="cz-option-label">${label}</span>${check}</div>`;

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
    <input type="hidden" name="city">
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
    <div class="cz-option-empty" aria-hidden="true" hidden>No matching city</div>
  </div>
</div>`,
      react: `
import { Combobox, ComboboxEmpty } from './crumza/components/combobox';
import { Field } from './crumza/components/field';

export function Example() {
  return (
    <Field label="City">
      <Combobox
        placeholder="Search cities"
        name="city"
        labels={{ toggle: 'Show options' }}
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
    </Field>
  );
}`,
    },
    {
      title: 'Options as elements',
      description:
        'Options can be <code>ComboboxOption</code> children; here <code>value</code> and <code>onValueChange</code> keep the choice in your state, and the field shows its label. A <code>disabled</code> option shows but cannot be chosen. In plain HTML, mark the chosen option <code>aria-selected="true"</code>, a disabled one <code>aria-disabled="true"</code>, and give the field its label as <code>value</code>.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" id="combobox-owner-label" for="combobox-owner">Owner</label>
  <div class="cz-combobox">
    <input class="cz-input" id="combobox-owner" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="combobox-owner-list" aria-labelledby="combobox-owner-label" placeholder="Search people" autocomplete="off" value="Mira Kale">
    <button class="cz-combobox-toggle" type="button" tabindex="-1" aria-label="Show people">${svg('chevron')}</button>
  </div>
  <div class="cz-popover cz-listbox" id="combobox-owner-list" role="listbox" popover="manual" aria-labelledby="combobox-owner-label">
    ${option('asha', 'Asha Rao')}
    ${option('dev', 'Dev Iyer')}
    ${option('jon', 'Jon Silva')}
    ${option('lena', 'Lena Ortiz', { disabled: true })}
    ${option('mira', 'Mira Kale', { selected: true })}
    <div class="cz-option-empty" aria-hidden="true" hidden>No one by that name</div>
  </div>
</div>`,
      react: `
import { useState } from 'react';
import { Combobox, ComboboxEmpty, ComboboxOption } from './crumza/components/combobox';
import { Field } from './crumza/components/field';

export function Example() {
  const [owner, setOwner] = useState('mira');
  return (
    <Field label="Owner">
      <Combobox
        placeholder="Search people"
        labels={{ toggle: 'Show people' }}
        value={owner}
        onValueChange={setOwner}
      >
        <ComboboxOption value="asha">Asha Rao</ComboboxOption>
        <ComboboxOption value="dev">Dev Iyer</ComboboxOption>
        <ComboboxOption value="jon">Jon Silva</ComboboxOption>
        <ComboboxOption value="lena" disabled>Lena Ortiz</ComboboxOption>
        <ComboboxOption value="mira">Mira Kale</ComboboxOption>
        <ComboboxEmpty>No one by that name</ComboboxEmpty>
      </Combobox>
    </Field>
  );
}`,
    },
  ],
  props: [
    {
      name: 'options',
      html: '[role="option"]',
      values: '{ value, label, disabled }[]',
      description:
        'The options. A disabled one shows but cannot be chosen. <code>ComboboxOption</code> children work too, and come after these.',
    },
    {
      name: 'value',
      html: 'aria-selected',
      values: 'string',
      description: "The chosen option's value, when the parent keeps it; an empty string for none.",
    },
    {
      name: 'defaultValue',
      html: 'aria-selected',
      values: 'string',
      description: 'The option chosen at first, when the combobox keeps its own choice. A form reset brings it back.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string) => void',
      description:
        "Called with the chosen option's value, and with an empty string when the field is cleared. In plain HTML, follow <code>cz:change</code>.",
    },
    {
      name: 'name',
      html: 'input[type="hidden"]',
      values: 'string',
      description:
        'The chosen value goes with a form under this name, in a hidden input; the typed words do not. In plain HTML, put the hidden input with the name in the <code>.cz-combobox</code>.',
    },
    {
      name: 'labels',
      html: 'aria-label',
      values: '{ toggle }',
      description:
        "Required. The words it reads out, in the page's language: the toggle's name, such as Show options. In plain HTML, the toggle's own <code>aria-label</code>.",
    },
    {
      name: 'filter',
      html: 'data-filter="none"',
      values: '(label: string, query: string) => number, or false',
      fallback: 'contains',
      description:
        'Which options match the typed text, and where the match is inked: the index the match starts at, or -1. The default, <code>contains</code>, matches anywhere in the label, ignoring case. <code>false</code> shows every option it has, for a page that brings the matches itself, as from a server: follow the typing with <code>onInput</code> and change the options. In plain HTML, <code>data-filter="none"</code> on the <code>.cz-combobox</code> does the same; follow the field\'s <code>input</code>.',
    },
    {
      name: 'required',
      html: 'required',
      values: 'true, false',
      fallback: 'false',
      description:
        'The form will not send without a choice: words that name no option give way as the field is left, so the field is empty without one.',
    },
    {
      name: 'disabled',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'Disables the field and its toggle; the value does not go with the form.',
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
      name: 'disabled (ComboboxOption)',
      html: 'aria-disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'The option shows, but the keys pass it by and a click does not choose it.',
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
    'The input needs <code>role="combobox"</code> and <code>aria-controls</code> with the id of its list: a <code>popover="manual"</code> element with <code>role="listbox"</code>, holding <code>role="option"</code> items with their words in a <code>.cz-option-label</code>. The options are read as the list has them each time, so options added after a fetch count at once, also while the list is open. A <code>.cz-option-empty</code> in the list shows when nothing matches.',
    "A hidden input in the <code>.cz-combobox</code> takes the chosen value for a form, in step with the words: leaving the field with words that name an option chooses it, any other words give way to the chosen option's, and an emptied field, or Escape on a closed list, clears the value. A value the hidden input names before its option is in the list, as when options come after a fetch, stays through a visit to the field, and the field shows its option's words once it comes; a chosen option that leaves the list keeps its value and its words. Give the name to the hidden input, not to the field, which would send the words.",
    'Choosing fires <code>cz:select</code> on the <code>.cz-combobox</code>, bubbling, with the option as <code>item</code>, its <code>data-value</code> (or its label) as <code>value</code>, and its <code>label</code>. The option is marked <code>aria-selected="true"</code> and the field takes its label. Every change of value, a cleared one too, fires <code>cz:change</code> with the value as <code>detail.value</code>.',
    "To set the value from a script, dispatch <code>cz:value-set</code> on the <code>.cz-combobox</code> with the value as <code>detail</code>, or an empty string to clear it. The field shows the option's words at once and, as a native field does, fires no <code>cz:change</code>.",
    'While the list is open, the <code>.cz-combobox</code> carries <code>data-open</code> and the input <code>aria-expanded="true"</code>. The option the keys are on carries <code>data-active</code>, which the stylesheet paints as focus.',
    '<code>combobox(root)</code> wires one combobox, such as one added after <code>enhance()</code> ran, and returns a function that undoes it. A form reset, also after the combobox has left the page and come back, puts back the value it held at first.',
  ],
  keyboard: [
    [
      'Arrow Down or Arrow Up',
      'Opens the list on every option with the chosen one in hand; with none chosen, on the first, or with Arrow Up the last. Once words are typed, it opens on their matches. In an open list, moves to the next or previous match, wrapping round at either end and passing disabled options by.',
    ],
    [
      'Enter',
      'Chooses the option in hand. With none, settles the words as leaving the field does. An Enter that commits text from an input method, as in Japanese or Chinese, does not choose.',
    ],
    [
      'Escape',
      'Closes the list; with the list closed, clears the words and the value. Either way a dialog around it stays open; with nothing to close or clear, Escape is left to the page.',
    ],
    ['Tab', 'Closes the list and moves focus on.'],
  ],
  accessibility: [
    'The field is an input with <code>role="combobox"</code>, <code>aria-autocomplete="list"</code>, <code>aria-expanded</code> and <code>aria-controls</code>. Focus stays in it: the option in hand is its <code>aria-activedescendant</code>.',
    'Options have <code>role="option"</code>, with <code>aria-selected="true"</code> on the chosen one and <code>aria-disabled="true"</code> on one that cannot be chosen; the check is hidden from assistive technology.',
    'A list holds options only, so the words for no match are hidden from it with <code>aria-hidden="true"</code> and said in the page\'s one status region instead, once each time the list runs out of matches.',
    'Name it with a label: in React, a <a href="/docs/components/text-field/">Field</a> around it, or <code>aria-labelledby</code> or <code>aria-label</code>, and the list takes the same name. In plain HTML, the label points at the field with <code>for</code>, and <code>aria-labelledby</code> names the field and the list.',
    "The toggle sits out of the tab order and keeps focus in the field. Name it in the page's words: its <code>aria-label</code>, or <code>labels.toggle</code> in React.",
  ],
  notes: [
    'Every other prop, <code>className</code> included, goes to the input. A <code>readonly</code> field, <code>readOnly</code> in React, opens no list and keeps its value.',
    "In React, a <code>value</code> whose options come later, as after a fetch, is kept: leaving the field before they come clears nothing, and the field shows the option's words once they come.",
    'With less motion, the plate moves to each option at once.',
    'Where a browser has no CSS anchor positioning, script places the list under the field and keeps it there as the page scrolls or the window resizes.',
    'The examples lay it out with the classes of a <a href="/docs/components/text-field/">field</a>, from <code>npx crumza add field</code>.',
  ],
  mistakes: [
    'A <code>name</code> on the visible field sends the words typed, not the value; in plain HTML give it to a hidden input in the <code>.cz-combobox</code>, and in React pass <code>name</code> to <code>Combobox</code>.',
    '<code>cz:select</code> and <code>cz:change</code> bubble, and the spreadsheet, the canvas and other parts fire events of the same names; a listener on a container should check that <code>event.target</code> is its own <code>.cz-combobox</code>.',
    "A <code>.cz-option-empty</code> with no words leaves a screen reader nothing to say when nothing matches; write them in the page's language.",
    "In plain HTML, the combobox finds its list only through the input's <code>aria-controls</code>; an id that names nothing leaves the field a plain input.",
  ],
};
