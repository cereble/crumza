import type { ComponentDoc } from '../types.ts';

/** The cells the code shows in, one per character. */
const cells = (count: number): string =>
  Array.from({ length: count }, () => '<span class="cz-code-cell" aria-hidden="true"></span>').join('\n  ');

export const codeInput: ComponentDoc = {
  slug: 'code-input',
  name: 'Code input',
  group: 'Forms',
  summary:
    'Takes a one-time code. Paste and autofill work and each character pops into its cell; a wrong code shakes and clears, the right one turns green.',
  examples: [
    {
      html: `
<div class="cz-code">
  <input inputmode="numeric" autocomplete="one-time-code" aria-label="Verification code">
  ${cells(6)}
</div>`,
      react: `
import { CodeInput } from './crumza/components/code-input';

export function Example() {
  return <CodeInput aria-label="Verification code" />;
}`,
    },
    {
      title: 'Checking the code',
      description:
        'A full code calls <code>onComplete</code>, and <code>state</code> shows the verdict: done turns it green, error shakes it, says <code>labels.error</code> to a screen reader and clears it for another try. In plain HTML, follow <code>cz:complete</code>, call <code>setCodeState(root, state)</code>, and put the words in <code>data-label-error</code>.',
      html: `
<div class="cz-code" data-state="done" data-label-error="That code is not right. Try again.">
  <input inputmode="numeric" autocomplete="one-time-code" aria-label="Verification code" value="246810">
  ${cells(6)}
</div>`,
      react: `
import { useState } from 'react';
import { CodeInput, type CodeState } from './crumza/components/code-input';

export function Example() {
  const [state, setState] = useState<CodeState | null>(null);
  const check = async (code: string): Promise<void> => {
    setState(null);
    const response = await fetch('/api/verify', { method: 'POST', body: code });
    setState(response.ok ? 'done' : 'error');
  };
  return (
    <CodeInput
      aria-label="Verification code"
      labels={{ error: 'That code is not right. Try again.' }}
      state={state}
      onComplete={check}
    />
  );
}`,
    },
    {
      title: 'Letters and digits',
      description:
        '<code>length</code> sets the number of cells. With an <code>inputMode</code> other than numeric, the code takes letters as well, leaving out spaces.',
      html: `
<div class="cz-code">
  <input inputmode="text" autocomplete="off" aria-label="Join code">
  ${cells(4)}
</div>`,
      react: `
import { CodeInput } from './crumza/components/code-input';

export function Example() {
  return <CodeInput aria-label="Join code" length={4} inputMode="text" autoComplete="off" />;
}`,
    },
  ],
  props: [
    {
      name: 'labels',
      html: 'data-label-error',
      values: '{ error: string }',
      description:
        "The words it says, in your page's language: <code>error</code> is said to a screen reader when a code is wrong, such as That code is not right. Try again.",
    },
    {
      name: 'length',
      html: '.cz-code-cell',
      values: 'number',
      fallback: '6',
      description: 'How many characters the code has, one cell each. In plain HTML, one cell per character.',
    },
    {
      name: 'onComplete',
      html: '',
      values: '(code: string) => void',
      description:
        'Called with the full code when it is typed or pasted, once for each code. In plain HTML, follow <code>cz:complete</code>.',
    },
    {
      name: 'state',
      html: 'data-state',
      values: 'done, error, null',
      fallback: 'null',
      description:
        'The verdict on the full code: done turns it green; error shakes it, then clears it for another try. Set it back to null while a new code is checked.',
    },
    {
      name: 'defaultValue',
      html: 'value',
      values: 'string',
      description: 'The code at first. A full one is not reported.',
    },
    {
      name: 'inputMode',
      html: 'inputmode',
      values: 'An input mode, such as numeric or text',
      fallback: 'numeric',
      description: 'Numeric takes digits only; any other mode takes every character but spaces.',
    },
    {
      name: 'autoComplete',
      html: 'autocomplete',
      values: 'string',
      fallback: 'one-time-code',
    },
  ],
  html: [
    'One real <code>&lt;input&gt;</code> lies over the cells, so typing, paste and one-time-code autofill work. Put one <code>.cz-code-cell</code> after it for each character; with <code>inputmode="numeric"</code> it takes digits only.',
    'A full code, typed or pasted, fires <code>cz:complete</code> on the <code>.cz-code</code>, bubbling, with the code as <code>detail.value</code>. A code that is already full when it is wired is not reported, and one code is reported once, however many keys come after it is full.',
    "<code>setCodeState(root, state)</code> shows the verdict: <code>'done'</code> turns the cells green; <code>'error'</code> marks the input <code>aria-invalid=\"true\"</code>, says the words of the <code>.cz-code</code>'s <code>data-label-error</code> to a screen reader, shakes the cells, and half a second after the shake empties the code for another try; <code>null</code> takes the verdict away.",
    '<code>codeInput(root)</code> wires one code input, such as one added after <code>enhance()</code> ran, and returns a function that undoes it.',
  ],
  keyboard: [['Backspace', 'Removes the last character.']],
  accessibility: [
    'One real input holds the whole code, so it is read and typed as one field; the cells are hidden from assistive technology.',
    'Name it with <code>aria-label</code>, such as Verification code.',
    'A wrong code marks the input <code>aria-invalid="true"</code> until it is edited or cleared, and says the words you give (<code>labels.error</code>, or <code>data-label-error</code> in plain HTML) to a screen reader through the page\'s polite announcer.',
    'The right code shows in colour only, so say it in words as well, such as in text beside the cells.',
  ],
  mistakes: [
    '<code>cz:complete</code> bubbles; a listener on a form or the page that holds more than one code input should check that <code>event.target</code> is its own <code>.cz-code</code>.',
    'A wrong code with no words to say is silent for a screen reader; give <code>labels.error</code> in React or <code>data-label-error</code> on the <code>.cz-code</code> in plain HTML.',
    'A <code>maxlength</code> on the input cuts a pasted code with spaces in it before they are taken out; leave it off, the cells keep the code to length.',
  ],
  notes: [
    'Pasting 123 456 fills all six cells: in numeric mode everything but digits is taken out, in any other mode the spaces.',
    'Every other prop goes to the input.',
    'With less motion, a wrong code does not shake; it still clears.',
  ],
};
