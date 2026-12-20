// The React helpers in small trees of their own, bundled with the app's React by hooks.spec.ts. Each case mounts,
// acts and reports what it saw.
import { StrictMode, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { useBehavior, useControllable, useFormReset, useMergedRef } from '../../../packages/ui/src/lib/react.ts';

// Two frames, by which React has run the effects of what it committed and the renders those set off.
const tick = (): Promise<void> =>
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

function mount(node: React.ReactNode): { box: HTMLElement; errors: string[]; done: () => void } {
  const box = document.createElement('div');
  document.body.append(box);
  const errors: string[] = [];
  const root = createRoot(box, {
    onUncaughtError: (error) => errors.push(String(error instanceof Error ? error.message : error)),
    onRecoverableError: (error) => errors.push(String(error instanceof Error ? error.message : error)),
  });
  flushSync(() => root.render(node));
  return {
    box,
    errors,
    done: () => {
      root.unmount();
      box.remove();
    },
  };
}

/** Collects console warnings while `run` runs. */
async function warnings(run: () => Promise<void>): Promise<string[]> {
  const seen: string[] = [];
  const warn = console.warn;
  console.warn = (...args: unknown[]) => seen.push(args.map(String).join(' '));
  try {
    await run();
  } finally {
    console.warn = warn;
  }
  return seen;
}

/** A part whose one behaviour asks for another class than the element has. */
function SelectorPart({ log }: { readonly log: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useBehavior(ref, {
    selector: '.cz-split',
    attach: () => {
      log.push('attach');
      return () => log.push('undo');
    },
  });
  return <div ref={ref} className="cz-other" />;
}

const cases = {
  // A callback ref made inline in the component that merges it, as React's own inline refs are.
  async mergedRefInline() {
    const calls: string[] = [];
    let renders = 0;
    let bump = (): void => {};
    function Box() {
      const [count, setCount] = useState(0);
      bump = () => setCount((n) => n + 1);
      renders += 1;
      const own = useRef<HTMLDivElement>(null);
      const ref = useMergedRef(own, (node: HTMLDivElement | null) => {
        calls.push(node ? 'node' : 'null');
      });
      return <div ref={ref} data-count={count} />;
    }
    const tree = mount(<Box />);
    const mounted = renders;
    flushSync(() => bump());
    await tick();
    const result = { rendersOnUpdate: renders - mounted, calls: [...calls], errors: tree.errors };
    tree.done();
    return result;
  },

  // Two calls of the setter in one event: the second sees the first.
  async controllableTwoSets() {
    const changes: boolean[] = [];
    function Toggle() {
      const [open, setOpen] = useControllable<boolean>(undefined, false, (value) => changes.push(value));
      return (
        <button
          type="button"
          data-open={String(open)}
          onClick={() => {
            setOpen(true);
            setOpen(false);
          }}
        />
      );
    }
    const tree = mount(<Toggle />);
    const button = tree.box.querySelector('button') as HTMLButtonElement;
    flushSync(() => button.click());
    await tick();
    const result = { open: button.dataset.open, changes };
    tree.done();
    return result;
  },

  // Controlled, the same value twice in one event is one change.
  async controllableSameTwice() {
    const changes: string[] = [];
    function Field() {
      const [value, setValue] = useState('a');
      const [shown, set] = useControllable<string>(value, 'z', (next) => {
        changes.push(next);
        setValue(next);
      });
      return (
        <button
          type="button"
          data-value={shown}
          onClick={() => {
            set('b');
            set('b');
          }}
        />
      );
    }
    const tree = mount(<Field />);
    const button = tree.box.querySelector('button') as HTMLButtonElement;
    flushSync(() => button.click());
    await tick();
    const result = { value: button.dataset.value, changes };
    tree.done();
    return result;
  },

  // A parent that keeps the value says no once without rendering again: its next ask still reaches it.
  async controllableRefusedOnce() {
    const asked: boolean[] = [];
    let refuse = true;
    let press = (): void => {};
    function Gate() {
      const [open, setOpen] = useState(true);
      const [shown, set] = useControllable<boolean>(open, false, (next) => {
        asked.push(next);
        if (refuse) {
          refuse = false;
          return;
        }
        setOpen(next);
      });
      press = () => set(false);
      return <output data-open={String(shown)} />;
    }
    const tree = mount(<Gate />);
    press();
    await tick();
    press();
    await tick();
    const result = { asked, open: tree.box.querySelector('output')?.dataset.open };
    tree.done();
    return result;
  },

  // A parent that keeps the value and never changes it is asked once for each event, however often the event asks.
  async controllableOncePerEvent() {
    const asked: boolean[] = [];
    function Gate() {
      const [, set] = useControllable<boolean>(true, false, (next) => asked.push(next));
      return (
        <button
          type="button"
          onClick={() => {
            set(false);
            set(false);
          }}
        />
      );
    }
    const tree = mount(<Gate />);
    const button = tree.box.querySelector('button') as HTMLButtonElement;
    button.click();
    await tick();
    button.click();
    await tick();
    tree.done();
    return { asked };
  },

  // An element that renders after mount is wired, wired again when it is replaced, and undone on unmount.
  async behaviorLateElement() {
    const log: string[] = [];
    let set = (_: number): void => {};
    function Late() {
      const [step, setStep] = useState(0);
      set = setStep;
      const ref = useRef<HTMLDivElement>(null);
      useBehavior(ref, (element) => {
        log.push(`attach ${element.id}`);
        return () => log.push(`undo ${element.id}`);
      });
      return step === 0 ? <p>Loading</p> : <div ref={ref} key={step} id={`late-${step}`} />;
    }
    const tree = mount(
      <StrictMode>
        <Late />
      </StrictMode>,
    );
    await tick();
    flushSync(() => set(1));
    await tick();
    const shown = [...log];
    flushSync(() => set(2));
    await tick();
    const replaced = log.slice(shown.length);
    tree.done();
    return { shown, replaced, unmounted: log.at(-1) };
  },

  // A single behaviour with a selector wires only an element it matches, and says so once.
  async behaviorSelector() {
    const log: string[] = [];
    let tree: ReturnType<typeof mount> | undefined;
    const said = await warnings(async () => {
      tree = mount(
        <StrictMode>
          <SelectorPart log={log} />
        </StrictMode>,
      );
      await tick();
    });
    tree?.done();
    return { log, warnings: said.filter((line) => line.includes('found no behaviour')).length };
  },

  // Of two behaviours on one element, the first throws as it attaches: it is reported, the second still wires, the
  // tree stays mounted, and unmounting undoes the second.
  async behaviorThrows() {
    const log: string[] = [];
    const reported: string[] = [];
    const error = console.error;
    console.error = (...args: unknown[]) =>
      reported.push(args.map((arg) => (arg instanceof Error ? arg.message : String(arg))).join(' '));
    let tree: ReturnType<typeof mount> | undefined;
    try {
      function Part() {
        const ref = useRef<HTMLDivElement>(null);
        useBehavior(ref, [
          {
            attach: () => {
              throw new Error('broken behaviour');
            },
          },
          {
            attach: () => {
              log.push('attach');
              return () => log.push('undo');
            },
          },
        ]);
        return <div ref={ref} id="two-behaviours" />;
      }
      tree = mount(<Part />);
      await tick();
    } finally {
      console.error = error;
    }
    const mounted = tree?.box.querySelector('#two-behaviours') !== null;
    tree?.done();
    return { log, reported, mounted, errors: tree?.errors ?? [] };
  },

  // A control that names a form that does not exist has no form, whatever form it sits in.
  async formResetMissingForm() {
    let resets = 0;
    function Control() {
      const ref = useRef<HTMLInputElement>(null);
      useFormReset(ref, () => {
        resets += 1;
      });
      return <input ref={ref} form="missing-form" defaultValue="typed" aria-label="Name" />;
    }
    const tree = mount(
      <form id="around">
        <Control />
      </form>,
    );
    await tick();
    (tree.box.querySelector('#around') as HTMLFormElement).reset();
    await tick();
    tree.done();
    return { resets };
  },
};

Object.assign(window, { reactCases: cases });
