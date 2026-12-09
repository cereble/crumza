import type { ComponentDoc } from '../types.ts';

/** The copy mark: two sheets that turn into a tick once the value is on the clipboard. */
const MARK =
  '<svg class="cz-copy-icon" viewBox="0 0 24 24" aria-hidden="true"><g class="cz-copy-idle"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></g><path class="cz-copy-done" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** Where screen readers hear that it copied. */
const LIVE = '<span class="cz-sr" aria-live="polite"></span>';

export const copy: ComponentDoc = {
  slug: 'copy',
  name: 'Copy',
  group: 'Actions',
  summary:
    'A value someone pastes somewhere else, inside the sentence that asks for it. It reads as code, copies on a click or Enter, and its mark turns into a tick for a moment.',
  examples: [
    {
      html: `
<p>Name the project <button type="button" class="cz-copy" aria-label="Copy harbor-web"><code>harbor-web</code>${MARK}${LIVE}</button>, then paste <button type="button" class="cz-copy" aria-label="Copy https://example.com/harbor/hooks"><code>https://example.com/harbor/hooks</code>${MARK}${LIVE}</button> as its webhook address.</p>`,
      react: `
import { CopyButton } from './crumza/components/copy';

export function Example() {
  return (
    <p>
      Name the project <CopyButton>harbor-web</CopyButton>, then paste{' '}
      <CopyButton>https://example.com/harbor/hooks</CopyButton> as its webhook address.
    </p>
  );
}`,
    },
    {
      title: 'What it copies and says',
      description:
        '<code>value</code> puts something other than the text shown on the clipboard, and <code>copiedLabel</code> is what screen readers hear once it has copied. In plain HTML they are <code>data-copy</code> and <code>data-copied-label</code>.',
      html: `
<p>Add it to a project with <button type="button" class="cz-copy" data-copy="npx crumza add copy" data-copied-label="Command copied" aria-label="Copy npx crumza add copy"><code>crumza add copy</code>${MARK}${LIVE}</button>.</p>`,
      react: `
import { CopyButton } from './crumza/components/copy';

export function Example() {
  return (
    <p>
      Add it to a project with{' '}
      <CopyButton value="npx crumza add copy" copiedLabel="Command copied">
        crumza add copy
      </CopyButton>
      .
    </p>
  );
}`,
    },
  ],
  props: [
    {
      name: 'value',
      html: 'data-copy',
      values: 'Text',
      description: 'What goes on the clipboard, when it is not the text shown.',
    },
    {
      name: 'copiedLabel',
      html: 'data-copied-label',
      values: 'Text',
      fallback: 'Copied',
      description: 'What screen readers hear once it has copied.',
    },
    {
      name: 'onCopy',
      html: '',
      values: '<code>(value: string) =&gt; void</code>',
      description: 'Called with the value once it is on the clipboard. In plain HTML, follow <code>cz:copy</code>.',
    },
  ],
  html: [
    'A press copies <code>data-copy</code>, or else the text of its <code>&lt;code&gt;</code>. Then it sets <code>data-copied</code> for 1.6 seconds, says Copied, or <code>data-copied-label</code>, in its live region, and fires <code>cz:copy</code> on the button, bubbling, with <code>{ value }</code> in its detail.',
    'The markup needs the <code>&lt;code&gt;</code>, the mark, <code>&lt;svg class="cz-copy-icon"&gt;</code>, and an empty live region, <code>&lt;span class="cz-sr" aria-live="polite"&gt;</code>.',
    '<code>copy(button)</code> wires one copy button and returns a function that undoes it.',
  ],
  keyboard: [
    ['Enter or Space', 'Copies the value.'],
    ['Tab', 'Moves focus to the next control; focus shows the way hover does.'],
  ],
  accessibility: [
    'A native <code>&lt;button&gt;</code>, named Copy and its value. React names it from <code>value</code> or from children that are plain text; otherwise pass <code>aria-label</code>. In HTML, write the <code>aria-label</code>.',
    'Once it has copied, its polite live region says Copied, or the label you gave, then clears.',
    'The mark is hidden from assistive technology.',
  ],
  notes: [
    'It is exactly one line tall, so the text around it keeps its rhythm. A value too long for its line wraps inside its own box.',
    'Where a page may not use the clipboard, as on plain http, it copies through a hidden selection instead.',
  ],
};
