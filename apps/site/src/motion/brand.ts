import { defineBrand } from '../crumza/lib/brand/brand';
import { linearToHex, type Oklch, oklchToLinear, parseColor } from '../crumza/lib/brand/color';
import { calm } from '../crumza/lib/motion/env';
import { Spring } from '../crumza/lib/motion/spring';
import { currentMode } from '../crumza/lib/theme';

const KEY = 'crumza-brand';
const DEFAULT = '#66736c';

/** Fired on the root whenever the page's brand colour changes; `settled` once a sweep or a drag has landed. */
export interface BrandDetail {
  readonly hex: string;
  readonly settled: boolean;
}
export const BRAND_EVENT = 'site:brand';

const root = document.documentElement;
const toHex = (color: Oklch): string => linearToHex(oklchToLinear(color));

/** The way between two colours in OKLCH, round the shorter side of the hue circle. */
function between(a: Oklch, b: Oklch, t: number): Oklch {
  const turn = ((b.h - a.h + 540) % 360) - 180;
  return { l: a.l + (b.l - a.l) * t, c: a.c + (b.c - a.c) * t, h: (a.h + turn * t + 360) % 360 };
}

export const brandNow = (): string => getComputedStyle(root).getPropertyValue('--cz-brand-primary').trim() || DEFAULT;

/**
 * The dial. A preset sweeps the page there on a spring, every frame a real brand, so the whole page turns from one
 * colour to the next; the strip re-brands it as the finger moves. The choice follows the visitor around.
 */
export function brand(): void {
  const dial = document.querySelector<HTMLElement>('.dial');
  const hue = dial?.querySelector<HTMLInputElement>('.dial-hue');
  const group = dial?.querySelector<HTMLElement>('.dial-presets');
  if (!dial || !hue || !group) return;
  const presets = [...group.querySelectorAll<HTMLInputElement>('input[name="brand"]')];

  const start = brandNow().toLowerCase();
  let current = parseColor(start.startsWith('#') ? start : DEFAULT);
  let from = current;
  let to = current;
  const apply = (color: Oklch, settled: boolean): void => {
    current = color;
    const hex = toHex(color);
    root.style.setProperty('--cz-brand-primary', hex);
    hue.value = String(Math.round(color.h));
    root.dispatchEvent(new CustomEvent<BrandDetail>(BRAND_EVENT, { detail: { hex, settled } }));
    if (settled) {
      try {
        localStorage.setItem(KEY, hex);
      } catch {
        // Storage may be blocked; the colour still applies to this page.
      }
    }
  };
  // Choosing by hand, or by the strip, which chooses none: the plate follows either way.
  const choose = (chosen: HTMLInputElement | null): void => {
    for (const preset of presets) preset.checked = preset === chosen;
    group.dispatchEvent(new Event('change', { bubbles: true }));
  };

  const sweep = new Spring(0, {
    config: { stiffness: 140, damping: 22 },
    precision: 0.0005,
    onUpdate: (t) => apply(between(from, to, t), false),
    onRest: () => apply(to, true),
  });
  for (const preset of presets) {
    preset.addEventListener('change', () => {
      if (!preset.checked) return;
      from = current;
      to = parseColor(preset.value);
      if (calm()) {
        apply(to, true);
        return;
      }
      sweep.jump(0);
      sweep.to(1);
    });
  }

  // The strip keeps a lively chroma, so dragging always shows a real colour, even from a grey brand.
  const fromStrip = (settled: boolean): void => {
    sweep.stop();
    choose(null);
    apply({ l: 0.62, c: Math.max(0.13, current.c), h: Number(hue.value) }, settled);
  };
  hue.addEventListener('input', () => fromStrip(false));
  hue.addEventListener('change', () => fromStrip(true));

  // Each swatch shows its colour as the page would wear it in this mode: a dark brand is lifted for dark mode.
  const paintSwatches = (): void => {
    const mode = currentMode();
    for (const preset of presets) {
      const swatch = preset.parentElement?.querySelector<HTMLElement>('.dial-swatch');
      const shown = defineBrand({ primary: preset.value }).colors.primary[mode][8];
      if (swatch && shown) swatch.style.setProperty('--swatch', shown);
    }
  };
  paintSwatches();
  new MutationObserver(paintSwatches).observe(root, { attributeFilter: ['data-mode'] });

  hue.value = String(Math.round(current.h));
  choose(presets.find((preset) => preset.value.toLowerCase() === start) ?? null);
  tour(presets);
}

/**
 * On a first visit the page shows what it does before anyone touches it: it sweeps through three colours and back
 * to its own. Any press, key or scroll wheel stops the tour where it is. Once a session, never under reduced motion.
 */
function tour(presets: readonly HTMLInputElement[]): void {
  let seen = false;
  try {
    seen = localStorage.getItem(KEY) !== null || sessionStorage.getItem('crumza-tour') !== null;
    sessionStorage.setItem('crumza-tour', '1');
  } catch {
    seen = true;
  }
  if (seen || calm()) return;
  const named = (name: string): HTMLInputElement | undefined =>
    presets.find((preset) => preset.parentElement?.textContent?.trim() === name);
  const stops = ['Coral', 'Ocean', 'Grape', 'Mochi']
    .map(named)
    .filter((preset): preset is HTMLInputElement => preset !== undefined);
  const timers: number[] = [];
  const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
  const stop = (): void => {
    for (const timer of timers) window.clearTimeout(timer);
    for (const type of events) removeEventListener(type, stop);
  };
  for (const type of events) addEventListener(type, stop, { passive: true });
  stops.forEach((preset, i) => {
    timers.push(window.setTimeout(() => preset.click(), 1600 + i * 1500));
  });
  timers.push(window.setTimeout(stop, 1600 + stops.length * 1500));
}
