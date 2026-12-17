import { byKeyboard, calm, glide } from '../crumza/lib/motion';

/** Single-choice tools share one Tab stop, a travelling selection and a lighter hover. */
export function choices(host: HTMLElement, choose: (value: string) => void) {
  const buttons = [...host.querySelectorAll<HTMLButtonElement>('button')];
  const selected = () => buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
  const plate = glide(host, { items: 'button', selected, hover: true });
  host.addEventListener('keydown', (event) => {
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0 || event.altKey || event.metaKey || event.ctrlKey) return;
    const step = getComputedStyle(host).direction === 'rtl' ? -1 : 1;
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? buttons.length - 1
          : event.key === 'ArrowRight'
            ? index + step
            : event.key === 'ArrowLeft'
              ? index - step
              : undefined;
    if (next === undefined) return;
    event.preventDefault();
    const target = buttons[(next + buttons.length) % buttons.length];
    target?.focus({ preventScroll: true });
    target?.click();
  });
  for (const button of buttons) button.addEventListener('click', () => choose(button.value));
  return (value: string, instant = false) => {
    const active = buttons.find((button) => button.value === value);
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === active));
      button.tabIndex = button === (active ?? buttons[0]) ? 0 : -1;
    }
    plate.select({ instant });
    if (!active || host.clientWidth >= host.scrollWidth) return;
    // Scroll only the strip. A restored filter should never pull the page to the top.
    const edge = host.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.left < edge.left + 6 || item.right > edge.right - 6) {
      host.scrollBy({
        left: item.left + item.width / 2 - edge.left - edge.width / 2,
        behavior: instant || byKeyboard() || calm(host) ? 'instant' : 'smooth',
      });
    }
  };
}
