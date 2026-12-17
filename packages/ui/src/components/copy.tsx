'use client';

import { type ComponentProps, type MouseEvent, useEffect, useRef, useState } from 'react';
import { toClipboard } from '../lib/dom.ts';
import { cx } from '../lib/react.ts';

/** How long the tick stays after a copy. */
const COPIED_MS = 1600;

export interface CopyButtonProps extends Omit<ComponentProps<'button'>, 'value' | 'onCopy'> {
  /** What goes on the clipboard. Default: the text it shows. */
  readonly value?: string;
  /** What screen readers hear once it has copied. Default: Copied. */
  readonly copiedLabel?: string;
  /** Called with the value once it is on the clipboard. */
  readonly onCopy?: (value: string) => void;
}

/**
 * A value someone pastes somewhere else, inside the sentence that asks for it. It reads as code; a click or Enter puts
 * it on the clipboard, its mark turns into a tick for a moment and screen readers hear that it copied. It is one line
 * tall, so the text around it keeps its rhythm.
 */
export function CopyButton({
  value,
  copiedLabel = 'Copied',
  onCopy,
  type = 'button',
  className,
  children,
  onClick,
  ...props
}: CopyButtonProps) {
  const code = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [copied, setCopied] = useState(false);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const press = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const text = value ?? code.current?.textContent ?? '';
    void toClipboard(text).then((done) => {
      if (!done) return;
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
      onCopy?.(text);
    });
  };
  // Named after what it copies, when that is plain text; otherwise the caller names it.
  const named = value ?? (typeof children === 'string' || typeof children === 'number' ? String(children) : undefined);

  return (
    <button
      aria-label={named === undefined ? undefined : `Copy ${named}`}
      {...props}
      type={type}
      className={cx('cz-copy', className)}
      data-copied={copied ? '' : undefined}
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
        {copied ? copiedLabel : ''}
      </span>
    </button>
  );
}
