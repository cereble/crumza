import { svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const alert: ComponentDoc = {
  slug: 'alert',
  name: 'Alert',
  group: 'Feedback',
  summary:
    'A message about the page. Its icon pops when it arrives; dismiss it and it folds away while the rest move up.',
  examples: [
    {
      html: `
<div class="cz-alert" data-tone="info" role="status">
  ${svg('info')}
  <span class="cz-alert-title">New sign-in</span>
  <span class="cz-alert-text">You signed in to Harbor from a new browser in San Jose.</span>
</div>`,
      react: `
import { Alert } from './crumza/components/alert';

export function Example() {
  return <Alert title="New sign-in">You signed in to Harbor from a new browser in San Jose.</Alert>;
}`,
      layout: 'stack',
    },
    {
      title: 'Tones',
      description:
        'Info is the default. Success, warning and danger take their own colour and icon; danger is read out at once.',
      html: `
<div class="cz-alert" data-tone="success" role="status">
  ${svg('check-circle')}
  <span class="cz-alert-title">Payment received</span>
  <span class="cz-alert-text">Invoice 2041 is paid. A receipt is on its way.</span>
</div>
<div class="cz-alert" data-tone="warning" role="status">
  ${svg('alert')}
  <span class="cz-alert-title">Storage almost full</span>
  <span class="cz-alert-text">92% used. Uploads stop at 100%.</span>
</div>
<div class="cz-alert" data-tone="danger" role="alert">
  ${svg('x-circle')}
  <span class="cz-alert-title">Card declined</span>
  <span class="cz-alert-text">Your bank declined the charge. Try another card.</span>
</div>`,
      react: `
import { Alert } from './crumza/components/alert';

export function Example() {
  return (
    <>
      <Alert tone="success" title="Payment received">
        Invoice 2041 is paid. A receipt is on its way.
      </Alert>
      <Alert tone="warning" title="Storage almost full">
        92% used. Uploads stop at 100%.
      </Alert>
      <Alert tone="danger" title="Card declined">
        Your bank declined the charge. Try another card.
      </Alert>
    </>
  );
}`,
      layout: 'stack',
    },
    {
      title: 'Dismissible',
      description:
        "A close button folds the alert away while the ones below move up. In React, <code>onDismiss</code> adds the button and is called once the alert has folded away; <code>labels.dismiss</code> names it in the page's language.",
      html: `
<div class="cz-alert" data-tone="info" role="status">
  ${svg('info')}
  <span class="cz-alert-title">Harbor 2.4 is out</span>
  <button type="button" class="cz-alert-close" aria-label="Dismiss">${svg('close')}</button>
  <span class="cz-alert-text">Boards now work offline and sync when you are back.</span>
</div>
<div class="cz-alert" data-tone="warning" role="status">
  ${svg('alert')}
  <span class="cz-alert-title">Storage almost full</span>
  <button type="button" class="cz-alert-close" aria-label="Dismiss">${svg('close')}</button>
  <span class="cz-alert-text">92% used. Uploads stop at 100%.</span>
</div>`,
      react: `
import { useState } from 'react';
import { Alert } from './crumza/components/alert';

const labels = { dismiss: 'Dismiss' };

export function Example() {
  const [news, setNews] = useState(true);
  const [storage, setStorage] = useState(true);
  return (
    <>
      {news && (
        <Alert title="Harbor 2.4 is out" labels={labels} onDismiss={() => setNews(false)}>
          Boards now work offline and sync when you are back.
        </Alert>
      )}
      {storage && (
        <Alert tone="warning" title="Storage almost full" labels={labels} onDismiss={() => setStorage(false)}>
          92% used. Uploads stop at 100%.
        </Alert>
      )}
    </>
  );
}`,
      layout: 'stack',
    },
  ],
  props: [
    { name: 'tone', html: 'data-tone', values: 'info, success, warning, danger', fallback: 'info' },
    {
      name: 'title',
      html: '.cz-alert-title',
      values: 'Text',
      description: 'A few words that lead the message.',
    },
    { name: 'children', html: '.cz-alert-text', values: 'Text', description: 'The message under the title.' },
    {
      name: 'onDismiss',
      html: '.cz-alert-close',
      values: '() => void',
      description:
        'Shows a close button. Once pressed, the alert folds away while the rest move up, and then this is called.',
    },
    {
      name: 'labels',
      html: 'aria-label on .cz-alert-close',
      values: '{ dismiss }',
      description:
        "The words it reads out, in the page's language: <code>dismiss</code> names the close button, such as Dismiss. Needed with <code>onDismiss</code>, and TypeScript asks for it.",
    },
    {
      name: 'role',
      html: 'role',
      values: 'status, alert',
      fallback: 'status',
      description: 'Danger takes alert, read out at once.',
    },
  ],
  html: [
    'Write the icon for the tone first, then the title, the close button if there is one, and the text. React picks the icon from the tone.',
    'A <code>.cz-alert-close</code> button makes the alert dismissible. Pressed, it fires <code>cz:dismiss</code> on the alert, bubbling, which then folds away while the rest move up, and leaves the page. Disposed before the fold ends, the alert stays on the page as it was.',
    '<code>alert(root)</code> wires one alert and returns a function that undoes it. <code>enhance()</code> calls it for every <code>.cz-alert</code>.',
  ],
  keyboard: [
    [
      'Enter or Space',
      'On the close button, dismisses the alert. Focus moves on to the next control after it, or else the last one before it.',
    ],
  ],
  accessibility: [
    'Info, success and warning alerts have <code>role="status"</code> and are read out politely; danger has <code>role="alert"</code> and is read out at once. React sets the role from the tone unless you pass one; in HTML, write it.',
    'The icon is hidden from assistive technology, so the title and the text carry the message.',
    "The close button is named with <code>aria-label</code> in the page's language: React takes it from <code>labels.dismiss</code>; in HTML, write it.",
  ],
  notes: [
    'A dismissed alert folds away and the gap after it closes with the fold, so the alerts below move up in one motion.',
    'With less motion, the icon does not pop, and a dismissed alert leaves at once.',
  ],
  mistakes: [
    'A close button with no name is read as just "button"; write its <code>aria-label</code> in HTML, or pass <code>labels={{ dismiss }}</code> in React.',
    '<code>cz:dismiss</code> bubbles, so a listener on a container hears every alert inside it, and the parts nested in them; check <code>event.target</code> before acting.',
  ],
};
