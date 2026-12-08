import { emit, noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { shake } from '../lib/motion/effects.ts';
import type { Disposer } from '../lib/motion/env.ts';

/**
 * A code input: one real input under a row of cells, so paste and one-time-code autofill work. Each character pops
 * into its cell; a full code fires `cz:complete`. Show the result with `setCodeState`.
 */
export function codeInput(root: HTMLElement): Disposer {
  const input = root.querySelector<HTMLInputElement>('input');
  const cells = [...root.querySelectorAll<HTMLElement>('.cz-code-cell')];
  if (!input || cells.length === 0) return noop;
  for (const [i, cell] of cells.entries()) cell.style.setProperty('--cz-index', String(i));
  // No maxlength: it would cut a pasted "123 456" before the space is taken out; render() keeps the code to length.
  const digits = input.inputMode === 'numeric';
  let shown = '';
  // A full code is announced when it is typed or pasted, not when the field is wired up already full.
  const render = (announce = true): void => {
    const value = (digits ? input.value.replace(/\D/g, '') : input.value.replace(/\s/g, '')).slice(0, cells.length);
    if (value !== input.value) input.value = value;
    cells.forEach((cell, i) => {
      const char = value[i] ?? '';
      if ((shown[i] ?? '') !== char) {
        const glyph = document.createElement('span');
        glyph.textContent = char;
        cell.replaceChildren(...(char ? [glyph] : []));
      }
      cell.toggleAttribute('data-active', i === value.length);
    });
    shown = value;
    if (root.dataset.state === 'error' && value.length < cells.length) delete root.dataset.state;
    if (announce && value.length === cells.length) emit(root, 'cz:complete', { value });
  };
  const toEnd = (): void => input.setSelectionRange(input.value.length, input.value.length);
  const controller = new AbortController();
  const { signal } = controller;
  input.addEventListener('input', () => render(), { signal });
  // A form reset puts the value back without an input event, so this follows once the reset is done.
  input.form?.addEventListener('reset', () => window.setTimeout(() => render(false)), { signal });
  input.addEventListener('pointerup', toEnd, { signal });
  input.addEventListener(
    'focus',
    () => {
      root.dataset.focus = '';
      toEnd();
    },
    { signal },
  );
  input.addEventListener('blur', () => delete root.dataset.focus, { signal });
  render(false);
  return () => controller.abort();
}

/** Shows a code input's result: done turns it green; error shakes it, then clears it for another try. */
export function setCodeState(root: HTMLElement, state: 'done' | 'error' | null): void {
  if (state) root.dataset.state = state;
  else delete root.dataset.state;
  if (state !== 'error') return;
  void shake(root).then(() => {
    window.setTimeout(() => {
      const input = root.querySelector<HTMLInputElement>('input');
      if (!input || root.dataset.state !== 'error') return;
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }, 500);
  });
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-code', attach: codeInput };
