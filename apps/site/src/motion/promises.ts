import { defineBrand } from '../crumza/lib/brand/brand';
import { contrast } from '../crumza/lib/brand/color';
import { roll } from '../crumza/lib/motion/effects';
import { currentMode } from '../crumza/lib/theme';
import { BRAND_EVENT, brandNow } from './brand';

type Pairing = (brand: ReturnType<typeof defineBrand>, mode: 'light' | 'dark') => [string, string];

// The pairings each promise covers, read from the same recipe the stylesheet runs.
const PAIRINGS: Readonly<Record<string, Pairing>> = {
  soft: (b, m) => [b.colors.primary[m][10] ?? '', b.colors.primary[m][2] ?? ''],
  strong: (b, m) => [b.colors.primary[m][11] ?? '', b.colors.primary[m][1] ?? ''],
  label: (b, m) => [b.colors.primary.on[m], b.colors.primary[m][8] ?? ''],
  line: (b, m) => [b.colors.primary[m][7] ?? '', b.colors.neutral[m][0] ?? ''],
};

/** The live contrast of each promised pairing for the page's colour and mode, rolling to each new value. */
export function promises(): void {
  const cards = [...document.querySelectorAll<HTMLElement>('[data-promise]')];
  if (cards.length === 0) return;
  let frame = 0;
  const measure = (settled: boolean): void => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const hex = brandNow();
      if (!hex.startsWith('#')) return;
      const brand = defineBrand({ primary: hex });
      const mode = currentMode();
      for (const card of cards) {
        const pairing = PAIRINGS[card.dataset.promise ?? ''];
        const number = card.querySelector<HTMLElement>('.promise-number');
        if (!pairing || !number) continue;
        const [ink, ground] = pairing(brand, mode);
        const value = contrast(ink, ground).toFixed(2);
        if (settled) void roll(number, value);
        else {
          number.dataset.value = value;
          number.textContent = value;
        }
      }
    });
  };
  measure(true);
  document.documentElement.addEventListener(BRAND_EVENT, (event) =>
    measure((event as CustomEvent<{ settled: boolean }>).detail.settled),
  );
  new MutationObserver(() => measure(true)).observe(document.documentElement, { attributeFilter: ['data-mode'] });
}
