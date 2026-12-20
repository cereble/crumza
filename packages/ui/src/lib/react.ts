import {
  type DependencyList,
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

export { cx } from './cx.ts';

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
 * Returns the value in force and a setter that tells the parent about every change. The setter never changes, and
 * compares against the value in force when it is called, not when it was made. A parent that lets go of the value
 * (passes undefined after a value) leaves the component at the last value it set; switching between the two warns, as
 * React's own inputs do.
 */
export function useControllable<T>(
  value: T | undefined,
  fallback: T,
  onChange: ((value: T) => void) | undefined,
): [T, (next: T) => void] {
  const [own, setOwn] = useState(fallback);
  const [prior, setPrior] = useState(value);
  const controlled = value !== undefined;
  // Kept from the last render as React suggests for state that follows a prop: when the parent lets go, the component
  // carries on from the parent's last value instead of an old one of its own.
  if (!Object.is(prior, value)) {
    setPrior(value);
    if ((prior === undefined) !== (value === undefined)) {
      console.warn(
        `Crumza: a component went from ${controlled ? 'uncontrolled to controlled' : 'controlled to uncontrolled'}. ` +
          'Pass a value for its whole life, or never.',
      );
    }
    if (!controlled) setOwn(prior as T);
  }
  const current = controlled ? value : own;
  const latest = useLatest({ current, controlled, onChange });
  const set = useCallback(
    (next: T) => {
      const now = latest.current;
      if (Object.is(next, now.current)) return;
      if (!now.controlled) setOwn(next);
      now.onChange?.(next);
    },
    [latest],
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

/** One ref callback that fills every ref in `refs`, and empties them again. */
function fillAll<T>(refs: readonly (Ref<T> | undefined)[]): RefCallback<T> {
  return (element: T | null) => {
    const cleanups = refs.map((ref) => setRef(ref, element));
    return () => {
      refs.forEach((ref, i) => {
        const cleanup = cleanups[i];
        if (cleanup) cleanup();
        else setRef(ref, null);
      });
    };
  };
}

/**
 * One ref callback that fills several refs: a component's own, for its effects, and the one its parent passed in.
 * Ref callbacks that hand back a cleanup, as React 19 allows, get it called. When any ref changes, the callback
 * changes too, so React empties the old refs and fills the new ones: a parent ref that arrives later is filled.
 */
export function useMergedRef<T>(...refs: readonly (Ref<T> | undefined)[]): RefCallback<T> {
  const [merged, setMerged] = useState(() => ({ refs, fill: fillAll(refs) }));
  // Kept from the last render as React suggests for state that follows props: the same refs keep the same callback.
  if (merged.refs.length !== refs.length || merged.refs.some((ref, i) => ref !== refs[i])) {
    const next = { refs, fill: fillAll(refs) };
    setMerged(next);
    return next.fill;
  }
  return merged.fill;
}

/** A plain HTML behaviour's wiring: its `attach` function, its `behavior` export, or a list of them. */
export interface BehaviorLike {
  readonly selector?: string;
  attach(element: HTMLElement): () => void;
}

export type BehaviorInput = ((element: HTMLElement) => () => void) | BehaviorLike | readonly BehaviorLike[];

/**
 * Wires a plain HTML behaviour to an element React renders, for the parts that have no React component (the desktop
 * parts) and for markup of your own. It attaches after mount and undoes it on unmount; under StrictMode it attaches,
 * undoes and attaches again, which every behaviour's disposer allows. Pass the attach function a part exports
 * (`split`, `tree`), or its `behavior` export: a list of behaviours wires each one whose selector the element matches.
 * The element should be the part's root, as `enhance()` would find it.
 *
 * It wires once per mount; list `deps` to wire again when they change, as markup the behaviour reads only at attach.
 */
export function useBehavior(
  ref: RefObject<HTMLElement | null>,
  behavior: BehaviorInput,
  deps: DependencyList = [],
): void {
  const latest = useLatest(behavior);
  useEffect(
    () => {
      const element = ref.current;
      if (!element) return;
      const wiring = latest.current;
      const attaches =
        typeof wiring === 'function'
          ? [wiring]
          : 'attach' in wiring
            ? [(root: HTMLElement) => wiring.attach(root)]
            : wiring
                .filter((one) => one.selector === undefined || element.matches(one.selector))
                .map((one) => (root: HTMLElement) => one.attach(root));
      if (attaches.length === 0) {
        console.warn(`Crumza: useBehavior found no behaviour for <${element.localName} class="${element.className}">.`);
      }
      const disposers = attaches.map((attach) => attach(element));
      return () => {
        for (const dispose of disposers.reverse()) dispose();
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the caller's deps decide when the behaviour wires again.
    [ref, latest, ...deps],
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
