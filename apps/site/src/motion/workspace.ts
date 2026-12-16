import { transitionPanel } from '../crumza/lib/motion';

/** The editor and workbook repaint one surface in place instead of owning one panel per tab. */
export function workspaceMotion(app: HTMLElement): void {
  const strip = app.querySelector('.cz-doctabs');
  const panel = app.querySelector('.win-code,.sx-grid');
  if (!strip || !panel) return;
  let previous = strip.querySelector('[aria-selected="true"]');
  strip.addEventListener('cz:select', (event) => {
    const next = (event as CustomEvent<{ item: HTMLElement }>).detail.item;
    const tabs = [...strip.querySelectorAll('.cz-doctab')];
    const step = tabs.indexOf(next) - (previous ? tabs.indexOf(previous) : 0);
    previous = next;
    transitionPanel(panel, step);
  });
}
