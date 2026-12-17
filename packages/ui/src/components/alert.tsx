'use client';

import { type ComponentProps, type ReactElement, type ReactNode, useRef, useState } from 'react';
import { calm } from '../lib/motion/env.ts';
import { collapse } from '../lib/motion/layout.ts';
import { cx, useLatest, useMergedRef } from '../lib/react.ts';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Default: info. */
  readonly tone?: AlertTone;
  /** A few words that lead the message. */
  readonly title?: ReactNode;
  /** Shows a close button. Once pressed, the alert folds away while the rest move up, and then this is called. */
  readonly onDismiss?: () => void;
}

const ICONS: Readonly<Record<AlertTone, ReactNode>> = {
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.8v.2" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.3 12.4l2.5 2.5 4.9-5" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4.5l8.5 15h-17z" />
      <path d="M12 10.5v4M12 17.2v.2" />
    </>
  ),
  danger: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6" />
    </>
  ),
};

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/** Where focus goes when an alert leaves: the next control after it, or else the last one before it. */
function neighbour(alert: HTMLElement): HTMLElement | undefined {
  const all = [...document.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (element) => !alert.contains(element) && element.checkVisibility(),
  );
  const after = all.find((element) => alert.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING);
  return after ?? all.findLast((element) => alert.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING);
}

/**
 * A message about the page. Its icon pops when it arrives. With `onDismiss` it has a close button: pressed, focus
 * moves on to the next control and the alert folds away while the rest move up.
 */
export function Alert({
  tone = 'info',
  title,
  onDismiss,
  role,
  className,
  children,
  ref,
  ...props
}: AlertProps): ReactElement | null {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const notify = useLatest(onDismiss);
  const leaving = useRef(false);
  const [gone, setGone] = useState(false);

  const dismiss = async (): Promise<void> => {
    const root = own.current;
    if (!root || leaving.current) return;
    leaving.current = true;
    // The close button leaves with the alert, so focus moves on to what follows it, or what comes before.
    if (root.contains(document.activeElement)) neighbour(root)?.focus();
    // The gap after it closes as it folds, so the alerts below move up in one motion.
    const gap = Number.parseFloat(getComputedStyle(root.parentElement ?? root).rowGap) || 0;
    if (!calm(root)) root.animate({ marginBottom: ['0px', `${-gap}px`] }, { duration: 220, fill: 'forwards' });
    await collapse(root);
    setGone(true);
    notify.current?.();
  };

  if (gone) return null;
  return (
    <div
      {...props}
      ref={merged}
      className={cx('cz-alert', className)}
      data-tone={tone}
      role={role ?? (tone === 'danger' ? 'alert' : 'status')}
    >
      <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
        {ICONS[tone]}
      </svg>
      {title === undefined ? null : <span className="cz-alert-title">{title}</span>}
      {onDismiss ? (
        <button type="button" className="cz-alert-close" aria-label="Dismiss" onClick={() => void dismiss()}>
          <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
          </svg>
        </button>
      ) : null}
      {children === undefined ? null : <span className="cz-alert-text">{children}</span>}
    </div>
  );
}
