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
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-toast="Changes saved">Show a toast</button>
<ol class="cz-toaster" aria-label="Notifications"></ol>`,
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
    <ToastProvider label="Notifications">
      <SaveButton />
    </ToastProvider>
  );
}`,
    },
    {
      title: 'With an action',
      description:
        "One button on the toast, such as Undo. Pressing it runs <code>onAction</code> (in HTML, fires <code>cz:toast-action</code> on the button that raised it), and the toast leaves. A toast with an action stays until it is used, swiped or dismissed, so a keyboard or screen reader user always has time to reach it. Inside the app's <code>ToastProvider</code>, <code>useToast()</code> works from any component.",
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-toast="Message archived" data-toast-action="Undo">Archive</button>`,
      code: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-toast="Message archived" data-toast-action="Undo" id="archive">Archive</button>
<ol class="cz-toaster" aria-label="Notifications"></ol>

<script type="module">
  import { toaster } from './crumza/components/toaster.js';

  // The action's press comes back to its button as cz:toast-action; toaster() hands back the stack enhance() made.
  document.querySelector('#archive').addEventListener('cz:toast-action', () => {
    toaster(document.querySelector('.cz-toaster')).add('Restored');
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
      html: 'aria-label',
      values: 'Text',
      description:
        'What screen readers call the list, in your language, such as Notifications; in HTML, write <code>aria-label</code> on the list. With neither, the list has no name.',
    },
    {
      name: 'data-toast',
      html: 'data-toast',
      values: 'Text',
      description:
        'On a button: the words of the toast it raises when pressed, through <code>enhance()</code>. <code>data-toast-action</code> gives the toast an action button with those words, and <code>data-toaster</code> names the id of the <code>.cz-toaster</code> to raise it in.',
    },
    {
      name: 'action (toast)',
      html: 'add(message, { action })',
      values: 'Text',
      description:
        'The label of a single action button. A toast with an action never leaves on its own: only when it is used, swiped or dismissed.',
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
      description: "Overrides the stack's duration for this toast. A toast with an action has none.",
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
    'Put an empty <code>&lt;ol class="cz-toaster" aria-label="Notifications"&gt;&lt;/ol&gt;</code> at the end of the body. <code>enhance()</code> makes its stack, with the default options.',
    'The stack makes the list a manual popover (<code>popover="manual"</code>) and shows it in the top layer while it holds a toast, so it sits at the corner of the window above anything open, a dialog, sheet or palette too. Empty, it leaves the top layer and stays on the page as the live region.',
    'A button with <code>data-toast="Changes saved"</code> raises that toast when pressed, in the toaster named by its <code>data-toaster</code> (an id), else the nearest <code>.cz-toaster</code> around it. <code>data-toast-action="Undo"</code> adds an action button; pressing it fires <code>cz:toast-action</code> on the button that raised the toast, bubbling, with <code>{ action, message }</code> (the type <code>ToastActionDetail</code>).',
    'From a script, <code>toaster(list, options)</code>, imported from <code>./crumza/components/toaster.js</code>, returns the stack for a list: the one <code>enhance()</code> made, or a new one with the options above when it runs first. Calling it again on the same list returns the same stack. <code>toasts.add(message, options)</code> raises a toast and returns it as <code>{ element, dismiss() }</code>, so it can be taken away early. <code>toasts.destroy()</code> takes every toast away and stops the stack.',
  ],
  keyboard: [
    ['Tab', "Reaches a toast's action. While focus is in the stack, it fans out and every toast waits."],
    [
      'Enter or Space',
      "Presses the focused action, and the toast leaves. Focus moves to another toast's action, or back where it came from.",
    ],
  ],
  accessibility: [
    'The list is a polite live region, named by its <code>aria-label</code> or <code>label</code>, so each new toast is read out after what the screen reader is saying. An urgent toast\'s words take <code>role="alert"</code>, inside its list item, and are read out at once.',
    'Toasts wait while the pointer or focus is in the stack, so there is time to read them and reach their action. A toast with an action never times out.',
    "While modal dialogs are open, the stack lives inside the one on top, so it is heard and its actions stay usable, and it is drawn at the window's corner, clear of the dialog's own buttons; it follows them as they open and close, and goes back when the last one closes.",
  ],
  notes: [
    'In React, <code>ToastProvider</code> makes the list at the end of the page itself and runs the same toaster as plain pages. Put one around the app; <code>useToast()</code> throws outside it. The function it returns is <code>toast(message, options)</code>, which takes the same options as <code>add()</code>.',
    'Swipe a toast toward the inline end to throw it away: the right, or the left on a right-to-left page. The stack keeps at most two more toasts than it draws; older ones leave.',
  ],
  mistakes: [
    '<code>useToast()</code> throws outside a <code>ToastProvider</code>, and also in the component that renders the provider, since it reads the provider above it; call it in a child, as <code>SaveButton</code> does.',
    'A <code>data-toast</code> button with no <code>.cz-toaster</code> around it, nor one named by <code>data-toaster</code>, raises nothing; put the list at the end of the body.',
    'Wiring a <code>data-toast</code> button by hand as well as through <code>enhance()</code> raises every toast twice; leave the button to <code>enhance()</code>, and listen for <code>cz:toast-action</code> when you need the action.',
    'An <code>onAction</code> without an <code>action</code> draws no button, so it never runs; give the button its words in <code>action</code>.',
    "A toast's message is set as text, so HTML in it shows as written and React takes only a string; pass plain words.",
  ],
};
