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
      description: 'Small is 28 px tall, medium 32 px and large 40 px.',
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
        'While busy the label gives way to a spinner and presses are ignored, from the keyboard too; done draws a check. In React the width springs between the labels; in plain HTML, <code>setButtonState(button, state)</code> sets the state.',
      html: `
<button type="button" class="cz-button" data-variant="solid" data-state="busy" aria-busy="true" aria-disabled="true"><span class="cz-button-label">Saving</span></button>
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
    { name: 'size', html: 'data-size', values: 'sm (28 px), md (32 px), lg (40 px)', fallback: 'md' },
    {
      name: 'state',
      html: 'data-state',
      values: 'idle, busy, done',
      fallback: 'idle',
      description: 'Busy shows a spinner and ignores presses; done draws a check.',
    },
    {
      name: 'motion',
      html: 'data-icon-motion',
      values: 'nudge, turn, tilt',
      description: 'How the icon moves on hover.',
    },
    {
      name: 'icon',
      html: 'data-icon',
      values: 'true, false',
      fallback: 'false',
      description: 'A square button that holds only an icon; name it with aria-label.',
    },
  ],
  html: [
    "<code>setButtonState(button, 'busy')</code> shows the spinner, <code>'done'</code> the check, and <code>null</code> the label again. It sets <code>aria-busy</code> and <code>aria-disabled</code> to match.",
    'A press on a busy button is cancelled for the whole page, so a double press never sends twice.',
  ],
  keyboard: [
    ['Enter or Space', 'Presses the button, unless it is busy.'],
    ['Tab', 'Moves focus to the next control; focus shows the way hover does.'],
  ],
  accessibility: [
    'A native <code>&lt;button&gt;</code>, so it is focusable and announced as a button with no extra ARIA.',
    'Busy sets <code>aria-busy</code> and <code>aria-disabled</code> instead of <code>disabled</code>, so focus stays on the button while it works.',
    'An icon-only button takes its name from <code>aria-label</code>; its icon is hidden from assistive technology.',
  ],
};
