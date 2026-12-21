import { emit, label, toClipboard, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/** How long the tick, or the failure, stays after a press. */
const SHOWN_MS = 1600;

/**
 * Copy: a click or Enter puts the button's value on the clipboard (`data-copy`, else the text of its `code`), turns
 * its mark into a tick, says its `data-label-copied` to screen readers for a moment, then fires `cz:copy` with the
 * value. Where the browser refuses the clipboard, it sets `data-failed` instead, selects the text it shows so the
 * person can copy it by hand, says its `data-label-failed`, and fires `cz:copy-failed` with the value.
 */
export function copy(button: HTMLButtonElement): Disposer {
  const live = button.querySelector<HTMLElement>('[aria-live]');
  const quiet = live?.textContent ?? '';
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const say = (words: string): void => {
    if (live) live.textContent = words;
  };
  const settle = (): void => {
    t.attr(button, 'data-copied', null);
    t.attr(button, 'data-failed', null);
    say(quiet);
  };
  const show = (state: 'data-copied' | 'data-failed', words: string): void => {
    settle();
    t.attr(button, state, '');
    say(words);
    clearTimeout(timer);
    timer = setTimeout(settle, SHOWN_MS);
  };
  button.addEventListener(
    'click',
    () => {
      const value = button.dataset.copy ?? button.querySelector('code')?.textContent ?? '';
      void toClipboard(value).then((done) => {
        if (signal.aborted) return;
        if (done) {
          show('data-copied', label(button, 'copied'));
          emit(button, 'cz:copy', { value });
          return;
        }
        // The text stays selected after the failure shows, ready for the person's own copy.
        const code = button.querySelector('code');
        if (code) getSelection()?.selectAllChildren(code);
        show('data-failed', label(button, 'failed'));
        emit(button, 'cz:copy-failed', { value });
      });
    },
    { signal },
  );
  return () => {
    clearTimeout(timer);
    say(quiet);
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-copy', attach: (element) => copy(element as HTMLButtonElement) };
