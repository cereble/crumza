'use client';

import { createContext, type ReactNode, use, useCallback, useLayoutEffect, useRef } from 'react';
import { useLatest } from '../lib/react.ts';
import { type Toast, type Toaster, type ToasterOptions, type ToastOptions, toaster } from './toaster.ts';

export type { Toast, ToastOptions } from './toaster.ts';

/** Raises a toast: its message, and maybe an action, a duration of its own, or urgency. */
export type ShowToast = (message: string, options?: ToastOptions) => Toast;

const ToastContext = createContext<ShowToast | null>(null);

interface Stack {
  readonly list: HTMLOListElement;
  readonly toaster: Toaster;
}

/**
 * The list, at the end of the page and outside React, as on a plain page: the toaster moves it into an open modal
 * dialog and back, which React must never trip over. It is a manual popover, shown in the top layer while it holds a
 * toast, so it is drawn at the window's corner over anything open.
 */
function start(options: ToasterOptions): Stack {
  const list = document.createElement('ol');
  list.className = 'cz-toaster';
  list.setAttribute('popover', 'manual');
  document.body.append(list);
  return { list, toaster: toaster(list, options) };
}

export interface ToastProviderProps extends ToasterOptions {
  readonly children?: ReactNode;
}

/**
 * Keeps the toasts for everything inside it, run by the same toaster as plain pages. New toasts rise from below and
 * older ones tuck behind; the stack fans out under the pointer or the keyboard and pauses while it does; each toast
 * leaves on its own; while a modal dialog is open, the stack moves into it.
 */
export function ToastProvider({ children, ...options }: ToastProviderProps) {
  const stack = useRef<Stack | null>(null);
  const latest = useLatest(options);
  const { visible, duration, gap, label } = options;
  // Made before paint, so the live region is on the page before the first toast is read out. New options make a
  // new stack.
  useLayoutEffect(() => {
    stack.current ??= start(latest.current);
    return () => {
      stack.current?.toaster.destroy();
      stack.current?.list.remove();
      stack.current = null;
    };
  }, [latest, visible, duration, gap, label]);
  const show = useCallback<ShowToast>(
    (message, toastOptions) => {
      // A toast raised before the stack is made, from a child's own layout effect, makes it.
      stack.current ??= start(latest.current);
      return stack.current.toaster.add(message, toastOptions);
    },
    [latest],
  );
  return <ToastContext value={show}>{children}</ToastContext>;
}

/** The function that raises a toast, from anywhere inside a ToastProvider: `toast('Saved')`. */
export function useToast(): ShowToast {
  const show = use(ToastContext);
  if (!show) throw new Error('useToast() goes inside <ToastProvider>.');
  return show;
}
