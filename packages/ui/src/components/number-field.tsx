'use client';

import {
  type ComponentProps,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { roll, shake } from '../lib/motion/effects.ts';
import { calm } from '../lib/motion/env.ts';
import { useControllable, useFormReset, useLatest, useMergedRef } from '../lib/react.ts';

const decimals = (step: number): number => (String(step).split('.')[1] ?? '').length;

const toNumber = (text: string, fallback: number): number => {
  const parsed = Number.parseFloat(text);
  return Number.isFinite(parsed) ? parsed : fallback;
};

/** The words a number field says, in the page's language: the names of its steppers. */
export interface NumberFieldLabels {
  /** The step down's name, such as "Decrease" or "Fewer seats". */
  readonly decrease: string;
  /** The step up's name, such as "Increase" or "More seats". */
  readonly increase: string;
}

export interface NumberFieldProps
  extends Omit<ComponentProps<'input'>, 'type' | 'min' | 'max' | 'step' | 'value' | 'defaultValue' | 'onChange'> {
  /** The lowest value. Default: none. */
  readonly min?: number;
  /** The highest value. Default: none. */
  readonly max?: number;
  /** How far one step goes; the value shows as many decimals as the step has. Default: 1. */
  readonly step?: number;
  /** The value, when the parent keeps it. */
  readonly value?: number;
  /** The value at first, when the field keeps its own. Default: 0, or the nearer limit when 0 is out of range. */
  readonly defaultValue?: number;
  /** Called with each new number. An emptied field calls nothing until a number is typed or stepped to. */
  readonly onValueChange?: (value: number) => void;
  /** The names of the steppers, in the page's language. */
  readonly labels: NumberFieldLabels;
  /** Keeps the value: the arrow keys do nothing and both steppers rest. Default: false. */
  readonly readOnly?: boolean;
}

/** What is being typed, and the value it was typed over, so a new value from outside shows instead. */
interface Draft {
  readonly text: string;
  readonly over: number;
}

/**
 * A number field steps a number. Holding a stepper repeats, faster the longer it is held; the arrow keys step and
 * Shift steps by ten. The value rolls to the next number; at a limit the field shakes and that stepper rests. A typed
 * value out of range is pulled back in when the field is left; an emptied field stays empty, so a required one holds
 * its form back. A read-only field keeps its value. Every other prop goes to the input.
 */
export function NumberField({
  min,
  max,
  step = 1,
  value,
  defaultValue,
  onValueChange,
  labels,
  disabled,
  readOnly,
  inputMode,
  ref,
  onKeyDown,
  onBlur,
  ...props
}: NumberFieldProps) {
  const low = min ?? Number.NEGATIVE_INFINITY;
  const high = max ?? Number.POSITIVE_INFINITY;
  const places = decimals(step);
  const clamp = (next: number): number => Math.min(high, Math.max(low, next));
  // A value that rounds to zero is written as zero, never -0, and the parent never hears -0.
  const format = (next: number): string => {
    const text = next.toFixed(places);
    return Number(text) === 0 ? text.replace('-', '') : text;
  };
  const tidy = (next: number): number => (next === 0 ? 0 : next);
  const fallback = defaultValue ?? clamp(0);
  const [current, select] = useControllable(value, fallback, onValueChange);
  // What is being typed stays as typed until the field is left, while the value is the one it was typed over; the
  // rest of the time, and once the value changes from outside, the field shows the value.
  const [draft, setDraft] = useState<Draft | null>(null);
  const text = draft && Object.is(draft.over, current) ? draft.text : format(current);
  const shown = toNumber(text, 0);
  const locked = disabled === true || readOnly === true;
  const own = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(own, ref);
  const root = useRef<HTMLDivElement>(null);

  // The rolling digits stand in for the field's own text, which stays hidden while they are there.
  const [rolling, setRolling] = useState(false);
  const digits = useRef<HTMLSpanElement>(null);
  const pending = useRef<{ readonly from: string; readonly to: string } | null>(null);
  const settle = useRef(0);
  const repeat = useRef(0);

  // Steps the value and says so with true; at a limit the field shakes instead. A read-only field does not move.
  const nudge = (direction: 1 | -1, times = 1): boolean => {
    if (locked) return false;
    const next = clamp(Number((shown + direction * step * times).toFixed(places)));
    const field = root.current;
    if (next === shown) {
      if (field) void shake(field);
      return false;
    }
    if (field && !calm(field)) {
      pending.current = { from: text, to: format(next) };
      setRolling(true);
      window.clearTimeout(settle.current);
      settle.current = window.setTimeout(() => setRolling(false), 420);
    }
    setDraft(null);
    select(tidy(next));
    return true;
  };
  // A held stepper repeats, faster the longer it is held, until it reaches a limit.
  const latest = useLatest(nudge);
  const stop = (): void => window.clearTimeout(repeat.current);
  const hold = (direction: 1 | -1, wait: number): void => {
    repeat.current = window.setTimeout(() => {
      if (latest.current(direction)) hold(direction, Math.max(35, wait * 0.8));
    }, wait);
  };
  const press = (event: PointerEvent<HTMLButtonElement>, direction: 1 | -1): void => {
    if (event.button !== 0) return;
    // The steppers leave focus where it was.
    event.preventDefault();
    // A finger is held by the stepper it pressed; let go, sliding off the stepper stops the repeat as a pointer does.
    const button = event.currentTarget;
    if (event.pointerType === 'touch' && button.hasPointerCapture(event.pointerId)) {
      button.releasePointerCapture(event.pointerId);
    }
    stop();
    nudge(direction);
    hold(direction, 400);
  };
  // A click with no press behind it comes from assistive technology.
  const click = (event: MouseEvent<HTMLButtonElement>, direction: 1 | -1): void => {
    if (event.detail === 0) nudge(direction);
  };

  // New digits start from the old text; while they show, each step rolls them on.
  useLayoutEffect(() => {
    const span = digits.current;
    const next = pending.current;
    if (!span || !next) return;
    pending.current = null;
    if (span.dataset.value === undefined) span.textContent = next.from;
    void roll(span, next.to);
  });
  useEffect(
    () => () => {
      window.clearTimeout(repeat.current);
      window.clearTimeout(settle.current);
    },
    [],
  );

  // A form reset puts the input back without an input event. Once it is done, a value the field keeps goes back to
  // its default, and anything half typed goes too.
  const restore = useLatest((): void => {
    setDraft(null);
    if (value === undefined) select(fallback);
  });
  useFormReset(own, () => restore.current());

  return (
    <div ref={root} className="cz-number" data-rolling={rolling ? '' : undefined}>
      <button
        className="cz-number-step"
        type="button"
        data-step="down"
        tabIndex={-1}
        aria-label={labels.decrease}
        disabled={locked || shown <= low}
        onPointerDown={(event) => press(event, -1)}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onClick={(event) => click(event, -1)}
      >
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <input
        {...props}
        ref={merged}
        type="number"
        inputMode={inputMode ?? (places > 0 ? 'decimal' : 'numeric')}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        readOnly={readOnly}
        value={text}
        onChange={(event) => {
          const typed = event.target.value;
          const parsed = Number.parseFloat(typed);
          const over = Number.isFinite(parsed) ? parsed : current;
          setDraft({ text: typed, over });
          if (Number.isFinite(parsed)) select(tidy(parsed));
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
          event.preventDefault();
          nudge(event.key === 'ArrowUp' ? 1 : -1, event.shiftKey ? 10 : 1);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          // A typed value out of range is pulled back in on leaving, and the parent hears it like any other change. An
          // empty field stays empty: it has no number to pull in, and a required one must be able to say so.
          if (text === '') return;
          setDraft(null);
          select(tidy(Number(format(clamp(shown)))));
        }}
      />
      <button
        className="cz-number-step"
        type="button"
        data-step="up"
        tabIndex={-1}
        aria-label={labels.increase}
        disabled={locked || shown >= high}
        onPointerDown={(event) => press(event, 1)}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onClick={(event) => click(event, 1)}
      >
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      {rolling ? <span ref={digits} className="cz-number-roll" aria-hidden="true" /> : null}
    </div>
  );
}
