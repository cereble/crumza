import { setButtonState } from '../crumza/components/button';
import { toaster } from '../crumza/components/toaster';
import { resize } from '../crumza/lib/motion/layout';
import { type Corners, setCorners } from '../crumza/lib/theme';

/** The wall's own wiring: a save that shows its progress, a toast, and the corners switch for the whole site. */
export function wall(): void {
  const save = document.querySelector<HTMLButtonElement>('[data-wall-save]');
  const label = save?.querySelector<HTMLElement>('.cz-button-label > span:last-child');
  save?.addEventListener('click', () => {
    if (save.dataset.state || !label) return;
    setButtonState(save, 'busy');
    window.setTimeout(() => {
      void resize(save, () => {
        setButtonState(save, 'done');
        label.textContent = 'Saved';
      });
      window.setTimeout(() => {
        void resize(save, () => {
          setButtonState(save, null);
          label.textContent = 'Save changes';
        });
      }, 1600);
    }, 900);
  });

  const list = document.querySelector<HTMLElement>('.cz-toaster');
  const toasts = list ? toaster(list) : null;
  let count = 0;
  document.querySelector('[data-wall-toast]')?.addEventListener('click', () => {
    count += 1;
    toasts?.add(count === 1 ? 'Changes saved' : `Changes saved, ${count} times now`, { action: 'Undo' });
  });

  const corners = document.documentElement.dataset.czCorners;
  for (const input of document.querySelectorAll<HTMLInputElement>('input[name="corners"]')) {
    if (corners) input.checked = input.value === corners;
    input.addEventListener('change', () => setCorners(input.value as Corners));
  }

  // The upload bar fills on a spring the first time it is seen.
  const progress = document.querySelector<HTMLElement>('[data-wall-progress]');
  if (progress) {
    progress.style.setProperty('--cz-value', '0');
    new IntersectionObserver((entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      progress.style.setProperty('--cz-value', '0.64');
    }).observe(progress);
  }
}
