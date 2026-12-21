import { emit, noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { followLog } from './chat-follow.ts';

/**
 * A chat composer (`form.cz-composer` with a textarea and a submit button): the button wakes up once there is text,
 * Enter sends and Shift+Enter starts a new line. Sending fires `cz:send` with the text and clears the box.
 */
export function composer(form: HTMLFormElement): Disposer {
  const field = form.querySelector('textarea');
  const send = form.querySelector<HTMLButtonElement>('button[type="submit"], button:not([type])');
  if (!field) return noop;
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const sync = (): void => {
    if (send) t.attr(send, 'disabled', field.value.trim() === '' ? '' : null);
  };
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

/**
 * A chat log (`.cz-chat`) stays at its end as messages arrive and text streams into the last one, until the reader
 * scrolls away to read; back at the end, it follows again.
 */
export function chatLog(root: HTMLElement): Disposer {
  return followLog(root);
}

/** Wires this component for `enhance()`. */
export const behavior: readonly Behavior[] = [
  { selector: 'form.cz-composer', attach: (element) => composer(element as HTMLFormElement) },
  { selector: '.cz-chat', attach: chatLog },
];
