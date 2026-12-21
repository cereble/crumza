import type { ComponentDoc } from '../types.ts';

/** The copy mark: two sheets that turn into a tick once the value is on the clipboard. */
const MARK =
  '<svg class="cz-copy-icon" viewBox="0 0 24 24" aria-hidden="true"><g class="cz-copy-idle"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></g><path class="cz-copy-done" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** Where screen readers hear that it copied, or that it could not. */
const LIVE = '<span class="cz-sr" aria-live="polite"></span>';

/** The words it says, in the page's language. */
const WORDS = 'data-label-copied="Copied" data-label-failed="Could not copy. The text is selected."';

export const copy: ComponentDoc = {
  slug: 'copy',
  name: 'Copy',
  group: 'Actions',
  summary:
    'A value someone pastes somewhere else, inside the sentence that asks for it. It reads as code, copies on a click or Enter, and its mark turns into a tick for a moment.',
  examples: [
    {
      html: `
<p>Name the project <button type="button" class="cz-copy" aria-label="Copy harbor-web" ${WORDS}><code>harbor-web</code>${MARK}${LIVE}</button>, then paste <button type="button" class="cz-copy" aria-label="Copy https://example.com/harbor/hooks" ${WORDS}><code>https://example.com/harbor/hooks</code>${MARK}${LIVE}</button> as its webhook address.</p>`,
      react: `
import { CopyButton } from './crumza/components/copy';

const labels = { copy: 'Copy {value}', copied: 'Copied', failed: 'Could not copy. The text is selected.' };

export function Example() {
  return (
    <p>
      Name the project <CopyButton labels={labels}>harbor-web</CopyButton>, then paste{' '}
      <CopyButton labels={labels}>https://example.com/harbor/hooks</CopyButton> as its webhook address.
    </p>
  );
}`,
    },
    {
      title: 'What it copies and says',
      description:
        '<code>value</code> puts something other than the text shown on the clipboard, and <code>labels.copied</code> is what screen readers hear once it has copied. In plain HTML they are <code>data-copy</code> and <code>data-label-copied</code>.',
      html: `
<p>Add it to a project with <button type="button" class="cz-copy" data-copy="npx crumza add copy" data-label-copied="Command copied" data-label-failed="Could not copy. The text is selected." aria-label="Copy npx crumza add copy"><code>crumza add copy</code>${MARK}${LIVE}</button>.</p>`,
      react: `
import { CopyButton } from './crumza/components/copy';

export function Example() {
  return (
    <p>
      Add it to a project with{' '}
      <CopyButton
        value="npx crumza add copy"
        labels={{
          copy: 'Copy npx crumza add copy',
          copied: 'Command copied',
          failed: 'Could not copy. The text is selected.',
        }}
      >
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
      name: 'labels',
      html: 'data-label-copied, data-label-failed',
      values: '{ copy, copied, failed }',
      description:
        "The words it reads out, in the page's language. <code>copy</code> is its name, with <code>{value}</code> where the value goes, such as Copy {value}; left out, the text it shows names it. <code>copied</code> is said once the value is on the clipboard, such as Copied, and <code>failed</code> when the browser refuses the clipboard. In plain HTML, write the name as <code>aria-label</code> and the other two on the button.",
    },
    {
      name: 'onCopy',
      html: '',
      values: '<code>(value: string) =&gt; void</code>',
      description: 'Called with the value once it is on the clipboard. In plain HTML, follow <code>cz:copy</code>.',
    },
    {
      name: 'onCopyFailed',
      html: '',
      values: '<code>(value: string) =&gt; void</code>',
      description:
        'Called with the value when the browser refuses the clipboard; the text it shows is selected instead. In plain HTML, follow <code>cz:copy-failed</code>.',
    },
  ],
  html: [
    'A press copies <code>data-copy</code>, or else the text of its <code>&lt;code&gt;</code>. Then it sets <code>data-copied</code> for 1.6 seconds, says its <code>data-label-copied</code> in its live region, and fires <code>cz:copy</code> on the button, bubbling, with <code>{ value }</code> in its detail.',
    'Where the browser refuses the clipboard, it selects the text in its <code>&lt;code&gt;</code>, so the person can copy it with their own keys, sets <code>data-failed</code> for 1.6 seconds, which turns the mark to the danger tone, says its <code>data-label-failed</code>, and fires <code>cz:copy-failed</code>, bubbling, with <code>{ value }</code>.',
    'The markup needs the <code>&lt;code&gt;</code>, the mark, <code>&lt;svg class="cz-copy-icon"&gt;</code>, and an empty live region, <code>&lt;span class="cz-sr" aria-live="polite"&gt;</code>.',
    "<code>copy(button)</code> wires one copy button and returns a function that undoes it. The words are the page's own: a button without <code>data-label-copied</code> warns once on the console and says nothing.",
  ],
  keyboard: [
    ['Enter or Space', 'Copies the value.'],
    ['Tab', 'Moves focus to the next control; focus shows the way hover does.'],
  ],
  accessibility: [
    'A native <code>&lt;button&gt;</code>, named for what it copies, such as Copy harbor-web. React names it from <code>labels.copy</code> with the value, or the children when they are plain text; otherwise pass <code>aria-label</code>. In HTML, write the <code>aria-label</code>.',
    'Once it has copied, its polite live region says the copied words, then clears. When the copy fails, it says the failed words instead, and the text is left selected.',
    'The mark is hidden from assistive technology.',
  ],
  notes: [
    'It is exactly one line tall, so the text around it keeps its rhythm. A value too long for its line wraps inside its own box.',
    'A failed copy keeps its failure in sight under keyboard focus: the focus plate takes the danger tone.',
    'Where a page may not use the clipboard, as on plain http, it copies through a hidden selection instead. Only when that fails too does it report a failure.',
  ],
  mistakes: [
    "A copy button without its words says nothing once it has copied; write <code>data-label-copied</code> and <code>data-label-failed</code> in HTML, or pass <code>labels</code> in React, in the page's language.",
    '<code>cz:copy</code> and <code>cz:copy-failed</code> bubble, so a listener on a paragraph or a page hears every copy button inside it; check <code>event.target</code> when parts are nested.',
  ],
};
