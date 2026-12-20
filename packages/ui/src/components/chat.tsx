'use client';

import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactElement,
  type SubmitEvent,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { composing } from '../lib/dom.ts';
import { cx, useMergedRef } from '../lib/react.ts';
import { Button } from './button.tsx';
import { followLog } from './chat-follow.ts';

export interface ChatProps extends ComponentProps<'div'> {}

/**
 * The conversation: a log that opens at its end and stays there as messages arrive and text streams into the last
 * one, until the reader scrolls away or moves focus into an earlier message to read; back at the end, it follows
 * again. While it overflows it takes keyboard focus, so the keys scroll it. Name it with `aria-label`.
 */
export function Chat({ className, ref, ...props }: ChatProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);

  // Before the first paint, so a log that starts with history shows its end at once.
  useLayoutEffect(() => {
    const log = own.current;
    return log ? followLog(log) : undefined;
  }, []);

  return <div role="log" aria-live="polite" {...props} ref={merged} className={cx('cz-chat', className)} />;
}

export interface ChatMessageProps extends ComponentProps<'div'> {
  /** Who sent it: me, on the far side, or them. Messages in a row from one side group together. */
  readonly from: 'me' | 'them';
}

/** One message. It rises in from its sender's side. */
export function ChatMessage({ from, className, ...props }: ChatMessageProps): ReactElement {
  return <div {...props} className={cx('cz-message', className)} data-from={from} />;
}

export interface ChatTypingProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** Who is writing, read out in the page's language, such as Pebble is typing. */
  readonly label: string;
}

/** Dots that wave while the other side writes, with words that say who for assistive technology. */
export function ChatTyping({ label, className, ...props }: ChatTypingProps): ReactElement {
  return (
    <div {...props} className={cx('cz-typing', className)}>
      <i />
      <i />
      <i />
      <span className="cz-sr">{label}</span>
    </div>
  );
}

/** The words a composer shows and reads out, in the page's language. */
export interface ChatComposerLabels {
  /** The box's name, such as Message. */
  readonly message: string;
  /** The send button's name, such as Send. */
  readonly send: string;
  /** Shown in the empty box, such as Write a message. Left out, the box is empty. */
  readonly placeholder?: string;
}

export interface ChatComposerProps extends Omit<ComponentProps<'form'>, 'children'> {
  /** Called with the text when it is sent, by Enter or the send button. Shift+Enter starts a new line instead. */
  readonly onSend?: (text: string) => void;
  /** The words it shows and reads out: the box's name, the send button's name and the box's placeholder. */
  readonly labels: ChatComposerLabels;
}

/**
 * Where a message is written. The box grows with its text and the send button wakes up once there is something to
 * send. Enter sends, unless an input method is still composing the text; Shift+Enter starts a new line.
 */
export function ChatComposer({ onSend, labels, onSubmit, className, ...props }: ChatComposerProps): ReactElement {
  const [text, setText] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);

  const keys = (event: KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key !== 'Enter' || event.shiftKey || composing(event.nativeEvent)) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  };
  const submit = (event: SubmitEvent<HTMLFormElement>): void => {
    onSubmit?.(event);
    event.preventDefault();
    const message = text.trim();
    if (!message) return;
    onSend?.(message);
    setText('');
    field.current?.focus();
  };

  return (
    <form {...props} className={cx('cz-composer', className)} onSubmit={submit}>
      <textarea
        ref={field}
        rows={1}
        placeholder={labels.placeholder}
        aria-label={labels.message}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={keys}
      />
      <Button variant="solid" icon type="submit" aria-label={labels.send} disabled={text.trim() === ''}>
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </Button>
    </form>
  );
}
