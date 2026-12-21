import { setButtonState } from '../crumza/components/button';

/** The same place in another copy of the same markup: the path of child indices from one root, followed in the other. */
function twinOf(element: Element, from: Element, to: Element): Element | null {
  const path: number[] = [];
  for (let at: Element | null = element; at && at !== from; at = at.parentElement) {
    if (!at.parentElement) return null;
    path.unshift([...at.parentElement.children].indexOf(at));
  }
  let twin: Element | undefined = to;
  for (const index of path) twin = twin?.children[index];
  return twin ?? null;
}

/**
 * The theming chapter shows one screen twice, in light and in dark. The dark copy is a mirror: what someone does on
 * the light screen happens there too, through the same components, so both always show one state in two themes.
 */
export function themeStage(): void {
  const light = document.querySelector<HTMLElement>('[data-theme-half="light"]');
  const dark = document.querySelector<HTMLElement>('[data-theme-half="dark"]');
  if (!light || !dark) return;

  // Radios and switches: the twin takes the same value and hears the same change, so its own motion plays.
  light.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const twin = twinOf(input, light, dark);
    if (!(twin instanceof HTMLInputElement) || twin.checked === input.checked) return;
    twin.checked = input.checked;
    twin.dispatchEvent(new Event('input', { bubbles: true }));
    twin.dispatchEvent(new Event('change', { bubbles: true }));
  });

  // Chips: the twin takes the pressed state once the chip has taken it.
  light.addEventListener('click', (event) => {
    const chip = event.target instanceof Element ? event.target.closest('.cz-chip') : null;
    if (!chip) return;
    queueMicrotask(() => {
      twinOf(chip, light, dark)?.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') ?? 'false');
    });
  });

  // Publish: busy for a moment, then done, then back, on both screens at once.
  const publish = [...light.querySelectorAll<HTMLButtonElement>('.theme-screen-actions .cz-button')].at(-1);
  const twin = publish ? twinOf(publish, light, dark) : null;
  if (!publish || !(twin instanceof HTMLButtonElement)) return;
  let running = false;
  publish.addEventListener('click', () => {
    if (running) return;
    running = true;
    const both = (state: 'busy' | 'done' | null): void => {
      setButtonState(publish, state);
      setButtonState(twin, state);
    };
    both('busy');
    window.setTimeout(() => both('done'), 1100);
    window.setTimeout(() => {
      both(null);
      running = false;
    }, 2600);
  });
}
