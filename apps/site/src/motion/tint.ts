import { hexToLinear, linearToHex, linearToOklch, mixOklab, oklchToLinear } from '../crumza/lib/brand/color';

/** A brand colour as both modes use it: the light primary and the dark one. */
export interface Tint {
  readonly light: string;
  readonly dark: string;
}

export const PLAIN: Tint = { light: '#171717', dark: '#fafafa' };
export const CORAL = '#ff7b50';
export const OCEAN = '#2a78d6';

/** A colour's tint: dark mode lifts it, as the brand recipe does, so it reads on dark paper. */
export function tintOf(hex: string): Tint {
  const color = linearToOklch(hexToLinear(hex));
  return { light: hex, dark: linearToHex(oklchToLinear({ ...color, l: Math.max(color.l, 0.8) })) };
}

/** The page's own tint: plain, or the look the visitor picked in the bar. */
export function pageTint(): Tint {
  const primary = getComputedStyle(document.documentElement).getPropertyValue('--cz-brand-primary').trim();
  return /^#[0-9a-f]{6}$/i.test(primary) && primary.toLowerCase() !== PLAIN.light ? tintOf(primary) : PLAIN;
}

const mix = (a: string, b: string, t: number): string => linearToHex(mixOklab(hexToLinear(a), hexToLinear(b), t));

/**
 * Brands `element` part of the way from one tint to another. At nothing it lets go, so the element takes the page's
 * own brand again, whatever that has become.
 */
export function tint(element: HTMLElement, from: Tint, to: Tint, t: number): void {
  if (t <= 0.001) {
    element.style.removeProperty('--cz-brand-primary');
    element.style.removeProperty('--cz-brand-primary-dark');
    return;
  }
  element.style.setProperty('--cz-brand-primary', mix(from.light, to.light, Math.min(1, t)));
  element.style.setProperty('--cz-brand-primary-dark', mix(from.dark, to.dark, Math.min(1, t)));
}
