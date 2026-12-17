import { palette } from '../appearance';
import { byKeyboard, calm, reveal } from '../crumza/lib/motion';
import { type Corners, setCorners } from '../crumza/lib/theme';
import { choices as choiceStrip } from './choices';

function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Session only. */
  }
}

/** The header and playground edit the same preferences. Run before enhance so the plates start in place. */
export function look(): void {
  const root = document.documentElement;
  const choices = new Map<string, string>(palette);
  const swatches = [...document.querySelectorAll<HTMLElement>('.appearance .swatches')];
  const plates = swatches.map((strip) =>
    choiceStrip(strip, (key) => {
      if (root.dataset.lookName === key) return;
      const box = strip.querySelector(`button[value="${key}"]`)?.getBoundingClientRect();
      if (!box) return;
      void reveal(() => apply(key), {
        x: box.left + box.width / 2,
        y: box.top + box.height / 2,
        instant: byKeyboard(),
      });
    }),
  );
  let initial = true;
  const custom = document.querySelectorAll<HTMLInputElement>('[data-custom]');
  const corners = document.querySelectorAll<HTMLInputElement>('[data-corner]');
  const reduce = document.querySelector<HTMLInputElement>('[data-less-motion]');
  const media = matchMedia('(prefers-reduced-motion: reduce)');

  const sync = (): void => {
    const name = root.dataset.lookName ?? 'cobalt';
    const hex = choices.get(name) ?? name;
    for (const select of plates) select(name, initial);
    initial = false;
    for (const picker of custom) if (picker.value !== hex) picker.value = hex;
    for (const field of corners) {
      const checked = field.value === root.dataset.czCorners;
      if (checked === field.checked) continue;
      field.checked = checked;
      if (checked) field.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (reduce) {
      reduce.checked = calm();
      reduce.disabled = media.matches;
    }
    const code = document.querySelector<HTMLElement>('[data-theme-code] code');
    if (code) {
      code.textContent = name === 'plain' ? 'npx crumza init --brand plain' : `npx crumza init --brand "${hex}"`;
      code.closest('button')?.setAttribute('aria-label', `Copy ${code.textContent}`);
    }
  };
  const apply = (key: string): void => {
    root.dataset.lookName = key;
    root.style.setProperty('--cz-brand-primary', choices.get(key) ?? key);
    save('crumza-look', key);
    sync();
  };
  sync();
  media.addEventListener('change', sync);
  for (const input of custom) input.addEventListener('input', () => apply(input.value));
  for (const input of corners)
    input.addEventListener('change', () => {
      if (!input.checked || input.value === root.dataset.czCorners) return;
      if (calm() || byKeyboard()) {
        root.dataset.czCorners = input.value;
        save('cz-corners', input.value);
      } else setCorners(input.value as Corners);
      sync();
    });
  reduce?.addEventListener('change', () => {
    if (reduce.checked) root.dataset.motion = 'reduce';
    else delete root.dataset.motion;
    save('crumza-motion', root.dataset.motion ?? '');
  });
}
