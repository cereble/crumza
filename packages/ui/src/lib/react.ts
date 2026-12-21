import {
  type DependencyList,
  type Ref,
  type RefCallback,
  type RefObject,
  type SyntheticEvent,
  useCallback,
  useEffect,
  useInsertionEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import type { Behavior, Disposer } from './enhance.ts';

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
 * Returns the value in force and a setter that tells the parent about every change. The setter never changes. Within
 * one event it compares against what that event asked for already: two calls see each other, so the second wins and
 * the same value twice is one change. After the event it compares against the value in force, so a parent that says
 * no without rendering again is asked again by the next event. A parent that lets go of the value (passes undefined
 * after a value) leaves the component at the last value it set; switching between the two warns, as React's own
 * inputs do.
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
  const latest = useLatest({ controlled, onChange });
  // The value in force: the parent's while it keeps the value, the component's own otherwise. It follows every render,
  // and a change of the component's own at once, since nobody can refuse that.
  const inForce = useRef(current);
  useInsertionEffect(() => {
    inForce.current = current;
  });
  // What the event under way asked for, so a second call in it compares against the first. A microtask forgets it as
  // the event ends: a parent that refused without rendering again is then asked again, not taken to have agreed.
  const asked = useRef<{ readonly value: T } | null>(null);
  const set = useCallback(
    (next: T) => {
      if (Object.is(next, asked.current ? asked.current.value : inForce.current)) return;
      if (!asked.current) {
        queueMicrotask(() => {
          asked.current = null;
        });
      }
      asked.current = { value: next };
      const now = latest.current;
      if (!now.controlled) {
        inForce.current = next;
        setOwn(next);
      }
      now.onChange?.(next);
    },
    [latest],
  );
  return [current, set];
}

/**
 * A handler that answers only its own element's event. `close`, `cancel`, `toggle` and `beforetoggle` do not bubble in
 * the page, but React hands them to the handlers of every element around the one they came from. So a dialog would
 * hear a dialog, a popover or a details element inside it close as if it had closed itself. A component wraps the
 * handlers it passes on to its dialog or popover element with this.
 */
export function ownEvent<E extends SyntheticEvent>(
  handler: ((event: E) => void) | undefined,
): ((event: E) => void) | undefined {
  if (!handler) return undefined;
  return (event) => {
    if (event.target === event.currentTarget) handler(event);
  };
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
 * Ref callbacks that hand back a cleanup, as React 19 allows, get it called. The same refs keep the same callback;
 * when any ref changes, the callback changes too, so React empties the old refs and fills the new ones: a parent ref
 * that arrives later is filled, and a callback ref written inline is let go and called again on each commit, as
 * React's own inline refs are. Pass the same number of refs on every render.
 */
export function useMergedRef<T>(...refs: readonly (Ref<T> | undefined)[]): RefCallback<T> {
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/use-memo -- a merge of any number of refs cannot list them literally; the refs are the dependencies.
  return useMemo(() => fillAll(refs), refs);
}

/** A plain HTML behaviour's wiring: its `attach` function, its `behavior` export, or a list of them. */
export type BehaviorInput = ((element: HTMLElement) => Disposer) | Behavior | readonly Behavior[];

// Elements useBehavior has warned about, so StrictMode's second run and later renders stay quiet.
const unmatched = new WeakSet<Element>();

/** The attach functions of the behaviours in `wiring` that take `element`: each one whose selector it matches. */
function attachesFor(wiring: BehaviorInput, element: HTMLElement): ((root: HTMLElement) => Disposer)[] {
  if (typeof wiring === 'function') return [wiring];
  const list: readonly Behavior[] = 'attach' in wiring ? [wiring] : wiring;
  return list
    .filter((one) => one.selector === undefined || element.matches(one.selector))
    .map((one) => (root: HTMLElement) => one.attach(root));
}

const sameDeps = (a: DependencyList, b: DependencyList): boolean =>
  a.length === b.length && a.every((dep, i) => Object.is(dep, b[i]));

/**
 * Wires a plain HTML behaviour to an element React renders, for the parts that have no React component (the desktop
 * parts) and for markup of your own. It attaches once the element is there, after mount or later (`{open && <div
 * ref={ref}>}`), wires the new element when React renders another, and undoes it on unmount; under StrictMode it
 * attaches, undoes and attaches again, which every behaviour's disposer allows. Pass the attach function a part
 * exports (`split`, `tree`), or its `behavior` export: each behaviour whose selector the element matches is wired,
 * and a warning names an element none matches, once. The element should be the part's root, as `enhance()` would find
 * it.
 *
 * List `deps` to wire again when they change, as markup the behaviour reads only at attach.
 */
export function useBehavior(
  ref: RefObject<HTMLElement | null>,
  behavior: BehaviorInput,
  deps: DependencyList = [],
): void {
  const latest = useLatest(behavior);
  const wired = useRef<{ element: HTMLElement | null; deps: DependencyList; undo: Disposer | null }>({
    element: null,
    deps,
    undo: null,
  });
  // After every commit: a ref fills or changes without a render of its own, so this looks, and wires again only when
  // the element or a dependency changed.
  useEffect(() => {
    const now = wired.current;
    const element = ref.current;
    if (element === now.element && sameDeps(deps, now.deps)) return;
    const undo = now.undo;
    now.undo = null;
    now.element = element;
    now.deps = deps;
    undo?.();
    if (!element) return;
    const attaches = attachesFor(latest.current, element);
    if (attaches.length === 0 && !unmatched.has(element)) {
      unmatched.add(element);
      console.warn(`Crumza: useBehavior found no behaviour for <${element.localName} class="${element.className}">.`);
    }
    // As enhance() does: one behaviour that throws as it attaches or undoes is reported, and the others carry on.
    const disposers: Disposer[] = [];
    for (const attach of attaches) {
      try {
        disposers.push(attach(element));
      } catch (error) {
        console.error(error);
      }
    }
    now.undo = () => {
      for (const dispose of disposers.reverse()) {
        try {
          dispose();
        } catch (error) {
          console.error(error);
        }
      }
    };
  });
  useEffect(
    () => () => {
      const now = wired.current;
      const undo = now.undo;
      now.undo = null;
      now.element = null;
      undo?.();
    },
    [],
  );
}

/**
 * Runs `reset` after the form a control belongs to is reset: its own `form`, which may be named with form="" (none
 * when that form does not exist), or for an element that is not a form control, the form around it. A form reset
 * puts native values back on its own, with no change event, so a tick later this brings back a value the component
 * keeps, then renders again so React puts its own values back on the controls.
 */
export function useFormReset(control: RefObject<Element | null>, reset: () => void): void {
  const [, redraw] = useReducer((count: number) => count + 1, 0);
  const latest = useLatest(reset);
  useEffect(() => {
    const element = control.current;
    if (!element) return;
    // A form control knows its form, even one it names with form="", and has none when that form does not exist;
    // anything else looks for the form around it.
    const form = 'form' in element ? element.form : element.closest('form');
    if (!(form instanceof HTMLFormElement)) return;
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
