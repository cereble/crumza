import { announce } from '../lib/announce.ts';
import { emit, label, noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { shake } from '../lib/motion/effects.ts';
import type { Disposer } from '../lib/motion/env.ts';

// The clearing a wrong code waits on, per code input, so a new verdict or undoing the part can call it off.
const clearing = new WeakMap<HTMLElement, number>();

const stopClearing = (root: HTMLElement): void => {
  window.clearTimeout(clearing.get(root));
  clearing.delete(root);
};

/**
 * A code input: one real input under a row of cells, so paste and one-time-code autofill work. Each character pops
 * into its cell; a full code fires `cz:complete`. Show the result with `setCodeState`.
 */
export function codeInput(root: HTMLElement): Disposer {
  const input = root.querySelector<HTMLInputElement>('input');
  const cells = [...root.querySelectorAll<HTMLElement>('.cz-code-cell')];
  if (!input || cells.length === 0) return noop;
  const controller = new AbortController();
  const { signal } = controller;
  // What the code input writes on the page goes back as it was when it is undone: the cells too.
  const t = track(signal);
  const markup = cells.map((cell) => [...cell.childNodes]);
  for (const [i, cell] of cells.entries()) t.style(cell, '--cz-index', String(i));
  // No maxlength: it would cut a pasted "123 456" before the space is taken out; render() keeps the code to length.
  const digits = input.inputMode === 'numeric';
  let shown = '';
  // The full code last told, so one code is told once, however many keys come after it is full.
  let told = '';
  // A full code is announced when it is typed or pasted, not when the field is wired up already full.
  const render = (announced = true): void => {
    const value = (digits ? input.value.replace(/\D/g, '') : input.value.replace(/\s/g, '')).slice(0, cells.length);
    if (value !== input.value) input.value = value;
    cells.forEach((cell, i) => {
      const char = value[i] ?? '';
      if ((shown[i] ?? '') !== char) {
        const glyph = document.createElement('span');
        glyph.textContent = char;
        cell.replaceChildren(...(char ? [glyph] : []));
      }
      t.attr(cell, 'data-active', i === value.length ? '' : null);
    });
    shown = value;
    // Edited or cleared, a wrong code is wrong no more.
    if (root.dataset.state === 'error' && value.length < cells.length) {
      delete root.dataset.state;
      input.removeAttribute('aria-invalid');
    }
    if (value.length < cells.length) told = '';
    else if (value !== told) {
      told = value;
      if (announced) emit(root, 'cz:complete', { value });
    }
  };
  const toEnd = (): void => input.setSelectionRange(input.value.length, input.value.length);
  let resetting = 0;
  input.addEventListener('input', () => render(), { signal });
  // A form reset puts the value back without an input event, so this follows once the reset is done.
  input.form?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(() => render(false));
    },
    { signal },
  );
  input.addEventListener('pointerup', toEnd, { signal });
  input.addEventListener(
    'focus',
    () => {
      t.attr(root, 'data-focus', '');
      toEnd();
    },
    { signal },
  );
  input.addEventListener('blur', () => t.attr(root, 'data-focus', null), { signal });
  render(false);
  return () => {
    window.clearTimeout(resetting);
    stopClearing(root);
    controller.abort();
    for (const [i, cell] of cells.entries()) cell.replaceChildren(...(markup[i] ?? []));
  };
}

/**
 * Shows a code input's result: done turns it green; error shakes it, marks its input invalid, says the words in its
 * `data-label-error` to a screen reader, then clears it for another try.
 */
export function setCodeState(root: HTMLElement, state: 'done' | 'error' | null): void {
  stopClearing(root);
  const input = root.querySelector<HTMLInputElement>('input');
  if (state) root.dataset.state = state;
  else delete root.dataset.state;
  if (state !== 'error') {
    input?.removeAttribute('aria-invalid');
    return;
  }
  input?.setAttribute('aria-invalid', 'true');
  // The colour and the shake show it; a screen reader hears it in the page's words.
  const words = label(root, 'error');
  announce(words);
  void shake(root).then(() => {
    if (root.dataset.state !== 'error') return;
    clearing.set(
      root,
      window.setTimeout(() => {
        clearing.delete(root);
        if (!input || root.dataset.state !== 'error') return;
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, 500),
    );
  });
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-code', attach: codeInput };
