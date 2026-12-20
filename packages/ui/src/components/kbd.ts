import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/** Keys drawn with `.cz-kbd[data-key]` press down on the page while that key is held for real. */
export function keys(root: Document | HTMLElement = document): Disposer {
  // Letters match in either case. Autofill and some extensions send key events without a key, which match nothing.
  const name = (event: KeyboardEvent): string => {
    const key: string | undefined = event.key;
    return key?.length === 1 ? key.toLowerCase() : (key ?? '');
  };
  const press = (key: string, down: boolean): void => {
    if (!key) return;
    for (const element of root.querySelectorAll(`.cz-kbd[data-key="${CSS.escape(key)}"]`)) {
      element.toggleAttribute('data-pressed', down);
    }
  };
  const releaseAll = (): void => {
    for (const element of root.querySelectorAll('.cz-kbd[data-pressed]')) element.removeAttribute('data-pressed');
  };
  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener('keydown', (event) => press(name(event), true), { signal });
  window.addEventListener(
    'keyup',
    (event) => {
      press(name(event), false);
      // macOS sends no keyup for other keys while Meta is held.
      if (event.key === 'Meta') releaseAll();
    },
    { signal },
  );
  window.addEventListener('blur', releaseAll, { signal });
  return () => {
    controller.abort();
    releaseAll();
  };
}

/** Wires this component for `enhance()`, once for the whole page. */
export const behavior: Behavior = { attach: keys };
