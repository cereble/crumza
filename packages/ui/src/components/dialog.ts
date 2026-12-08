import { onBackdrop, onCommand } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { closeTo, openFrom } from '../lib/motion/dialog.ts';
import type { Disposer } from '../lib/motion/env.ts';

/**
 * A modal dialog opened by `<button commandfor="id" command="show-modal">` grows out of that button and shrinks back
 * into it on Escape, a backdrop click, a `command="close"` button or a `method=dialog` form.
 */
export function dialog(root: HTMLDialogElement): Disposer {
  let from: Element | null = null;
  const close = (value?: string): void => void closeTo(root, from, value);
  const controller = new AbortController();
  const { signal } = controller;
  onCommand(
    root,
    (command, source) => {
      if (command === 'show-modal') {
        from = source;
        void openFrom(root, source);
        return true;
      }
      if (command === 'close' || command === 'request-close') {
        close();
        return true;
      }
      return false;
    },
    signal,
  );
  root.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault();
      close('cancel');
    },
    { signal },
  );
  onBackdrop(root, () => close('cancel'), signal);
  root.addEventListener(
    'submit',
    (event) => {
      if ((event.target as HTMLFormElement).method !== 'dialog') return;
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
