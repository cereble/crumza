import { onModalRequest } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { closeTo, openFrom } from '../lib/motion/dialog.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { opened } from '../lib/overlays.ts';

/**
 * The submit button a click lands on that cancels `dialog`: `value="cancel"` in one of its own `method="dialog"`
 * forms. Cancelling closes the dialog without checking the fields, so an empty required field never traps it.
 */
function cancelButton(dialog: HTMLDialogElement, target: EventTarget | null): HTMLButtonElement | null {
  const button = target instanceof Element ? target.closest('button') : null;
  if (button?.type !== 'submit' || button.value !== 'cancel') return null;
  const form = button.form;
  if (form?.method !== 'dialog' || form.closest('dialog') !== dialog) return null;
  return button;
}

/**
 * A modal dialog opened by `<button type="button" commandfor="id" command="show-modal">` grows out of that button and
 * shrinks back into it on Escape, a backdrop click, a `command="close"` button or a `method=dialog` form. A dialog
 * opened inside it closes on its own: a submit in the inner one never closes this one. A submit button with
 * `value="cancel"` closes it without checking the fields. `data-no-dismiss` keeps it open on Escape, however often it
 * is pressed, and a backdrop click.
 */
export function dialog(root: HTMLDialogElement): Disposer {
  let from: Element | null = null;
  const close = (value?: string): void => void closeTo(root, from, value);
  const controller = new AbortController();
  const { signal } = controller;
  onModalRequest(
    root,
    {
      open: (source) => {
        from = source;
        void openFrom(root, source).catch(() => {});
        opened(root);
      },
      close,
      dismissable: () => !root.hasAttribute('data-no-dismiss'),
    },
    signal,
  );
  // Cancel is taken at the click, before the browser checks the fields and refuses to submit.
  root.addEventListener(
    'click',
    (event) => {
      if (!cancelButton(root, event.target)) return;
      event.preventDefault();
      close('cancel');
    },
    { signal },
  );
  root.addEventListener(
    'submit',
    (event) => {
      const form = event.target as HTMLFormElement;
      // A form in a dialog opened inside this one belongs to that dialog.
      if (form.method !== 'dialog' || form.closest('dialog') !== root) return;
      event.preventDefault();
      close((event.submitter as HTMLButtonElement | null)?.value ?? '');
    },
    { signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: 'dialog.cz-dialog',
  attach: (element) => dialog(element as HTMLDialogElement),
};
