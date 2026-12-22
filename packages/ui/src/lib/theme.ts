import { inBrowser, type RevealOptions, reveal } from './motion/index.ts';

export type Mode = 'light' | 'dark';
export type Corners = 'rounded' | 'squircle' | 'sharp';

const MODE_KEY = 'cz-mode';
const CORNERS_KEY = 'cz-corners';

/** Keeps a choice for the next visit, or forgets it with null. */
const remember = (key: string, value: string | null): void => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Private windows and blocked storage: the choice simply is not remembered.
  }
};

/** The page's mode: the one set on the root, or the system's. */
export function currentMode(): Mode {
  if (!inBrowser) return 'light';
  const set = document.documentElement.dataset.mode;
  if (set === 'light' || set === 'dark') return set;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Switches the page's mode, revealed from (x, y) or at once with `instant`, and remembers it. `'system'` forgets the
 * choice instead, so the page follows the system again. Theme toggles follow the page's mode by themselves.
 */
export function setMode(mode: Mode | 'system', options?: RevealOptions): Promise<void> {
  remember(MODE_KEY, mode === 'system' ? null : mode);
  return reveal(() => {
    const { dataset } = document.documentElement;
    if (mode === 'system') delete dataset.mode;
    else dataset.mode = mode;
  }, options);
}

/** Switches the page's corners; every radius morphs to its new size. Remembered for next time. */
export function setCorners(corners: Corners): void {
  const root = document.documentElement;
  remember(CORNERS_KEY, corners);
  root.dataset.czMorph = '';
  root.dataset.czCorners = corners;
  window.setTimeout(() => delete root.dataset.czMorph, 600);
}

/**
 * The inline script for the document head: it sets the remembered mode and corners before the first paint, so the
 * page never flashes the wrong theme.
 */
export const themeScript: string = `try{var d=document.documentElement,m=localStorage.getItem('${MODE_KEY}'),c=localStorage.getItem('${CORNERS_KEY}');if(m)d.dataset.mode=m;if(c)d.dataset.czCorners=c}catch(e){}`;
