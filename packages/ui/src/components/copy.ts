import { emit, toClipboard } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/** How long the tick stays after a copy. */
const COPIED_MS = 1600;

/**
 * Copy: a click or Enter puts the button's value on the clipboard (`data-copy`, else the text of its `code`), turns
 * its mark into a tick and says "Copied" (or its `data-copied-label`) to screen readers for a moment, then fires
 * `cz-copy` with the value.
 */
export function copy(button: HTMLButtonElement): Disposer {
  const live = button.querySelector<HTMLElement>('[aria-live]');
  let timer: ReturnType<typeof setTimeout> | undefined;
  const settle = (): void => {
    button.removeAttribute('data-copied');
    if (live) live.textContent = '';
  };
  const controller = new AbortController();
  button.addEventListener(
    'click',
    () => {
      const value = button.dataset['copy'] ?? button.querySelector('code')?.textContent ?? '';
      void toClipboard(value).then((done) => {
        if (!done) return;
        button.setAttribute('data-copied', '');
        if (live) live.textContent = button.dataset.copiedLabel ?? 'Copied';
        clearTimeout(timer);
        timer = setTimeout(settle, COPIED_MS);
        emit(button, 'cz:copy', { value });
      });
    },
    { signal: controller.signal },
  );
  return () => {
    controller.abort();
    clearTimeout(timer);
    settle();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-copy', attach: (element) => copy(element as HTMLButtonElement) };
