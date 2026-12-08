import { composing, emit, noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';

/**
 * A chat composer (`form.cz-composer` with a textarea and a submit button): the button wakes up once there is text,
 * Enter sends and Shift+Enter starts a new line. Sending fires `cz:send` with the text and clears the box.
 */
export function composer(form: HTMLFormElement): Disposer {
  const field = form.querySelector('textarea');
  const send = form.querySelector<HTMLButtonElement>('button[type="submit"], button:not([type])');
  if (!field) return noop;
  const sync = (): void => {
    if (send) send.disabled = field.value.trim() === '';
  };
  const controller = new AbortController();
  const { signal } = controller;
  field.addEventListener('input', sync, { signal });
  field.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Enter' || event.shiftKey || composing(event)) return;
      event.preventDefault();
      form.requestSubmit();
    },
    { signal },
  );
  form.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const text = field.value.trim();
      if (!text) return;
      emit(form, 'cz:send', { text });
      field.value = '';
      sync();
      field.focus();
    },
    { signal },
  );
  sync();
  return () => controller.abort();
}

/** A chat log (`.cz-chat`) follows new messages down, unless the reader has scrolled up to read. */
export function chatLog(root: HTMLElement): Disposer {
  let near = true;
  const controller = new AbortController();
  root.addEventListener(
    'scroll',
    () => {
      near = root.scrollHeight - root.scrollTop - root.clientHeight < 48;
    },
    { passive: true, signal: controller.signal },
  );
  const observer = new MutationObserver(() => {
    if (near) root.scrollTo({ top: root.scrollHeight, behavior: calm(root) ? 'auto' : 'smooth' });
  });
  observer.observe(root, { childList: true });
  return () => {
    controller.abort();
    observer.disconnect();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: readonly Behavior[] = [
  { selector: 'form.cz-composer', attach: (element) => composer(element as HTMLFormElement) },
  { selector: '.cz-chat', attach: chatLog },
];
