'use client';

import { type ComponentProps, type ReactElement, type ReactNode, useRef, useState } from 'react';
import { calm } from '../lib/motion/env.ts';
import { collapse } from '../lib/motion/layout.ts';
import { cx, useLatest, useMergedRef } from '../lib/react.ts';
import { nextFocus } from './alert-focus.ts';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

/** What every alert takes. */
export interface AlertOwnProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Default: info. */
  readonly tone?: AlertTone;
  /** A few words that lead the message. */
  readonly title?: ReactNode;
  /** Shows a close button. Once pressed, the alert folds away while the rest move up, and then this is called. */
  readonly onDismiss?: () => void;
  /** The words the alert reads out, in the page's language: `dismiss` names the close button. Needed with onDismiss. */
  readonly labels?: AlertLabels;
}

/** The words an alert reads out. */
export interface AlertLabels {
  /** The close button's name, such as Dismiss. */
  readonly dismiss: string;
}

/** An alert's props: with `onDismiss` it has a close button, which `labels` must name. */
export type AlertProps = AlertOwnProps & ({ readonly onDismiss?: undefined } | { readonly labels: AlertLabels });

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

/**
 * A message about the page. Its icon pops when it arrives. With `onDismiss` it has a close button: pressed, focus
 * moves on to the next control and the alert folds away while the rest move up.
 */
export function Alert({
  tone = 'info',
  title,
  onDismiss,
  labels,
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
    if (root.contains(document.activeElement)) nextFocus(root)?.focus();
    // The gap after it closes as it folds, so the alerts below move up in one motion. The fold starts first, since it
    // stops whatever runs on the alert as it starts.
    const gap = Number.parseFloat(getComputedStyle(root.parentElement ?? root).rowGap) || 0;
    const folding = collapse(root);
    if (!calm(root)) root.animate({ marginBottom: ['0px', `${-gap}px`] }, { duration: 220, fill: 'forwards' });
    await folding;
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
        <button type="button" className="cz-alert-close" aria-label={labels?.dismiss} onClick={() => void dismiss()}>
          <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
          </svg>
        </button>
      ) : null}
      {children === undefined ? null : <span className="cz-alert-text">{children}</span>}
    </div>
  );
}
