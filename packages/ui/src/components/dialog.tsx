'use client';

import {
  type ComponentProps,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import { onBackdrop, onCommand } from '../lib/dom.ts';
import { closeTo, openFrom } from '../lib/motion/dialog.ts';
import { opened, topModal } from '../lib/overlays.ts';
import { cx, ownEvent, useControllable, useLatest, useMergedRef } from '../lib/react.ts';

// The element the last click landed on, kept until that task ends, so a dialog the click opens can grow out of it.
// Focus cannot tell: Safari does not focus a button that is clicked.
let pressed: Element | null = null;
let tracking = false;

function trackPresses(): void {
  if (tracking) return;
  tracking = true;
  document.addEventListener(
    'click',
    (event) => {
      pressed = event.target instanceof Element ? event.target : null;
      window.setTimeout(() => {
        pressed = null;
      });
    },
    { capture: true },
  );
}

/** The element, while it is on the page with a box to grow out of or shrink back into. */
const withBox = (element: Element | null | undefined): Element | null =>
  element?.isConnected && element.getClientRects().length > 0 ? element : null;

/** What a dialog opening now grows out of: the button just clicked, unless it sits inside the dialog. */
function opener(dialog: HTMLDialogElement): Element | null {
  const element = withBox(pressed?.closest('button, a, [role="button"]') ?? pressed);
  return element && !dialog.contains(element) ? element : null;
}

/** How a component opens and closes its dialog, for useModal. */
export interface ModalOptions {
  /** Whether the dialog should be open: the component's state. */
  readonly open: boolean;
  /** Sets that state and tells the parent, as the setter from useControllable does. */
  readonly setOpen: (open: boolean) => void;
  /** Escape, a click on the backdrop and a request to close close it. */
  readonly dismissable: boolean;
  /** Opens the dialog as a modal with the component's motion, out of `from` when something opened it. */
  readonly show: (dialog: HTMLDialogElement, from: Element | null) => void;
  /** Closes the dialog with the component's motion, into `to`, leaving `value` as its return value. */
  readonly hide: (dialog: HTMLDialogElement, value: string | undefined, to: Element | null) => void;
}

/** Asks a modal to open or close. */
export interface Modal {
  /** Opens it out of `from`; left out, out of the element just clicked; null, out of nothing. */
  readonly show: (from?: Element | null) => void;
  /** Closes it, leaving `value` as the dialog's return value. */
  readonly close: (value?: string) => void;
}

/**
 * Wires a native dialog to an open state, for Dialog, Sheet and Command. The state opens it as a modal and closes
 * it, each with the component's motion. Escape and a click on the backdrop ask to close it when it is dismissable;
 * a drag that starts inside and ends on the backdrop does not. Buttons with `commandfor` and `command` work as on a
 * plain page. When it closes some other way (a form, a script, the browser), the state follows.
 */
export function useModal(own: RefObject<HTMLDialogElement | null>, options: ModalOptions): Modal {
  const latest = useLatest(options);
  // Where the next opening comes from (undefined: the element just clicked) and what the next closing leaves.
  const from = useRef<Element | null | undefined>(undefined);
  const value = useRef<string | undefined>(undefined);
  // What it opened out of, so it shrinks back into the same place.
  const trigger = useRef<Element | null>(null);
  const modal = useMemo<Modal>(
    () => ({
      show: (source) => {
        from.current = source;
        latest.current.setOpen(true);
      },
      close: (result) => {
        value.current = result;
        latest.current.setOpen(false);
      },
    }),
    [latest],
  );

  const { open } = options;
  useLayoutEffect(() => {
    const dialog = own.current;
    if (!dialog) return;
    // Opening again while it closes is passed on too: the motion takes the close back and the dialog stays.
    if (open) {
      if (!dialog.open || from.current !== undefined) {
        trigger.current = from.current === undefined ? opener(dialog) : withBox(from.current);
      }
      latest.current.show(dialog, trigger.current);
      opened(dialog);
    } else if (dialog.open) {
      latest.current.hide(dialog, value.current, withBox(trigger.current));
    }
    from.current = undefined;
    value.current = undefined;
  }, [open, own, latest]);

  useEffect(() => {
    const dialog = own.current;
    if (!dialog) return;
    trackPresses();
    const controller = new AbortController();
    const { signal } = controller;
    const dismiss = (): void => {
      if (latest.current.dismissable) modal.close('cancel');
    };
    onCommand(
      dialog,
      (command, source) => {
        if (command === 'show-modal') modal.show(source);
        else if (command === 'close') modal.close();
        else if (command === 'request-close') {
          if (latest.current.dismissable) modal.close();
        } else return false;
        return true;
      },
      signal,
    );
    dialog.addEventListener(
      'cancel',
      (event) => {
        event.preventDefault();
        dismiss();
      },
      { signal },
    );
    // While it may not be dismissed, Escape is held at the key when it is the dialog's own: the modal on top, with no
    // popover the browser closes on Escape open over it. Chrome lets a page refuse only the first close request after
    // a press, so a second Escape would close it through a cancel event that cannot be refused; an Escape whose keydown
    // is refused sends no close request at all.
    window.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || latest.current.dismissable) return;
        if (topModal() !== dialog || document.querySelector(':popover-open:not([popover="manual"])')) return;
        event.preventDefault();
      },
      { signal },
    );
    onBackdrop(dialog, dismiss, signal);
    dialog.addEventListener(
      'close',
      () => {
        if (!dialog.open) latest.current.setOpen(false);
      },
      { signal },
    );
    return () => controller.abort();
  }, [own, latest, modal]);

  return modal;
}

export interface DialogProps extends Omit<ComponentProps<'dialog'>, 'open' | 'title'> {
  /** Whether it is open, when the parent keeps the state. */
  readonly open?: boolean;
  /** Whether it starts open, when it keeps its own state. Default: false. */
  readonly defaultOpen?: boolean;
  /** Called when it opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
  /** The heading, read out as the dialog's name when it opens. */
  readonly title?: ReactNode;
  /** The line under the heading, read out after the name. */
  readonly description?: ReactNode;
  /** Escape and a click outside close it. Default: true. */
  readonly dismissable?: boolean;
}

/**
 * A modal dialog that asks for a decision. It grows out of the button that opened it over a dimming page, its parts
 * settle in one after another, and it shrinks back into that button when it closes. Its body is a form with
 * method="dialog": a submit button closes it and leaves its value as the dialog's returnValue.
 */
export function Dialog({
  open,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  dismissable = true,
  className,
  children,
  onClose,
  onCancel,
  onToggle,
  onBeforeToggle,
  ref,
  ...props
}: DialogProps) {
  const own = useRef<HTMLDialogElement>(null);
  const merged = useMergedRef(own, ref);
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const modal = useModal(own, {
    open: shown,
    setOpen: setShown,
    dismissable,
    show: (dialog, from) => void openFrom(dialog, from),
    hide: (dialog, value, to) => void closeTo(dialog, to, value),
  });
  const id = useId();

  // A submit button closes it with its value, as method="dialog" would, but after it has shrunk back. React passes a
  // submit in a dialog opened inside this one up to this form too; that one is the inner dialog's.
  const submit = (event: FormEvent<HTMLFormElement>): void => {
    if (event.target !== event.currentTarget) return;
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    modal.close(submitter?.value ?? '');
  };
  // A submit button with value="cancel" closes it at the click, before the browser checks the fields, so an empty
  // required field never traps it.
  const cancel = (event: MouseEvent<HTMLFormElement>): void => {
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    if (button?.type !== 'submit' || button.value !== 'cancel' || button.form !== event.currentTarget) return;
    event.preventDefault();
    modal.close('cancel');
  };

  return (
    <dialog
      {...props}
      ref={merged}
      className={cx('cz-dialog', className)}
      // A dialog or a popover inside this one closes and toggles on its own: those are never this one's events.
      onClose={ownEvent(onClose)}
      onCancel={ownEvent(onCancel)}
      onToggle={ownEvent(onToggle)}
      onBeforeToggle={ownEvent(onBeforeToggle)}
      aria-labelledby={props['aria-labelledby'] ?? (title === undefined ? undefined : `${id}-title`)}
      aria-describedby={props['aria-describedby'] ?? (description === undefined ? undefined : `${id}-description`)}
    >
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the click comes from a submit button inside, which the keys press too */}
      <form method="dialog" className="cz-dialog-body" onSubmit={submit} onClick={cancel}>
        {title === undefined ? null : (
          <h3 id={`${id}-title`} data-stagger="">
            {title}
          </h3>
        )}
        {description === undefined ? null : (
          <p id={`${id}-description`} data-stagger="">
            {description}
          </p>
        )}
        {children}
      </form>
    </dialog>
  );
}

/** The row of buttons at the foot of a dialog. It settles in after the text. */
export function DialogActions({ className, ...props }: ComponentProps<'div'>) {
  return <div data-stagger="" {...props} className={cx('cz-dialog-actions', className)} />;
}
