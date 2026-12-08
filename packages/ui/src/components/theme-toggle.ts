import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { currentMode, setMode } from '../lib/theme.ts';

/** A theme toggle switches light and dark, revealing the new theme from itself. */
export function themeToggle(button: HTMLElement): Disposer {
  const sync = (): void => button.setAttribute('aria-pressed', String(currentMode() === 'dark'));
  sync();
  const controller = new AbortController();
  // The mode can change from anywhere (another toggle, a script, the system), and the button follows it.
  const observer = new MutationObserver(sync);
  observer.observe(document.documentElement, { attributeFilter: ['data-mode'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync, { signal: controller.signal });
  button.addEventListener(
    'click',
    () => {
      const rect = button.getBoundingClientRect();
      void setMode(currentMode() === 'dark' ? 'light' : 'dark', {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    },
    { signal: controller.signal },
  );
  return () => {
    controller.abort();
    observer.disconnect();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-theme-toggle', attach: themeToggle };
