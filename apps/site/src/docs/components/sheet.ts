import type { ComponentDoc } from '../types.ts';

export const sheet: ComponentDoc = {
  slug: 'sheet',
  name: 'Sheet',
  group: 'Overlays',
  summary:
    'A panel from the bottom or the side of the screen. It slides in on a spring; drag it back to dismiss: it follows your finger, resists past its resting place, the page brightens as it goes, and a quick flick is enough.',
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="sheet-share" command="show-modal">Share invoice</button>
<dialog class="cz-sheet" id="sheet-share" aria-labelledby="sheet-share-title">
  <span class="cz-sheet-grabber" aria-hidden="true"></span>
  <div class="cz-sheet-body">
    <h3 id="sheet-share-title">Share invoice 2041</h3>
    <p>Send a link that opens the invoice, ready to pay.</p>
    <div class="cz-field">
      <label class="cz-field-label" for="sheet-share-email">Email</label>
      <input class="cz-input" id="sheet-share-email" type="email" placeholder="jon@example.com">
    </div>
    <div class="cz-dialog-actions">
      <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" commandfor="sheet-share" command="close">Cancel</button>
      <button type="button" class="cz-button" data-variant="solid" commandfor="sheet-share" command="close">Send link</button>
    </div>
  </div>
</dialog>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Field } from './crumza/components/field';
import { Input } from './crumza/components/input';
import { Sheet } from './crumza/components/sheet';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="neutral" onClick={() => setOpen(true)}>
        Share invoice
      </Button>
      <Sheet open={open} onOpenChange={setOpen} aria-labelledby="sheet-share-title">
        <h3 id="sheet-share-title">Share invoice 2041</h3>
        <p>Send a link that opens the invoice, ready to pay.</p>
        <Field label="Email">
          <Input type="email" placeholder="jon@example.com" />
        </Field>
        <div className="cz-dialog-actions">
          <Button variant="ghost" tone="neutral" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>Send link</Button>
        </div>
      </Sheet>
    </>
  );
}`,
    },
    {
      title: 'From the side',
      description:
        'With <code>data-side="end"</code>, or <code>side="end"</code> in React, it comes in from the inline end: the right, or the left on a right-to-left page. Drag it back sideways to dismiss it.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="sheet-filters" command="show-modal">Filters</button>
<dialog class="cz-sheet" data-side="end" id="sheet-filters" aria-labelledby="sheet-filters-title">
  <div class="cz-sheet-body">
    <h3 id="sheet-filters-title">Filters</h3>
    <p>Narrow the invoices down.</p>
    <label class="cz-switch"><input type="checkbox" role="switch" checked>Only unpaid</label>
    <label class="cz-switch"><input type="checkbox" role="switch">Sent this month</label>
    <div class="cz-dialog-actions">
      <button type="button" class="cz-button" data-variant="solid" commandfor="sheet-filters" command="close">Show 12 invoices</button>
    </div>
  </div>
</dialog>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Sheet } from './crumza/components/sheet';
import { Switch } from './crumza/components/switch';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="neutral" onClick={() => setOpen(true)}>
        Filters
      </Button>
      <Sheet side="end" open={open} onOpenChange={setOpen} aria-labelledby="sheet-filters-title">
        <h3 id="sheet-filters-title">Filters</h3>
        <p>Narrow the invoices down.</p>
        <Switch defaultChecked>Only unpaid</Switch>
        <Switch>Sent this month</Switch>
        <div className="cz-dialog-actions">
          <Button onClick={() => setOpen(false)}>Show 12 invoices</Button>
        </div>
      </Sheet>
    </>
  );
}`,
    },
  ],
  props: [
    {
      name: 'side',
      html: 'data-side',
      values: 'bottom, end',
      fallback: 'bottom',
      description: 'The edge it slides in from. End is the right, or the left on a right-to-left page.',
    },
    {
      name: 'open',
      html: 'command="show-modal"',
      values: 'true, false',
      description:
        'Whether it is open, when the parent keeps the state. In plain HTML, a button with <code>commandfor</code> and <code>command="show-modal"</code> opens it.',
    },
    {
      name: 'defaultOpen',
      html: '',
      values: 'true, false',
      fallback: 'false',
      description: 'Whether it starts open, when it keeps its own state.',
    },
    {
      name: 'onOpenChange',
      html: '',
      values: '(open: boolean) => void',
      description: 'Called when it opens or closes.',
    },
    {
      name: 'dismissable',
      html: 'data-no-dismiss',
      values: 'true, false',
      fallback: 'true',
      description:
        'A drag, Escape and a click outside close it, and a bottom sheet shows its grabber. In plain HTML, <code>data-no-dismiss</code> on the sheet turns them off; leave out its grabber then.',
    },
  ],
  html: [
    'Open it with <code>&lt;button commandfor="sheet-id" command="show-modal"&gt;</code>. It closes on Escape, a click on the backdrop, a drag, or a button with <code>command="close"</code>, and slides back out past its edge.',
    'Start a bottom sheet with an empty <code>span.cz-sheet-grabber</code> marked <code>aria-hidden="true"</code>: the handle that drags it. React draws it for you.',
    "Escape and the backdrop leave <code>cancel</code> as the dialog's <code>returnValue</code>, and a drag leaves <code>drag</code>.",
    '<code>data-no-dismiss</code> on the sheet keeps it open on a drag, on Escape however often it is pressed, and on a click outside, for a sheet that needs an answer; give it a button with <code>command="close"</code>.',
    '<code>sheet(root)</code> wires one sheet and returns a function that undoes it. <code>enhance()</code> calls it for every <code>dialog.cz-sheet</code>.',
    'A press that starts in an element with <code>data-cz-slide</code>, which takes no value, is left to that element and never drags the sheet, as in a link, a button, a field, a label, editable text or anything with a <code>tabindex</code> other than -1. A <a href="/docs/components/slider/">slider</a> puts it on its <code>.cz-slider-wrap</code> while it is wired; put it on a part of your own that takes drags. The React sheet reads it the same way.',
  ],
  keyboard: [
    [
      'Escape',
      'Slides it out and closes it. Not while it is <code>dismissable={false}</code> (React) or has <code>data-no-dismiss</code> (plain HTML).',
    ],
    ['Tab or Shift+Tab', 'Moves between the controls inside; the page behind is inert while it is open.'],
  ],
  accessibility: [
    'A native modal <code>&lt;dialog&gt;</code>: while it is open the page behind is inert and focus moves inside.',
    'Name it with <code>aria-labelledby</code> pointing at its heading, in React as in HTML.',
    'The grabber is hidden from assistive technology. Dragging is for pointers; from the keyboard, Escape or a button closes it.',
  ],
  notes: [
    'Let go past about a third of the way, or flick it, and it closes; short of that it springs back. A drag that starts on a control, such as a button, a field or a link, is left to the control.',
    'Once a bottom sheet has scrolled, it drags only from its grabber. On a touch screen, a finger that first moves up a sheet whose content can scroll scrolls it instead of dragging.',
    'The actions row is <code>.cz-dialog-actions</code> from Dialog, which comes along with the sheet. With less motion, it opens and closes at once. Opened again while it slides out, it comes back from where it got to.',
  ],
};
