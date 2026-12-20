import { noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/**
 * A clear button empties the field it sits in and puts focus back. It shows only while the field has text: the
 * group carries `data-empty` otherwise. A read-only or disabled field keeps its text.
 */
export function clearButton(button: HTMLButtonElement): Disposer {
  const group = button.parentElement;
  const input = group?.querySelector<HTMLInputElement>('.cz-input');
  if (!group || !input) return noop;
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const sync = (): void => t.attr(group, 'data-empty', input.value === '' ? '' : null);
  let resetting = 0;
  input.addEventListener('input', sync, { signal });
  input.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(sync);
    },
    { signal },
  );
  button.addEventListener(
    'click',
    () => {
      if (input.readOnly || input.disabled) return;
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    },
    { signal },
  );
  sync();
  return () => {
    window.clearTimeout(resetting);
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: '.cz-input-clear',
  attach: (element) => clearButton(element as HTMLButtonElement),
};
