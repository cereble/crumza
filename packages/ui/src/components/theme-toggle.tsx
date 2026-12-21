'use client';

import {
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from 'react';
import { cx, useMergedRef } from '../lib/react.ts';
import { currentMode, setMode } from '../lib/theme.ts';

export interface ThemeToggleProps extends Omit<ComponentProps<'button'>, 'aria-label'> {
  /** The toggle's name, in the page's language, such as Dark mode. Pressed means dark. */
  readonly 'aria-label': string;
  /** Dark when pressed, when the parent keeps it; the page's mode follows it. Left out, it reads the page's mode. */
  readonly pressed?: boolean;
  /** Called with the new state when the toggle is pressed. */
  readonly onPressedChange?: (pressed: boolean) => void;
  /** The new theme spreads from the toggle as a soft circle; off, it lands at once. Default: true. */
  readonly reveal?: boolean;
}

/** Follows the page's mode: the root's data-mode, or the system's mode when none is set. */
function watchMode(change: () => void): () => void {
  const observer = new MutationObserver(change);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });
  const system = matchMedia('(prefers-color-scheme: dark)');
  system.addEventListener('change', change);
  return () => {
    observer.disconnect();
    system.removeEventListener('change', change);
  };
}
const pageIsDark = (): boolean => currentMode() === 'dark';
// The server cannot see the page's mode; the first render after hydration corrects it.
const serverIsDark = (): boolean => false;

/** Switches the page's mode; with reveal, the new theme spreads from the toggle's centre, and without it lands at once. */
function switchMode(toggle: Element | null, dark: boolean, reveal: boolean): void {
  const mode = dark ? 'dark' : 'light';
  if (!(reveal && toggle)) {
    void setMode(mode, { instant: !reveal });
    return;
  }
  const rect = toggle.getBoundingClientRect();
  void setMode(mode, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
}

/** Staggers a ray or a star after the ones before it. */
const nth = (index: number): CSSProperties => ({ '--cz-index': index }) as CSSProperties;

/**
 * Switches light and dark. The sun folds its rays in one after another and grows into a moon as a shadow slides
 * across it, then two stars pop out; going back, the rays burst out again. Every toggle on the page follows the mode,
 * and the icon reads it from the page, so it is right from the first paint.
 */
export function ThemeToggle({
  pressed,
  onPressedChange,
  reveal = true,
  className,
  onClick,
  ref,
  ...props
}: ThemeToggleProps) {
  const own = useRef<HTMLButtonElement>(null);
  const merged = useMergedRef(own, ref);
  const page = useSyncExternalStore(watchMode, pageIsDark, serverIsDark);
  const dark = pressed ?? page;

  // A parent that keeps the state switches the page through it.
  useLayoutEffect(() => {
    if (pressed !== undefined && pressed !== pageIsDark()) switchMode(own.current, pressed, reveal);
  }, [pressed, reveal]);

  const press = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const next = !dark;
    // Left to itself, the toggle switches the page; a parent that keeps the state answers through `pressed`.
    if (pressed === undefined) switchMode(event.currentTarget, next, reveal);
    onPressedChange?.(next);
  };

  return (
    <button
      type="button"
      data-variant="ghost"
      data-tone="neutral"
      data-icon=""
      {...props}
      ref={merged}
      className={cx('cz-button', 'cz-theme-toggle', className)}
      aria-pressed={dark}
      onClick={press}
    >
      <span className="cz-theme-icon" aria-hidden="true">
        <svg className="cz-theme-rays" viewBox="0 0 24 24" aria-hidden="true">
          <line x1="12" y1="4.5" x2="12" y2="2.2" style={nth(0)} />
          <line x1="17.3" y1="6.7" x2="18.93" y2="5.07" style={nth(1)} />
          <line x1="19.5" y1="12" x2="21.8" y2="12" style={nth(2)} />
          <line x1="17.3" y1="17.3" x2="18.93" y2="18.93" style={nth(3)} />
          <line x1="12" y1="19.5" x2="12" y2="21.8" style={nth(4)} />
          <line x1="6.7" y1="17.3" x2="5.07" y2="18.93" style={nth(5)} />
          <line x1="4.5" y1="12" x2="2.2" y2="12" style={nth(6)} />
          <line x1="6.7" y1="6.7" x2="5.07" y2="5.07" style={nth(7)} />
        </svg>
        <span className="cz-theme-core" />
        <svg className="cz-theme-stars" viewBox="0 0 24 24" aria-hidden="true">
          <path style={nth(0)} d="M19.4 2.6Q19.4 4.6 21.4 4.6Q19.4 4.6 19.4 6.6Q19.4 4.6 17.4 4.6Q19.4 4.6 19.4 2.6Z" />
          <path
            style={nth(1)}
            d="M21.6 8.8Q21.6 10.2 23 10.2Q21.6 10.2 21.6 11.6Q21.6 10.2 20.2 10.2Q21.6 10.2 21.6 8.8Z"
          />
        </svg>
      </span>
    </button>
  );
}
