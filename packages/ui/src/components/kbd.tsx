'use client';

import { type ComponentProps, type ReactElement, useEffect, useState } from 'react';
import { cx } from '../lib/react.ts';

export interface KbdProps extends ComponentProps<'kbd'> {
  /**
   * The key it stands for, as `KeyboardEvent.key` names it: `Meta`, `Escape`, `k`. While that key is held for real,
   * this one presses down on the page.
   */
  readonly keyName?: string;
}

// Letters match in either case, so K and Shift+K press the same key. Autofill sends key events without a key.
const nameOf = (key: string | undefined): string => (key?.length === 1 ? key.toLowerCase() : (key ?? ''));

/** A key or a shortcut, in mono. Given its key, it presses down while that key is held. */
export function Kbd({ keyName, className, ...props }: KbdProps): ReactElement {
  const key = keyName === undefined ? undefined : nameOf(keyName);
  // The key held down right now, if it is this one.
  const [held, setHeld] = useState<string | null>(null);

  useEffect(() => {
    if (key === undefined) return;
    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener(
      'keydown',
      (event) => {
        if (nameOf(event.key) === key) setHeld(key);
      },
      { signal },
    );
    window.addEventListener(
      'keyup',
      (event) => {
        // macOS sends no keyup for other keys while Meta is held, so letting go of Meta lets go of every key.
        if (nameOf(event.key) === key || event.key === 'Meta') setHeld(null);
      },
      { signal },
    );
    window.addEventListener('blur', () => setHeld(null), { signal });
    return () => controller.abort();
  }, [key]);

  return (
    <kbd
      {...props}
      className={cx('cz-kbd', className)}
      data-key={key}
      data-pressed={key !== undefined && held === key ? '' : undefined}
    />
  );
}
