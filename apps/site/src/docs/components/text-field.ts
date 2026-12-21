import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const textField: ComponentDoc = {
  slug: 'text-field',
  name: 'Text field',
  group: 'Forms',
  summary:
    'Takes text, with a label above it and a hint or an error under it. The input deepens on hover and lightens on focus; a wrong value shakes once and its error slides open, then folds away when it is cleared.',
  items: ['field', 'input'],
  examples: [
    {
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="text-field-name">Display name</label>
  <input class="cz-input" id="text-field-name" placeholder="Asha Rao" aria-describedby="text-field-name-hint">
  <span class="cz-field-hint" id="text-field-name-hint">Your team sees it on comments and files.</span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Input } from './crumza/components/input';

export function Example() {
  return (
    <Field label="Display name" hint="Your team sees it on comments and files.">
      <Input placeholder="Asha Rao" />
    </Field>
  );
}`,
    },
    {
      title: 'Error',
      description:
        'While <code>error</code> is set, it slides open under the input, which tints and shakes once; cleared, it folds away. In plain HTML, <code>setInvalid(field, invalid)</code> does the same.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="text-field-email">Email</label>
  <input class="cz-input" id="text-field-email" type="email" value="asha@" aria-invalid="true" aria-describedby="text-field-email-error">
  <span class="cz-field-reveal"><span class="cz-field-error" id="text-field-email-error">Enter a full email address.</span></span>
</div>`,
      react: `
import { useState } from 'react';
import { Field } from './crumza/components/field';
import { Input } from './crumza/components/input';

export function Example() {
  const [error, setError] = useState('Enter a full email address.');
  return (
    <Field label="Email" error={error}>
      <Input
        type="email"
        defaultValue="asha@"
        onChange={(event) => {
          if (event.currentTarget.validity.valid) setError('');
        }}
        onBlur={(event) => {
          if (!event.currentTarget.validity.valid) setError('Enter a full email address.');
        }}
      />
    </Field>
  );
}`,
    },
    {
      title: 'With an icon and a clear button',
      description:
        'A <code>leading</code> icon and a <code>trailing</code> clear button sit inside the input, and the button shows only while there is text. With no visible label, name the input with <code>aria-label</code>.',
      layout: 'stack',
      html: `
<span class="cz-input-group">
  ${svg('search')}
  <input class="cz-input" placeholder="Search projects, people, files" aria-label="Search">
  <button type="button" class="cz-input-clear" aria-label="Clear search">${svg('close')}</button>
</span>`,
      react: `
import { Input, InputClear } from './crumza/components/input';

export function Example() {
  return (
    <Input
      placeholder="Search projects, people, files"
      aria-label="Search"
      leading={${jsx('search')}}
      trailing={<InputClear aria-label="Clear search" />}
    />
  );
}`,
    },
    {
      title: 'Multiline',
      description: 'With <code>multiline</code>, the input is a textarea that grows with its text, up to 240 px.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="text-field-note">Note</label>
  <textarea class="cz-input" id="text-field-note" placeholder="Add a note for Mira Kale" aria-describedby="text-field-note-hint"></textarea>
  <span class="cz-field-hint" id="text-field-note-hint">Sent with the invite.</span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Input } from './crumza/components/input';

export function Example() {
  return (
    <Field label="Note" hint="Sent with the invite.">
      <Input multiline placeholder="Add a note for Mira Kale" />
    </Field>
  );
}`,
    },
    {
      title: 'Disabled',
      description: 'A disabled input fades and takes no typing; its hint can say why.',
      layout: 'stack',
      html: `
<div class="cz-field">
  <label class="cz-field-label" for="text-field-team">Team</label>
  <input class="cz-input" id="text-field-team" value="Design" disabled aria-describedby="text-field-team-hint">
  <span class="cz-field-hint" id="text-field-team-hint">Set by your workspace.</span>
</div>`,
      react: `
import { Field } from './crumza/components/field';
import { Input } from './crumza/components/input';

export function Example() {
  return (
    <Field label="Team" hint="Set by your workspace.">
      <Input defaultValue="Design" disabled />
    </Field>
  );
}`,
    },
  ],
  props: [
    {
      name: 'label (Field)',
      html: '.cz-field-label',
      values: 'ReactNode',
      description: 'Text above the control, which names it: a <code>&lt;label&gt;</code> that points at the control.',
    },
    {
      name: 'hint (Field)',
      html: '.cz-field-hint',
      values: 'ReactNode',
      description: 'Text under the control, which describes it.',
    },
    {
      name: 'error (Field)',
      html: '.cz-field-error',
      values: 'ReactNode',
      description:
        'What is wrong with the value. While it is set, it slides open under the control and describes it, and the control turns invalid: tinted, and shaken once.',
    },
    {
      name: 'multiline (Input)',
      html: '&lt;textarea&gt;',
      values: 'true, false',
      fallback: 'false',
      description: 'A textarea that grows with its text.',
    },
    {
      name: 'leading (Input)',
      html: '.cz-input-group &gt; svg',
      values: 'ReactNode',
      description: 'An icon at the start, inside the input.',
    },
    {
      name: 'trailing (Input)',
      html: '.cz-input-clear, .cz-kbd',
      values: 'ReactNode',
      description:
        'At the end, inside the input: an <code>InputClear</code>, a key hint (<code>kbd.cz-kbd</code>), or both. A key hint fades out once the input has focus or text.',
    },
    {
      name: 'aria-label (InputClear)',
      html: 'aria-label',
      values: 'string',
      description:
        "The clear button's name, for what it clears, such as Clear search, in your page's language. Required.",
    },
  ],
  html: [
    "<code>setInvalid(field, invalid, { shake })</code> marks the input, textarea or select in a <code>.cz-field</code> invalid or valid with <code>aria-invalid</code>. Invalid opens the field's error, adds it to the control's <code>aria-describedby</code> and shakes the control once, unless <code>shake</code> is <code>false</code>; valid folds the error away. An error that opens, or changes its words, is said to a screen reader.",
    'The error is markup the field holds from the start: a <code>.cz-field-error</code> inside a <code>.cz-field-reveal</code> under the control. It stays folded until the control has <code>aria-invalid="true"</code>.',
    'A <code>.cz-input-clear</code> button empties the input in its group, fires <code>input</code> and puts focus back; on a <code>readonly</code> or <code>disabled</code> input it does nothing, in React too. The group carries <code>data-empty</code> while the input is empty, which hides the button.',
    '<code>clearButton(button)</code> wires one clear button, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [
    ['Tab', 'Moves focus into the input, then to its clear button while it shows.'],
    ['Enter or Space', 'On the clear button, empties the input and puts focus back in it.'],
  ],
  accessibility: [
    'The label is a <code>&lt;label for&gt;</code>, so it names the control. The hint and the error describe it through <code>aria-describedby</code> and never become part of its name.',
    'In React, the field hands its one child the id its label points at, the description, and <code>aria-invalid</code> while there is an error. In plain HTML, write the <code>for</code>, <code>id</code> and <code>aria-describedby</code> yourself.',
    "A folded error is hidden from screen readers too. One that opens later, or changes its words, is said through the page's polite announcer, in React and through <code>setInvalid</code> alike, since a screen reader would not notice it unfold.",
    'Name an input with no visible label with <code>aria-label</code>, and the clear button for what it clears; in React, <code>InputClear</code> takes its <code>aria-label</code> as a required prop, since the kit holds no words of its own. The icons are hidden from assistive technology.',
  ],
  notes: [
    'Native props go to the input or textarea. With a <code>leading</code> or <code>trailing</code> part, <code>className</code> and <code>style</code> go to the <code>.cz-input-group</code> around it.',
    'A field holds one control. Besides an input, it takes a <a href="/docs/components/select/">select</a>, a <a href="/docs/components/slider/">slider</a>, or a plain input, select or textarea, and hands each the same id, description and invalid state.',
    'With less motion, the input does not shake.',
  ],
  mistakes: [
    "In plain HTML, a <code>.cz-field-label</code> sits beside the input, not around it, so without a <code>for</code> that names the input's <code>id</code> it names nothing; write both, or use React's <code>Field</code>, which ties them.",
    'In React, <code>Field</code> hands its id, description and invalid state to its one child, so with two children, a fragment, or a component of your own that does not pass <code>id</code>, <code>aria-describedby</code> and <code>aria-invalid</code> on to its input, the label points at nothing; keep one control in each field and pass those props through.',
    'An <code>Input</code> with <code>value</code> and no <code>onChange</code> that sets it cannot be typed in, as React puts the old value back after each key; keep the value in state, or use <code>defaultValue</code>.',
    'A <code>.cz-field-error</code> written straight into the field always shows; wrap it in a <code>.cz-field-reveal</code>, which opens only while the control has <code>aria-invalid="true"</code>.',
    "In plain HTML, a <code>.cz-input-clear</code> button empties nothing until <code>enhance()</code> runs, and only the input in its own <code>.cz-input-group</code>; in React, an <code>InputClear</code> works only as an <code>Input</code>'s <code>trailing</code> part.",
  ],
};
