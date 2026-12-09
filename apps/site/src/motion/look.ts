import { reveal } from '../crumza/lib/motion/reveal';

const LOOK = 'crumza-look';
const CORNERS = 'cz-corners';
const FOLLOW = [
  '--cz-brand-paper',
  '--cz-brand-ink',
  '--cz-brand-primary-dark',
  '--cz-brand-paper-dark',
  '--cz-brand-ink-dark',
];

const save = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage may be blocked; the choice still holds for this page.
  }
};
const saved = (key: string, fallback: string): string => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};

/**
 * The look of the whole site, from the bar: plain black and white or one brand colour, and round, squircle or sharp
 * corners. Wide screens show the swatches and the corners in the bar; narrow ones fold them into the look menu. A new
 * look spreads from where it was picked as a circle, the way Crumza's theme toggle does, and follows the visitor to
 * every page.
 */
export function look(): void {
  const root = document.documentElement;
  const button = document.querySelector<HTMLElement>('[data-look-button]');
  const name = button?.querySelector<HTMLElement>('[data-look-name]');
  const menu = document.getElementById('site-look');
  const looks = [...document.querySelectorAll<HTMLElement>('[data-look]')];
  const corners = [...document.querySelectorAll<HTMLElement>('[data-corners]')];
  const hexOf = (key: string): string | undefined =>
    looks
      .find((item) => item.dataset.look === key)
      ?.querySelector<HTMLElement>('.site-look-swatch')
      ?.style.getPropertyValue('--swatch');

  // Every control that shows a choice shows the current one: pressed in the bar, named on the menu's button.
  const show = (look: string, corner: string): void => {
    for (const item of looks)
      if (item.hasAttribute('aria-pressed')) item.setAttribute('aria-pressed', String(item.dataset.look === look));
    for (const item of corners) {
      if (item.hasAttribute('aria-pressed')) item.setAttribute('aria-pressed', String(item.dataset.corners === corner));
    }
    const label = looks.find((item) => item.dataset.look === look && !item.hasAttribute('aria-pressed'));
    if (name) name.textContent = label?.textContent?.trim() || 'Plain';
    button?.querySelector<HTMLElement>('.site-look-swatch')?.style.setProperty('--swatch', hexOf(look) ?? '#171717');
  };
  const applyLook = (key: string): void => {
    const hex = hexOf(key);
    if (key === 'plain' || !hex) {
      root.style.removeProperty('--cz-brand-primary');
      for (const property of FOLLOW) root.style.removeProperty(property);
    } else {
      root.style.setProperty('--cz-brand-primary', hex);
      for (const property of FOLLOW) root.style.setProperty(property, 'initial');
    }
  };
  let look = saved(LOOK, 'plain');
  let corner = root.dataset.czCorners ?? saved(CORNERS, 'squircle');
  show(look, corner);

  const from = (element: HTMLElement): { x: number; y: number } => {
    const rect = element.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  };
  for (const item of looks) {
    item.addEventListener('click', () => {
      const key = item.dataset.look ?? 'plain';
      if (menu?.matches(':popover-open')) menu.hidePopover();
      if (key === look) return;
      look = key;
      save(LOOK, key);
      show(look, corner);
      void reveal(() => applyLook(key), from(item.closest('.cz-menu') ? (button ?? item) : item));
    });
  }
  for (const item of corners) {
    item.addEventListener('click', () => {
      const key = item.dataset.corners ?? 'squircle';
      if (menu?.matches(':popover-open')) menu.hidePopover();
      if (key === corner) return;
      corner = key;
      save(CORNERS, key);
      show(look, corner);
      void reveal(
        () => {
          root.dataset.czCorners = key;
        },
        from(item.closest('.cz-menu') ? (button ?? item) : item),
      );
    });
  }
}
