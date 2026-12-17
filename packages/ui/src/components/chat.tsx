'use client';

import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactElement,
  type SubmitEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { composing } from '../lib/dom.ts';
import { calm } from '../lib/motion/env.ts';
import { cx, useMergedRef } from '../lib/react.ts';
import { Button } from './button.tsx';

export interface ChatProps extends ComponentProps<'div'> {}

/**
 * The conversation: a log that follows new messages down, unless the reader has scrolled up to read. Name it with
 * `aria-label`.
 */
export function Chat({ className, ref, ...props }: ChatProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);

  useEffect(() => {
    const log = own.current;
    if (!log) return;
    let near = true;
    const controller = new AbortController();
    log.addEventListener(
      'scroll',
      () => {
        near = log.scrollHeight - log.scrollTop - log.clientHeight < 48;
      },
      { passive: true, signal: controller.signal },
    );
    const observer = new MutationObserver(() => {
      if (near) log.scrollTo({ top: log.scrollHeight, behavior: calm(log) ? 'auto' : 'smooth' });
    });
    observer.observe(log, { childList: true });
    return () => {
      controller.abort();
      observer.disconnect();
    };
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

export interface ChatTypingProps extends Omit<ComponentProps<'div'>, 'children'> {}

/** Dots that wave while the other side writes. Say who with `aria-label`, such as "Pebble is typing". */
export function ChatTyping({ className, ...props }: ChatTypingProps): ReactElement {
  return (
    <div {...props} className={cx('cz-typing', className)}>
      <i />
      <i />
      <i />
    </div>
  );
}

export interface ChatComposerProps extends Omit<ComponentProps<'form'>, 'children'> {
  /** Called with the text when it is sent, by Enter or the send button. Shift+Enter starts a new line instead. */
  readonly onSend?: (text: string) => void;
}

/**
 * Where a message is written. The box grows with its text and the send button wakes up once there is something to
 * send. Enter sends, unless an input method is still composing the text; Shift+Enter starts a new line.
 */
export function ChatComposer({ onSend, onSubmit, className, ...props }: ChatComposerProps): ReactElement {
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
        placeholder="Write a message"
        aria-label="Message"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={keys}
      />
      <Button variant="solid" icon type="submit" aria-label="Send" disabled={text.trim() === ''}>
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </Button>
    </form>
  );
}
