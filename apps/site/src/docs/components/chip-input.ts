import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

/** One chip, as plain HTML writes it: wrong ones are marked, and with a name each one goes with the form. */
const chip = (value: string, options: { readonly invalid?: boolean; readonly name?: string } = {}): string =>
  `<span class="cz-chip-input-item" data-value="${value}"${options.invalid ? ' data-invalid' : ''}><span class="cz-chip-input-value">${value}</span><button class="cz-chip-input-remove" type="button" aria-label="Remove ${value}${options.invalid ? ', not valid' : ''}">${svg('close')}</button>${options.name ? `<input type="hidden" name="${options.name}" value="${value}">` : ''}</span>`;

const EMAIL_INPUT = 'inputmode="email" autocapitalize="off" spellcheck="false" autocomplete="off"';

export const chipInput: ComponentDoc = {
  slug: 'chip-input',
  name: 'Chip input',
  group: 'Forms',
  summary:
    'Turns each value typed or pasted into a chip, such as people to invite by email. Chips pop in where the text was typed while the rest slide to make room, and a wrong value stays as a chip in the danger tone until it is removed.',
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="chip-input-invite">Invite people</label>
  <div class="cz-chip-input" data-validate="email" data-label-remove="Remove {value}" data-label-invalid="Remove {value}, not valid" data-label-added="{value} added" data-label-removed="{value} removed">
    ${chip('asha@example.com')}
    ${chip('dev@example.com')}
    <input id="chip-input-invite" placeholder="Type or paste emails" ${EMAIL_INPUT} aria-describedby="chip-input-invite-hint">
  </div>
  <span class="cz-field-hint" id="chip-input-invite-hint">Separate them with commas, spaces or Enter.</span>
</div>`,
      react: `
import { useState } from 'react';
import { ChipInput } from './crumza/components/chip-input';
import { Field } from './crumza/components/field';

export function Example() {
  const [emails, setEmails] = useState(['asha@example.com', 'dev@example.com']);
  return (
    <Field label="Invite people" hint="Separate them with commas, spaces or Enter.">
      <ChipInput
        placeholder="Type or paste emails"
        validate="email"
        value={emails}
        onValueChange={setEmails}
        removeLabel={(value) => \`Remove \${value}\`}
        invalidLabel={(value) => \`Remove \${value}, not valid\`}
        addedLabel={(value) => \`\${value} added\`}
        removedLabel={(value) => \`\${value} removed\`}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Wrong values',
      description:
        'With <code>validate="email"</code>, a value that is not an email address still becomes a chip, in the danger tone, so it can be seen and removed; while there is one the input is invalid, and a field shows its error. <code>isEmail</code> is the same check, for the form that sends them.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="chip-input-wrong">Invite people</label>
  <div class="cz-chip-input" data-validate="email" data-label-remove="Remove {value}" data-label-invalid="Remove {value}, not valid" data-label-added="{value} added" data-label-removed="{value} removed">
    ${chip('asha@example.com')}
    ${chip('sam@', { invalid: true })}
    <input id="chip-input-wrong" placeholder="Type or paste emails" ${EMAIL_INPUT} aria-invalid="true" aria-describedby="chip-input-wrong-error">
  </div>
  <span class="cz-field-reveal"><span class="cz-field-error" id="chip-input-wrong-error">Remove the ones that are not email addresses.</span></span>
</div>`,
      react: `
import { useState } from 'react';
import { ChipInput, isEmail } from './crumza/components/chip-input';
import { Field } from './crumza/components/field';

export function Example() {
  const [emails, setEmails] = useState(['asha@example.com', 'sam@']);
  const wrong = emails.some((email) => !isEmail(email));
  return (
    <Field label="Invite people" error={wrong && 'Remove the ones that are not email addresses.'}>
      <ChipInput
        placeholder="Type or paste emails"
        validate="email"
        value={emails}
        onValueChange={setEmails}
        removeLabel={(value) => \`Remove \${value}\`}
        invalidLabel={(value) => \`Remove \${value}, not valid\`}
        addedLabel={(value) => \`\${value} added\`}
        removedLabel={(value) => \`\${value} removed\`}
      />
    </Field>
  );
}`,
    },
    {
      title: 'Your own separators and checks',
      description:
        '<code>separators</code> sets the keys that make a chip: here a comma and Enter, so a value can hold spaces. <code>validate</code> also takes a function, true for a good value. With <code>name</code>, each chip goes with the input\'s form, also one it names with <code>form</code>, and none goes while it is disabled. In plain HTML, write <code>data-separators=",Enter"</code> and <code>data-name</code>, and pass your own check to <code>chipInput(root, { validate })</code>.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="chip-input-places">Places</label>
  <div class="cz-chip-input" data-separators=",Enter" data-name="places" data-label-remove="Remove {value}" data-label-invalid="Remove {value}, not valid" data-label-added="{value} added" data-label-removed="{value} removed">
    ${chip('New York', { name: 'places' })}
    ${chip('Pune', { name: 'places' })}
    <input id="chip-input-places" placeholder="Add a place" autocomplete="off">
  </div>
</div>`,
      react: `
import { ChipInput } from './crumza/components/chip-input';

export function Example() {
  return (
    <div className="cz-field">
      <label className="cz-field-label" htmlFor="chip-input-places">
        Places
      </label>
      <ChipInput
        id="chip-input-places"
        name="places"
        placeholder="Add a place"
        separators={[',', 'Enter']}
        validate={(place) => place.length <= 40}
        defaultValue={['New York', 'Pune']}
        removeLabel={(value) => \`Remove \${value}\`}
        invalidLabel={(value) => \`Remove \${value}, not valid\`}
        addedLabel={(value) => \`\${value} added\`}
        removedLabel={(value) => \`\${value} removed\`}
      />
    </div>
  );
}`,
    },
  ],
  props: [
    {
      name: 'value',
      html: '.cz-chip-input-item',
      values: 'string[]',
      description: "The chips' values, when the parent keeps them.",
    },
    {
      name: 'defaultValue',
      html: '.cz-chip-input-item',
      values: 'string[]',
      description: 'The values at first, when the field keeps its own. A form reset brings them back.',
    },
    {
      name: 'onValueChange',
      html: '',
      values: '(value: string[]) => void',
      description:
        'Called with the new values whenever a chip is added or removed. In plain HTML, follow <code>cz:change</code>.',
    },
    {
      name: 'separators',
      html: 'data-separators',
      values: 'Single characters, and Enter',
      fallback: "[',', ';', ' ', 'Enter']",
      description:
        'The keys that make a chip of the text before them. A space stands for any white space. Pasted text also splits on tabs and new lines.',
    },
    {
      name: 'validate',
      html: 'data-validate',
      values: "'email', (value: string) => boolean",
      description:
        'Which values are good. A wrong one still becomes a chip, in the danger tone, and the input turns invalid.',
    },
    {
      name: 'removeLabel',
      html: 'data-label-remove',
      values: '(value: string) => string',
      description:
        "Required. The name of a chip's remove button, in the page's language: Remove asha@example.com. In plain HTML, a template where <code>{value}</code> is the value.",
    },
    {
      name: 'invalidLabel',
      html: 'data-label-invalid',
      values: '(value: string) => string',
      fallback: 'removeLabel',
      description:
        "The name of a wrong chip's remove button, so a screen reader hears what the colour shows: Remove sam@, not valid.",
    },
    {
      name: 'addedLabel, removedLabel',
      html: 'data-label-added, data-label-removed',
      values: '(value: string) => string',
      description:
        "What a screen reader hears as a chip comes or goes, such as asha@example.com added, in the page's one status region. Left out, nothing is said.",
    },
    {
      name: 'name',
      html: 'data-name',
      values: 'string',
      description:
        "Each chip goes with the input's form as a hidden input of this name, also a form named with <code>form</code>, and not while the input is disabled; the typed text does not.",
    },
    {
      name: 'required',
      html: 'required',
      values: 'true, false',
      fallback: 'false',
      description: 'Asks for at least one chip before the form is sent.',
    },
    {
      name: 'disabled',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'Disables the input and the remove buttons.',
    },
  ],
  html: [
    'Put the input in a <code>.cz-chip-input</code>, with any first chips before it: a <code>.cz-chip-input-item</code> with <code>data-value</code>, its words in a <code>.cz-chip-input-value</code> and a <code>.cz-chip-input-remove</code> button. The chips the behaviour makes look the same.',
    "Every change fires <code>cz:change</code> on the <code>.cz-chip-input</code>, bubbling, with every chip's value, in order, as <code>detail.value</code>.",
    'To set the chips from a script, dispatch <code>cz:value-set</code> on the <code>.cz-chip-input</code> with a list of values as <code>detail</code>; an empty list clears it. Text being typed stays, nothing is said, and no <code>cz:change</code> fires.',
    'Wrong chips carry <code>data-invalid</code>, and the input <code>aria-invalid="true"</code> while there is one.',
    'A <code>readonly</code> input, or <code>readOnly</code> in React, keeps its chips: Backspace, the remove buttons and paste change nothing, the remove buttons are off, and the chips still go with the form. A disabled one keeps them too, and sends none.',
    "The words come from the page, on the <code>.cz-chip-input</code>, with <code>{value}</code> for the chip's value: <code>data-label-remove</code> names a remove button, <code>data-label-invalid</code> a wrong chip's, and <code>data-label-added</code> and <code>data-label-removed</code> are said as chips come and go. A form reset, also after the field has left the page and come back, brings back the chips it held at first.",
    '<code>chipInput(root, options)</code> wires one chip input, such as one added after <code>enhance()</code> ran, and returns a function that undoes it. <code>options.validate</code> checks each value with your own function.',
    '<code>isEmail(value)</code>, from <code>./crumza/components/chip-list.js</code>, is the check <code>data-validate="email"</code> runs, for the script that sends the form.',
  ],
  keyboard: [
    ['Comma, semicolon or Space', 'Makes a chip of the text before it; anything after it keeps typing.'],
    ['Enter', "Makes a chip of the text. It never sends the form around the field: the form's own button does."],
    ['Backspace', 'In an empty input, takes the last chip off. Held down to erase text, it stops at the chips.'],
    ['Enter or Space on a remove button', 'Takes that chip off and puts focus back in the input.'],
  ],
  accessibility: [
    'The input keeps its own label: give it an id for a <code>&lt;label for&gt;</code>, or put the chip input in a field. Every prop but <code>className</code> and <code>style</code> goes to the input.',
    "Each remove button is named in the page's words, such as Remove asha@example.com, and sits in the tab order before the input. A wrong chip says so in that name: Remove sam@, not valid. Each chip that comes or goes is said in the page's one status region.",
    'While a chip is wrong, the input carries <code>aria-invalid="true"</code>; give it an error that says what to fix, as a field does.',
    'Leaving the field makes a chip of what was typed; a remove button pressed with the pointer leaves focus, and the text, in the input.',
  ],
  notes: [
    'A pasted list splits on the separators, tabs and new lines, and "Ada Park &lt;ada@example.com&gt;", as mail apps copy it, gives the address alone. One plain value pastes as text, to type on from.',
    'Values are kept as typed and appear once each, compared without case. Wrong ones go with the form too: block sending while the input is invalid, or leave them out with <code>isEmail</code>.',
    'With less motion, new chips only fade in, a removed chip goes at once, and nothing slides.',
    'The examples lay it out with the classes of a <a href="/docs/components/text-field/">field</a>, from <code>npx crumza add field</code>.',
  ],
  mistakes: [
    '<code>cz:change</code> bubbles, and the select, the spreadsheet and other parts fire it too; a listener on a form or the page should check that <code>event.target</code> is its own <code>.cz-chip-input</code>.',
  ],
};
