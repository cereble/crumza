import {
  type Ref,
  type RefCallback,
  type RefObject,
  useCallback,
  useEffect,
  useInsertionEffect,
  useReducer,
  useRef,
  useState,
} from 'react';

/** Joins class names, leaving out the empty ones. */
export function cx(...names: readonly (string | false | null | undefined)[]): string | undefined {
  const joined = names.filter(Boolean).join(' ');
  return joined === '' ? undefined : joined;
}

/** A ref that always holds the latest value, for handlers that must see new props without re-running effects. */
export function useLatest<T>(value: T): { readonly current: T } {
  const ref = useRef(value);
  useInsertionEffect(() => {
    ref.current = value;
  });
  return ref;
}

/**
 * A value the parent can control, with `value` and `onChange`, or leave to the component, starting at `fallback`.
 * Returns the value in force and a setter that tells the parent about every change.
 */
export function useControllable<T>(
  value: T | undefined,
  fallback: T,
  onChange: ((value: T) => void) | undefined,
): [T, (next: T) => void] {
  const [own, setOwn] = useState(fallback);
  const controlled = value !== undefined;
  const current = controlled ? value : own;
  const notify = useLatest(onChange);
  const set = useCallback(
    (next: T) => {
      if (Object.is(next, current)) return;
      if (!controlled) setOwn(next);
      notify.current?.(next);
    },
    [controlled, current, notify],
  );
  return [current, set];
}

type Cleanup = () => void;

function setRef<T>(ref: Ref<T> | undefined, value: T | null): Cleanup | undefined {
  if (typeof ref === 'function') {
    const cleanup = ref(value);
    return typeof cleanup === 'function' ? cleanup : undefined;
  }
  if (ref) (ref as { current: T | null }).current = value;
  return undefined;
}

/**
 * One ref callback that fills several refs: a component's own, for its effects, and the one its parent passed in.
 * Ref callbacks that hand back a cleanup, as React 19 allows, get it called.
 */
export function useMergedRef<T>(...refs: readonly (Ref<T> | undefined)[]): RefCallback<T> {
  const latest = useLatest(refs);
  return useCallback(
    (element: T | null) => {
      const set = latest.current;
      const cleanups = set.map((ref) => setRef(ref, element));
      return () => {
        set.forEach((ref, i) => {
          const cleanup = cleanups[i];
          if (cleanup) cleanup();
          else setRef(ref, null);
        });
      };
    },
    [latest],
  );
}

/**
 * Runs `reset` after the form around a control is reset. A form reset puts native values back on its own, with no
 * change event, so a tick later this brings back a value the component keeps, then renders again so React puts its
 * own values back on the controls.
 */
export function useFormReset(control: RefObject<Element | null>, reset: () => void): void {
  const [, redraw] = useReducer((count: number) => count + 1, 0);
  const latest = useLatest(reset);
  useEffect(() => {
    const element = control.current;
    // A form control knows its form, even one it names with form=""; anything else looks for the form around it.
    const owner = element && 'form' in element ? (element.form as HTMLFormElement | null) : null;
    const form = owner ?? element?.closest('form');
    if (!form) return;
    let timer = 0;
    const later = (): void => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        latest.current();
        redraw();
      });
    };
    form.addEventListener('reset', later);
    return () => {
      form.removeEventListener('reset', later);
      window.clearTimeout(timer);
    };
  }, [control, latest]);
}
