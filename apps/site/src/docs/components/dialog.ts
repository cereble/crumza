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
      <button type="submit" class="cz-button" data-variant="ghost" data-tone="neutral" value="cancel">Cancel</button>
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
          <Button type="submit" variant="ghost" tone="neutral" value="cancel">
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
        'Fields go in the same form. Send invite is the only submit button, so Enter in the field sends; Cancel closes with <code>command="close"</code>, or in React by setting the state.',
      html: `
<button type="button" class="cz-button" data-variant="soft" data-tone="neutral" commandfor="dialog-invite" command="show-modal">Invite people</button>
<dialog class="cz-dialog" id="dialog-invite" aria-labelledby="dialog-invite-title" aria-describedby="dialog-invite-text">
  <form method="dialog" class="cz-dialog-body">
    <h3 id="dialog-invite-title" data-stagger>Invite to Harbor</h3>
    <p id="dialog-invite-text" data-stagger>They get an email with a link to join.</p>
    <div class="cz-field" data-stagger>
      <label class="cz-field-label" for="dialog-invite-email">Email</label>
      <input class="cz-input" id="dialog-invite-email" name="email" type="email" placeholder="mira@example.com">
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
      >
        <Field label="Email" data-stagger="">
          <Input name="email" type="email" placeholder="mira@example.com" />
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
      <button type="submit" class="cz-button" data-variant="ghost" data-tone="neutral" value="cancel">Cancel</button>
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
          <Button type="submit" variant="ghost" tone="neutral" value="cancel">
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
      html: '',
      values: 'true, false',
      fallback: 'true',
      description: 'Escape and a click outside close it. In plain HTML they always do.',
    },
  ],
  html: [
    'Open it with <code>&lt;button commandfor="dialog-id" command="show-modal"&gt;</code>: it grows out of that button. Where a browser has no invoker commands yet, the behaviour handles the click itself.',
    'It closes on Escape, a click on the backdrop, a button with <code>command="close"</code>, or a submit button in its <code>method="dialog"</code> form, and shrinks back into the button that opened it.',
    "The submit button's <code>value</code> becomes the dialog's <code>returnValue</code>; Escape and the backdrop leave <code>cancel</code>. Read it in a <code>close</code> listener.",
    'Children marked <code>data-stagger</code> settle in one after another as it opens.',
    '<code>dialog(root)</code> wires one dialog and returns a function that undoes it. <code>enhance()</code> calls it for every <code>dialog.cz-dialog</code>.',
  ],
  keyboard: [
    ['Escape', 'Closes it, leaving <code>cancel</code> as its return value. In React, only while it is dismissable.'],
    ['Tab or Shift+Tab', 'Moves between the controls inside; the page behind is inert while it is open.'],
    ['Enter or Space', 'Presses the focused button. A submit button closes the dialog with its value.'],
  ],
  accessibility: [
    'A native modal <code>&lt;dialog&gt;</code>, opened with <code>showModal()</code>: the page behind is inert, and focus moves to the first control inside, or to the one marked <code>autofocus</code>.',
    'It is named by its heading through <code>aria-labelledby</code> and described by its text through <code>aria-describedby</code>. In React, <code>title</code> and <code>description</code> wire both; in HTML, write them.',
    'With <code>dismissable={false}</code>, Escape and the backdrop do nothing, so give the dialog a button that closes it.',
  ],
  notes: [
    'In React, <code>DialogActions</code> is the row of buttons at the foot, and it settles in after the text. Read the answer in <code>onClose</code> from <code>event.currentTarget.returnValue</code>: the value of the submit button that closed it, or <code>cancel</code> after Escape or a click outside.',
    'With less motion, it opens and closes at once, without growing or shrinking.',
  ],
};
