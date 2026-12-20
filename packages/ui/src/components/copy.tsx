'use client';

import { type ComponentProps, type MouseEvent, useEffect, useRef, useState } from 'react';
import { toClipboard } from '../lib/dom.ts';
import { cx } from '../lib/react.ts';

/** How long the tick, or the failure, stays after a press. */
const SHOWN_MS = 1600;

/** The words a copy button reads out, in the page's language. */
export interface CopyButtonLabels {
  /**
   * Its name, with `{value}` where the value goes, such as Copy {value}. Left out, the button is named by the text it
   * shows.
   */
  readonly copy?: string;
  /** Said once the value is on the clipboard, such as Copied. */
  readonly copied: string;
  /** Said when the browser refuses the clipboard and the text is selected instead, such as Press Ctrl+C to copy. */
  readonly failed: string;
}

export interface CopyButtonProps extends Omit<ComponentProps<'button'>, 'value' | 'onCopy'> {
  /** What goes on the clipboard. Default: the text it shows. */
  readonly value?: string;
  /** The words it reads out: its name, what it says once copied, and what it says when the copy fails. */
  readonly labels: CopyButtonLabels;
  /** Called with the value once it is on the clipboard. */
  readonly onCopy?: (value: string) => void;
  /** Called with the value when the browser refuses the clipboard. The text it shows is selected instead. */
  readonly onCopyFailed?: (value: string) => void;
}

/**
 * A value someone pastes somewhere else, inside the sentence that asks for it. It reads as code; a click or Enter puts
 * it on the clipboard, its mark turns into a tick for a moment and screen readers hear that it copied. Where the
 * browser refuses the clipboard, it selects the text it shows, so the person can copy it by hand, and says so. It is
 * one line tall, so the text around it keeps its rhythm.
 */
export function CopyButton({
  value,
  labels,
  onCopy,
  onCopyFailed,
  type = 'button',
  className,
  children,
  onClick,
  ...props
}: CopyButtonProps) {
  const code = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [shown, setShown] = useState<'copied' | 'failed' | null>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const press = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const text = value ?? code.current?.textContent ?? '';
    void toClipboard(text).then((done) => {
      // The text stays selected after the failure shows, ready for the person's own copy.
      if (!done && code.current) window.getSelection()?.selectAllChildren(code.current);
      setShown(done ? 'copied' : 'failed');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setShown(null), SHOWN_MS);
      if (done) onCopy?.(text);
      else onCopyFailed?.(text);
    });
  };
  // Named after what it copies, when that is plain text; otherwise the caller names it.
  const named = value ?? (typeof children === 'string' || typeof children === 'number' ? String(children) : undefined);
  // The value goes in as it is written, so a $& or $$ in it stays literal.
  const name =
    named === undefined || labels.copy === undefined ? undefined : labels.copy.replace(/\{value\}/g, () => named);

  return (
    <button
      aria-label={name}
      {...props}
      type={type}
      className={cx('cz-copy', className)}
      data-copied={shown === 'copied' ? '' : undefined}
      data-failed={shown === 'failed' ? '' : undefined}
      onClick={press}
    >
      <code ref={code}>{children}</code>
      <svg className="cz-copy-icon" viewBox="0 0 24 24" aria-hidden="true">
        <g className="cz-copy-idle">
          <rect x="8" y="8" width="12" height="12" rx="2.5" />
          <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
        </g>
        <path className="cz-copy-done" d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      <span className="cz-sr" aria-live="polite">
        {shown === 'copied' ? labels.copied : shown === 'failed' ? labels.failed : ''}
      </span>
    </button>
  );
}
