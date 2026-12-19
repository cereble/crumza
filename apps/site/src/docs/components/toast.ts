import type { ComponentDoc } from '../types.ts';

export const toast: ComponentDoc = {
  slug: 'toast',
  name: 'Toast',
  group: 'Overlays',
  summary:
    'A short note after something happens. New ones rise from below and older ones tuck behind; hover the stack to fan it out, and swipe one toward the edge to throw it away.',
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-toast="Changes saved">Show a toast</button>`,
      code: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" id="save">Show a toast</button>
<ol class="cz-toaster"></ol>

<script type="module">
  import { toaster } from './crumza/components/toaster.js';

  // Make the stack once and keep it: add() is a method on what toaster() returns.
  const toasts = toaster(document.querySelector('.cz-toaster'));
  document.querySelector('#save').addEventListener('click', () => toasts.add('Changes saved'));
</script>`,
      react: `
import { Button } from './crumza/components/button';
import { ToastProvider, useToast } from './crumza/components/toast';

function SaveButton() {
  const toast = useToast();
  return (
    <Button variant="soft" tone="neutral" onClick={() => toast('Changes saved')}>
      Show a toast
    </Button>
  );
}

export function Example() {
  return (
    <ToastProvider>
      <SaveButton />
    </ToastProvider>
  );
}`,
    },
    {
      title: 'With an action',
      description:
        "One button on the toast, such as Undo. Pressing it runs <code>onAction</code>, and the toast leaves. Inside the app's <code>ToastProvider</code>, <code>useToast()</code> works from any component.",
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-toast="Message archived" data-toast-action="Undo">Archive</button>`,
      code: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" id="archive">Archive</button>
<ol class="cz-toaster"></ol>

<script type="module">
  import { toaster } from './crumza/components/toaster.js';

  const toasts = toaster(document.querySelector('.cz-toaster'));
  document.querySelector('#archive').addEventListener('click', () => {
    toasts.add('Message archived', { action: 'Undo', onAction: () => toasts.add('Restored') });
  });
</script>`,
      react: `
import { Button } from './crumza/components/button';
import { useToast } from './crumza/components/toast';

export function Example() {
  const toast = useToast();
  const archive = (): void => {
    toast('Message archived', { action: 'Undo', onAction: () => toast('Restored') });
  };
  return (
    <Button variant="soft" tone="neutral" onClick={archive}>
      Archive
    </Button>
  );
}`,
    },
  ],
  props: [
    {
      name: 'visible',
      html: 'toaster(list, { visible })',
      values: 'A number',
      fallback: '3',
      description: 'Toasts drawn in the tucked stack; older ones fade out behind.',
    },
    {
      name: 'duration',
      html: 'toaster(list, { duration })',
      values: 'Milliseconds',
      fallback: '4000',
      description: 'Time on screen. It waits while the stack is hovered or focused, and while the page is hidden.',
    },
    {
      name: 'gap',
      html: 'toaster(list, { gap })',
      values: 'Pixels',
      fallback: '8',
      description: 'Space between toasts when the stack fans out.',
    },
    {
      name: 'label',
      html: 'toaster(list, { label })',
      values: 'Text',
      fallback: 'Notifications',
      description: 'What screen readers call the list, unless it has its own <code>aria-label</code>.',
    },
    {
      name: 'action (toast)',
      html: 'add(message, { action })',
      values: 'Text',
      description: 'The label of a single action button.',
    },
    {
      name: 'onAction (toast)',
      html: 'add(message, { onAction })',
      values: '() => void',
      description: 'Runs when the action is pressed; then the toast leaves.',
    },
    {
      name: 'duration (toast)',
      html: 'add(message, { duration })',
      values: 'Milliseconds',
      description: "Overrides the stack's duration for this toast.",
    },
    {
      name: 'urgent (toast)',
      html: 'add(message, { urgent })',
      values: 'true, false',
      fallback: 'false',
      description: 'Read out at once, interrupting the screen reader, for errors that need attention.',
    },
  ],
  html: [
    'Put an empty <code>&lt;ol class="cz-toaster"&gt;&lt;/ol&gt;</code> at the end of the body and make its stack once with <code>toaster(list, options)</code>, imported from <code>./crumza/components/toaster.js</code>; it takes the options above. <code>enhance()</code> does not do this for you.',
    '<code>toaster()</code> returns the stack: <code>toasts.add(message, options)</code> raises a toast and returns it as <code>{ element, dismiss() }</code>, so it can be taken away early. <code>toasts.destroy()</code> takes every toast away and stops the stack.',
  ],
  keyboard: [
    ['Tab', "Reaches a toast's action. While focus is in the stack, it fans out and every toast waits."],
    [
      'Enter or Space',
      "Presses the focused action, and the toast leaves. Focus moves to another toast's action, or back where it came from.",
    ],
  ],
  accessibility: [
    'The list is a polite live region named by <code>label</code>, Notifications by default, so each new toast is read out after what the screen reader is saying. An urgent toast takes <code>role="alert"</code> and is read out at once.',
    'Toasts wait while the pointer or focus is in the stack, so there is time to read them and reach their action.',
    'A toast raised while a modal dialog is open joins a stack inside that dialog, so its action stays usable; the stack goes back when the dialog closes.',
  ],
  notes: [
    'In React, <code>ToastProvider</code> makes the list at the end of the page itself and runs the same toaster as plain pages. Put one around the app; <code>useToast()</code> throws outside it. The function it returns is <code>toast(message, options)</code>, which takes the same options as <code>add()</code>.',
    'Swipe a toast toward the inline end to throw it away: the right, or the left on a right-to-left page. The stack keeps at most two more toasts than it draws; older ones leave.',
  ],
  mistakes: [
    '<code>useToast()</code> throws outside a <code>ToastProvider</code>, and also in the component that renders the provider, since it reads the provider above it; call it in a child, as <code>SaveButton</code> does.',
    'In plain HTML, no toast shows until you make the stack with <code>toaster(list)</code>, from <code>./crumza/components/toaster.js</code>; <code>enhance()</code> does not make it, and no attribute on a button raises a toast: call <code>add()</code> on the stack from your own click handler.',
    'Calling <code>toaster()</code> on every click makes another stack on the same list; make it once and keep what it returns for <code>add()</code>.',
    'An <code>onAction</code> without an <code>action</code> draws no button, so it never runs; give the button its words in <code>action</code>.',
    "A toast's message is set as text, so HTML in it shows as written and React takes only a string; pass plain words.",
  ],
};
