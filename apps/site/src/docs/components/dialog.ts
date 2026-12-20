import { jsx, svg } from '../icons.ts';
import type { ComponentDoc } from '../types.ts';

export const dialog: ComponentDoc = {
  slug: 'dialog',
  name: 'Dialog',
  group: 'Overlays',
  summary:
    'Asks for a decision. It grows out of the button that opened it over a dimming page, its content settles in, and it shrinks back into that button when it closes.',
  examples: [
    {
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="danger" commandfor="dialog-delete" command="show-modal">Delete project</button>
<dialog class="cz-dialog" id="dialog-delete" aria-labelledby="dialog-delete-title" aria-describedby="dialog-delete-text">
  <form method="dialog" class="cz-dialog-body">
    <h3 id="dialog-delete-title" data-stagger>Delete this project?</h3>
    <p id="dialog-delete-text" data-stagger>Its 24 files and all comments go too. You can't undo this.</p>
    <div class="cz-dialog-actions" data-stagger>
      <button type="submit" class="cz-button" data-variant="ghost" data-tone="neutral" value="cancel" formnovalidate>Cancel</button>
      <button type="submit" class="cz-button" data-variant="solid" data-tone="danger" value="delete">Delete project</button>
    </div>
  </form>
</dialog>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Dialog, DialogActions } from './crumza/components/dialog';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="danger" onClick={() => setOpen(true)}>
        Delete project
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Delete this project?"
        description="Its 24 files and all comments go too. You can't undo this."
      >
        <DialogActions>
          <Button type="submit" variant="ghost" tone="neutral" value="cancel" formNoValidate>
            Cancel
          </Button>
          <Button type="submit" tone="danger" value="delete">
            Delete project
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}`,
    },
    {
      title: 'With a form',
      description:
        'Fields go straight into the dialog, which is already a form. Send invite is the only submit button, so Enter in the field sends, once the required field is filled; Cancel closes with <code>command="close"</code>, or in React by setting the state, so it never waits on the field. Read the fields when it closes.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="dialog-invite" command="show-modal">Invite people</button>
<dialog class="cz-dialog" id="dialog-invite" aria-labelledby="dialog-invite-title" aria-describedby="dialog-invite-text">
  <form method="dialog" class="cz-dialog-body">
    <h3 id="dialog-invite-title" data-stagger>Invite to Harbor</h3>
    <p id="dialog-invite-text" data-stagger>They get an email with a link to join.</p>
    <div class="cz-field" data-stagger>
      <label class="cz-field-label" for="dialog-invite-email">Email</label>
      <input class="cz-input" id="dialog-invite-email" name="email" type="email" placeholder="mira@example.com" required>
    </div>
    <div class="cz-dialog-actions" data-stagger>
      <button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" commandfor="dialog-invite" command="close">Cancel</button>
      <button type="submit" class="cz-button" data-variant="solid" value="invite">Send invite</button>
    </div>
  </form>
</dialog>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Dialog, DialogActions } from './crumza/components/dialog';
import { Field } from './crumza/components/field';
import { Input } from './crumza/components/input';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="neutral" onClick={() => setOpen(true)}>
        Invite people
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Invite to Harbor"
        description="They get an email with a link to join."
        onClose={(event) => {
          const dialog = event.currentTarget;
          const form = dialog.querySelector('form');
          if (dialog.returnValue === 'invite' && form) console.log(new FormData(form).get('email'));
        }}
      >
        <Field label="Email" data-stagger="">
          <Input name="email" type="email" placeholder="mira@example.com" required />
        </Field>
        <DialogActions>
          <Button variant="ghost" tone="neutral" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" value="invite">
            Send invite
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}`,
    },
    {
      title: 'From any button',
      description:
        'Any number of buttons can open the same dialog. It grows out of whichever was pressed and shrinks back into it.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="dialog-publish" command="show-modal">Publish</button>
<button type="button" class="cz-button" data-variant="ghost" data-tone="neutral" data-icon aria-label="Publish" commandfor="dialog-publish" command="show-modal">${svg('share')}</button>
<dialog class="cz-dialog" id="dialog-publish" aria-labelledby="dialog-publish-title" aria-describedby="dialog-publish-text">
  <form method="dialog" class="cz-dialog-body">
    <h3 id="dialog-publish-title" data-stagger>Publish this board?</h3>
    <p id="dialog-publish-text" data-stagger>Anyone with the link can see it. You can stop sharing at any time.</p>
    <div class="cz-dialog-actions" data-stagger>
      <button type="submit" class="cz-button" data-variant="ghost" data-tone="neutral" value="cancel" formnovalidate>Cancel</button>
      <button type="submit" class="cz-button" data-variant="solid" value="publish">Publish</button>
    </div>
  </form>
</dialog>`,
      react: `
import { useState } from 'react';
import { Button } from './crumza/components/button';
import { Dialog, DialogActions } from './crumza/components/dialog';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="soft" tone="neutral" onClick={() => setOpen(true)}>
        Publish
      </Button>
      <Button variant="ghost" tone="neutral" icon aria-label="Publish" onClick={() => setOpen(true)}>
        ${jsx('share')}
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Publish this board?"
        description="Anyone with the link can see it. You can stop sharing at any time."
      >
        <DialogActions>
          <Button type="submit" variant="ghost" tone="neutral" value="cancel" formNoValidate>
            Cancel
          </Button>
          <Button type="submit" value="publish">
            Publish
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}`,
    },
  ],
  props: [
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
      name: 'title',
      html: 'aria-labelledby',
      values: 'Text',
      description: "The heading, read out as the dialog's name when it opens.",
    },
    {
      name: 'description',
      html: 'aria-describedby',
      values: 'Text',
      description: 'The line under the heading, read out after the name.',
    },
    {
      name: 'dismissable',
      html: 'data-no-dismiss',
      values: 'true, false',
      fallback: 'true',
      description:
        'Escape and a click outside close it. In plain HTML, <code>data-no-dismiss</code> on the dialog turns them off.',
    },
  ],
  html: [
    'Open it with <code>&lt;button type="button" commandfor="dialog-id" command="show-modal"&gt;</code>: it grows out of that button. Where a browser has no invoker commands yet, the behaviour handles the click itself. Keep <code>type="button"</code>: inside a form, a command button without it does nothing in some browsers and sends the form in others.',
    'It closes on Escape, a click on the backdrop, a button with <code>command="close"</code>, or a submit button in its <code>method="dialog"</code> form, and shrinks back into the button that opened it.',
    "The submit button's <code>value</code> becomes the dialog's <code>returnValue</code>; Escape and the backdrop leave <code>cancel</code>. Read it in a <code>close</code> listener.",
    "The dialog's body is already a <code>&lt;form method=\"dialog\"&gt;</code>: put fields straight in. To read them, listen for <code>close</code> on the dialog; when <code>returnValue</code> is your submit button's value, <code>new FormData(dialog.querySelector('form'))</code> holds what was typed.",
    'A submit button with <code>value="cancel"</code> closes the dialog without checking its fields, so an empty <code>required</code> field never traps it, and leaves <code>cancel</code> as the return value. The examples add <code>formnovalidate</code> as well, which does the same where the behaviour is not wired. A <code>type="button"</code> with <code>command="close"</code> closes without validating too.',
    'A dialog opened from inside another, nested in its element or not, closes on its own: a submit in the inner one leaves the outer one open. In React, render the second <code>Dialog</code> beside the first, not inside it: each renders its own form, and a form cannot hold another.',
    '<code>data-no-dismiss</code> on the dialog keeps it open on Escape, however often it is pressed, and on a click on the backdrop, for a question that needs an answer; give it a button that closes it.',
    'Children marked <code>data-stagger</code> settle in one after another as it opens.',
    '<code>dialog(root)</code> wires one dialog and returns a function that undoes it. <code>enhance()</code> calls it for every <code>dialog.cz-dialog</code>.',
  ],
  keyboard: [
    [
      'Escape',
      'Closes it, leaving <code>cancel</code> as its return value; only the dialog on top closes. Not while it is <code>dismissable={false}</code> (React) or has <code>data-no-dismiss</code> (plain HTML).',
    ],
    ['Tab or Shift+Tab', 'Moves between the controls inside; the page behind is inert while it is open.'],
    ['Enter or Space', 'Presses the focused button. A submit button closes the dialog with its value.'],
  ],
  accessibility: [
    'A native modal <code>&lt;dialog&gt;</code>, opened with <code>showModal()</code>: the page behind is inert, and focus moves to the first control inside, or to the one marked <code>autofocus</code>.',
    'It is named by its heading through <code>aria-labelledby</code> and described by its text through <code>aria-describedby</code>. In React, <code>title</code> and <code>description</code> wire both; in HTML, write them.',
    'With <code>dismissable={false}</code>, Escape and the backdrop do nothing, so give the dialog a button that closes it.',
  ],
  notes: [
    "In React, <code>DialogActions</code> is the row of buttons at the foot, and it settles in after the text. <code>Dialog</code> renders the form for you, so its children go straight inside it. Read the answer in <code>onClose</code> from <code>event.currentTarget.returnValue</code>: the value of the submit button that closed it, or <code>cancel</code> after Escape or a click outside. The fields are in <code>new FormData(event.currentTarget.querySelector('form'))</code>.",
    'With less motion, it opens and closes at once, without growing or shrinking. Opened again while it shrinks away, it grows back from where it got to instead of closing. A trigger that has gone from the page, such as a menu row whose menu closed, leaves it to grow from its own centre.',
  ],
  mistakes: [
    'A Cancel that is a submit button with any value but <code>cancel</code>, in a dialog with a <code>required</code> field, does nothing while the field is empty; give it <code>value="cancel"</code> (and <code>formnovalidate</code>, <code>formNoValidate</code> in React, for pages without the behaviour), or make it <code>type="button"</code> with <code>command="close"</code>.',
    'The dialog body is already a <code>&lt;form method="dialog"&gt;</code>, and React\'s <code>Dialog</code> renders it for you; a second form inside it is invalid, and its submit buttons no longer close the dialog. Put the fields straight in, and read them from the dialog\'s form on <code>close</code>.',
    'A <code>Dialog</code> with <code>open</code> and no <code>onOpenChange</code> that sets it cannot be closed by Escape, the backdrop or its buttons; pass <code>onOpenChange</code>, or use <code>defaultOpen</code>.',
    'In React, <code>Button</code> is <code>type="button"</code> unless told otherwise, so it does not close the dialog; give each button that answers <code>type="submit"</code> and a <code>value</code>, which becomes the <code>returnValue</code>.',
    "A trigger whose <code>command</code> is not exactly <code>show-modal</code>, or whose <code>commandfor</code> is not the dialog's <code>id</code>, opens nothing; copy both from the example.",
    'The <code>open</code> attribute and <code>show()</code> open the dialog without a backdrop and leave the page behind it live; open it with a <code>command="show-modal"</code> button, or <code>showModal()</code>.',
    'A dialog with neither a <code>title</code> (React) nor an <code>aria-labelledby</code> opens with no name; point it at the heading that says what it asks.',
  ],
};
