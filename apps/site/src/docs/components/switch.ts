import type { ComponentDoc } from '../types.ts';

export const switchDoc: ComponentDoc = {
  slug: 'switch',
  name: 'Switch',
  group: 'Forms',
  summary:
    'Turns a setting on at once. The track changes colour as the thumb stretches under your finger and springs into place.',
  examples: [
    {
      html: `
<label class="cz-switch"><input type="checkbox" role="switch" checked>Email me when someone comments</label>`,
      react: `
import { Switch } from './crumza/components/switch';

export function Example() {
  return <Switch defaultChecked>Email me when someone comments</Switch>;
}`,
    },
    {
      title: 'Controlled',
      description:
        "<code>checked</code> and <code>onCheckedChange</code> keep the state in yours; here, turning notifications off disables the rest. In plain HTML, read the input's <code>checked</code> on <code>change</code>.",
      layout: 'stack',
      html: `
<label class="cz-switch"><input type="checkbox" role="switch" checked>Notifications</label>
<label class="cz-switch"><input type="checkbox" role="switch" checked>Sounds</label>
<label class="cz-switch"><input type="checkbox" role="switch">Message previews</label>`,
      react: `
import { useState } from 'react';
import { Switch } from './crumza/components/switch';

export function Example() {
  const [notifications, setNotifications] = useState(true);
  return (
    <>
      <Switch checked={notifications} onCheckedChange={setNotifications}>
        Notifications
      </Switch>
      <Switch defaultChecked disabled={!notifications}>
        Sounds
      </Switch>
      <Switch disabled={!notifications}>Message previews</Switch>
    </>
  );
}`,
    },
    {
      title: 'Disabled',
      description: '<code>disabled</code> fades the switch and its text, and it ignores presses.',
      layout: 'stack',
      html: `
<label class="cz-switch"><input type="checkbox" role="switch" disabled>Beta features</label>
<label class="cz-switch"><input type="checkbox" role="switch" checked disabled>Two-step sign-in</label>`,
      react: `
import { Switch } from './crumza/components/switch';

export function Example() {
  return (
    <>
      <Switch disabled>Beta features</Switch>
      <Switch defaultChecked disabled>
        Two-step sign-in
      </Switch>
    </>
  );
}`,
    },
  ],
  props: [
    {
      name: 'checked',
      html: 'checked',
      values: 'true, false',
      description: 'Whether it is on, when the parent keeps it.',
    },
    {
      name: 'defaultChecked',
      html: 'checked',
      values: 'true, false',
      fallback: 'false',
      description: 'Whether it starts on, when the switch keeps its own state, and after a form reset.',
    },
    {
      name: 'onCheckedChange',
      html: '',
      values: '(checked: boolean) => void',
      description: 'Called with the new state. In plain HTML, follow <code>change</code>.',
    },
    {
      name: 'disabled',
      html: 'disabled',
      values: 'true, false',
      fallback: 'false',
      description: 'Greys it out and ignores presses.',
    },
  ],
  html: [
    'A native checkbox with <code>role="switch"</code> inside a <code>&lt;label class="cz-switch"&gt;</code>; the stylesheet draws the track and the thumb. It needs no script.',
  ],
  keyboard: [
    ['Space', 'Turns it on or off.'],
    ['Tab', 'Moves focus to the next control; the focused switch grows a little.'],
  ],
  accessibility: [
    'A native checkbox with <code>role="switch"</code>, so it is announced as a switch, on or off.',
    'Its label wraps it, so the text names it and a click on the text flips it.',
  ],
  notes: [
    'Native props go to the input; <code>className</code> and <code>style</code> go to the label around it.',
    'The track colour follows <code>data-tone</code>, on the switch or on any element around it.',
  ],
  mistakes: [
    'A <code>Switch</code> with <code>checked</code> flips only when you change it; pass <code>onCheckedChange</code>, which gets the new state as a boolean, or use <code>defaultChecked</code>.',
    'An input without <code>role="switch"</code> looks the same but is read out as a checkbox; keep the role on every switch.',
    "The stylesheet draws the track only on an input that is the label's direct child (<code>.cz-switch &gt; input</code>); do not wrap the input in another element.",
    'A switch with no text has no name; give it an <code>aria-label</code>, which in React goes to the input like every native prop.',
  ],
};
