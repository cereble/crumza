import type { Tracker } from './dom.ts';
import { cancelAnimations } from './motion/animate.ts';
import { collapse, expand } from './motion/layout.ts';

/** Opens and shuts `details` elements on a spring; see `folder()`. */
export interface Folder {
  /** Whether a section is open and not on its way shut. */
  shown(section: HTMLDetailsElement): boolean;
  /** Opens a section, or takes back its closing from where that got to. */
  open(section: HTMLDetailsElement): void;
  /** Shuts a section, or takes back its opening. */
  shut(section: HTMLDetailsElement): void;
}

// Counts each section's motions, so one that was taken back does nothing when it ends.
const runs = new WeakMap<HTMLDetailsElement, number>();
const begin = (section: HTMLDetailsElement): number => {
  const run = (runs.get(section) ?? 0) + 1;
  runs.set(section, run);
  return run;
};

/**
 * Folds the `details` elements a part is made of, such as an accordion's items: `bodyOf` finds what slides. A section
 * carries `data-opening` while it opens, and for `linger` milliseconds more while its rows arrive in turn. It carries
 * `data-closing` while it closes, and stays `open` until it has. A press during either takes it back, so none is lost.
 * The marks go through `t`, so they leave with the behaviour.
 */
export function folder(
  t: Tracker,
  bodyOf: (section: HTMLDetailsElement) => HTMLElement | null,
  { linger = 0 }: { readonly linger?: number } = {},
): Folder {
  const opening = async (section: HTMLDetailsElement): Promise<void> => {
    const run = begin(section);
    section.open = true;
    t.attr(section, 'data-closing', null);
    t.attr(section, 'data-opening', '');
    const body = bodyOf(section);
    if (body) await expand(body);
    if (linger > 0) await new Promise((resolve) => window.setTimeout(resolve, linger));
    if (runs.get(section) === run) t.attr(section, 'data-opening', null);
  };
  const closing = async (section: HTMLDetailsElement): Promise<void> => {
    const run = begin(section);
    t.attr(section, 'data-opening', null);
    t.attr(section, 'data-closing', '');
    const body = bodyOf(section);
    if (body) await collapse(body);
    if (runs.get(section) !== run) return;
    section.open = false;
    if (body) {
      cancelAnimations(body);
      body.style.removeProperty('overflow');
    }
    t.attr(section, 'data-closing', null);
  };
  return {
    shown: (section) => section.open && !section.hasAttribute('data-closing'),
    open: (section) => void opening(section),
    shut: (section) => void closing(section),
  };
}
