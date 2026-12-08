import { noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/**
 * A clear button empties the field it sits in and puts focus back. It shows only while the field has text: the
 * group carries `data-empty` otherwise.
 */
export function clearButton(button: HTMLButtonElement): Disposer {
  const group = button.parentElement;
  const input = group?.querySelector<HTMLInputElement>('.cz-input');
  if (!group || !input) return noop;
  const sync = (): void => {
    group.toggleAttribute('data-empty', input.value === '');
  };
  const controller = new AbortController();
  const { signal } = controller;
  input.addEventListener('input', sync, { signal });
  input.form?.addEventListener('reset', () => window.setTimeout(sync), { signal });
  button.addEventListener(
    'click',
    () => {
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    },
    { signal },
  );
  sync();
  return () => {
    controller.abort();
    group.removeAttribute('data-empty');
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: '.cz-input-clear',
  attach: (element) => clearButton(element as HTMLButtonElement),
};
