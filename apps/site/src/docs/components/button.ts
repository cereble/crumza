import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const button: ComponentDoc = {
  slug: 'button',
  name: 'Button',
  group: 'Actions',
  summary:
    'Starts an action. It sinks fast when pressed and springs back with a touch of overshoot; its icon can nudge, turn or tilt on hover.',
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="solid">Save changes</button>
<button type="button" class="cz-button" data-variant="soft">Preview</button>
<button type="button" class="cz-button" data-variant="ghost">Cancel</button>`,
      react: `
import { Button } from './crumza/components/button';

export function Example() {
  return (
    <>
      <Button variant="solid">Save changes</Button>
      <Button variant="soft">Preview</Button>
      <Button variant="ghost">Cancel</Button>
    </>
  );
}`,
    },
    {
      title: 'Tones',
      description:
        'Primary is the brand. Neutral suits secondary actions on a branded page; danger is for what cannot be undone.',
      html: `
<button type="button" class="cz-button" data-variant="solid" data-tone="neutral">Publish</button>
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral">Duplicate</button>
<button type="button" class="cz-button" data-variant="solid" data-tone="danger">Delete</button>
<button type="button" class="cz-button" data-variant="soft" data-tone="danger">Remove</button>`,
      react: `
import { Button } from './crumza/components/button';

export function Example() {
  return (
    <>
      <Button tone="neutral">Publish</Button>
      <Button variant="soft" tone="neutral">Duplicate</Button>
      <Button tone="danger">Delete</Button>
      <Button variant="soft" tone="danger">Remove</Button>
    </>
  );
}`,
    },
    {
      title: 'Sizes',
      description:
        'Small, medium and large are 24, 28 and 32 px tall at the default desktop density, and 28, 32 and 40 px, with 14 px type (12 px on small), under <code>data-cz-density="comfortable"</code> on any element and on touch screens. See <a href="/docs/theming/#density">density</a>. The preview starts at comfortable.',
      html: `
<button type="button" class="cz-button" data-variant="solid" data-size="sm">Small</button>
<button type="button" class="cz-button" data-variant="solid">Medium</button>
<button type="button" class="cz-button" data-variant="solid" data-size="lg">Large</button>`,
      react: `
import { Button } from './crumza/components/button';

export function Example() {
  return (
    <>
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
    </>
  );
}`,
    },
    {
      title: 'Icons that move',
      description:
        'An icon nudges toward where the button goes, turns, or tilts when the pointer arrives. An icon-only button needs a name in <code>aria-label</code>.',
      html: `
<button type="button" class="cz-button" data-variant="solid" data-icon-motion="turn">${svg('plus')}New project</button>
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" data-icon-motion="nudge">Continue${svg('arrow')}</button>
<button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon data-icon-motion="tilt" aria-label="Notifications">${svg('bell')}</button>`,
      react: `
import { Button } from './crumza/components/button';

export function Example() {
  return (
    <>
      <Button motion="turn">
        ${jsx('plus')}
        New project
      </Button>
      <Button variant="soft" tone="neutral" motion="nudge">
        Continue
        ${jsx('arrow')}
      </Button>
      <Button variant="ghost" tone="neutral" icon motion="tilt" aria-label="Notifications">
        ${jsx('bell')}
      </Button>
    </>
  );
}`,
    },
    {
      title: 'Busy and done',
      description:
        'While busy the label gives way to a spinner and presses are ignored, from the keyboard too; done draws a check. In plain HTML, write the label in a <code>.cz-button-label</code> with the <code>.cz-button-done</code> check inside, as here, and set the state with <code>setButtonState(button, state)</code>. In React, <code>state</code> writes both, and the width springs between the labels.',
      html: `
<button type="button" class="cz-button" data-variant="solid" data-state="busy" aria-busy="true" aria-disabled="true"><span class="cz-button-label"><svg class="cz-button-done" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Saving</span></button>
<button type="button" class="cz-button" data-variant="solid" disabled>Disabled</button>`,
      react: `
import { useState } from 'react';
import { Button, type ButtonState } from './crumza/components/button';

export function Example() {
  const [state, setState] = useState<ButtonState>('idle');
  const save = async (): Promise<void> => {
    setState('busy');
    await fetch('/api/save', { method: 'POST' });
    setState('done');
  };
  return (
    <Button state={state} onClick={save}>
      {state === 'done' ? 'Saved' : 'Save changes'}
    </Button>
  );
}`,
    },
  ],
  props: [
    { name: 'variant', html: 'data-variant', values: 'solid, soft, ghost', fallback: 'solid' },
    {
      name: 'tone',
      html: 'data-tone',
      values: 'primary, neutral, danger, success, warning, info',
      fallback: 'primary',
    },
    {
      name: 'size',
      html: 'data-size',
      values: 'sm, md, lg',
      fallback: 'md',
      description:
        '24, 28 and 32 px tall at desktop density, the default; 28, 32 and 40 px at comfortable density and on touch screens.',
    },
    {
      name: 'state',
      html: 'data-state',
      values: 'idle, busy, done',
      fallback: 'idle',
      description:
        'Busy shows a spinner, ignores presses and sets <code>aria-busy</code> and <code>aria-disabled</code>; done draws a check. In plain HTML, idle is no <code>data-state</code>.',
    },
    {
      name: 'motion',
      html: 'data-icon-motion',
      values: 'nudge, turn, tilt',
      description:
        'How the icon moves on hover. Nudge moves the last icon toward where the button goes, mirrored on a right-to-left page; turn gives the icon a quarter turn; tilt tips it and grows it a little.',
    },
    {
      name: 'icon',
      html: 'data-icon',
      values: 'true, false',
      fallback: 'false',
      description: 'A square button that holds only an icon; name it with <code>aria-label</code>.',
    },
    {
      name: 'type',
      html: 'type',
      values: 'button, submit, reset',
      fallback: 'button',
      description:
        'React\'s <code>Button</code> defaults to <code>button</code>, so it submits a form only with <code>type="submit"</code>. A plain <code>&lt;button&gt;</code> defaults to submit; write <code>type="button"</code>.',
    },
  ],
  html: [
    "<code>setButtonState(button, 'busy')</code> shows the spinner, <code>'done'</code> the check, and <code>null</code> the label again. It sets <code>aria-busy</code> and <code>aria-disabled</code> to match, and leaving busy puts back an <code>aria-disabled</code> the button had before.",
    '<code>busyGuard(root = document)</code> cancels every click on a busy <code>.cz-button</code> inside <code>root</code> before it reaches the button, so a double press never sends twice. It returns a function that undoes it. <code>enhance()</code> calls it once for the whole page; call it yourself only without <code>enhance()</code>.',
  ],
  keyboard: [
    ['Enter or Space', 'Presses the button, unless it is busy.'],
    ['Tab', 'Moves focus to the next control; focus shows the way hover does.'],
  ],
  accessibility: [
    'A native <code>&lt;button&gt;</code>, so it is focusable and announced as a button with no extra ARIA.',
    'Busy sets <code>aria-busy</code> and <code>aria-disabled</code> instead of <code>disabled</code>, so focus stays on the button while it works.',
    'An icon-only button takes its name from <code>aria-label</code>. Write <code>aria-hidden="true"</code> on the icon so it is not read.',
  ],
  notes: [
    'A button that opens a popover or menu carries <code>data-open</code> while it is open, set by the popover, and an icon with the class <code>cz-chevron</code> inside it turns over.',
  ],
  mistakes: [
    'An icon-only button with no <code>aria-label</code> is read as just "button"; give it one, and <code>aria-hidden="true"</code> on the icon.',
    'A plain <code>&lt;button&gt;</code> without <code>type</code> inside a form submits it; write <code>type="button"</code>. React\'s <code>Button</code> is the other way round: it defaults to <code>type="button"</code>, so the one that submits needs <code>type="submit"</code>.',
    'A <code>div</code> or <code>span</code> with the class and a click handler looks like a button, but Tab skips it, Enter and Space do nothing and it has no role; use a <code>&lt;button&gt;</code>.',
    'Setting <code>disabled</code> while a save runs throws keyboard focus off the button; use busy (<code>state="busy"</code>, or <code>setButtonState(button, \'busy\')</code>), which keeps focus and ignores presses. <code>aria-disabled="true"</code> on its own only dims a button: its clicks still fire.',
    'In plain HTML, a busy or done button without its label in a <code>.cz-button-label</code> shows the spinner over the label, and without the <code>.cz-button-done</code> check inside it, done shows no check; write both, as in the busy example. React writes them when <code>state</code> is set.',
  ],
};
