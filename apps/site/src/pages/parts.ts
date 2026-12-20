/** Small pieces of markup the pages share. */

export { icon } from '../docs/render.ts';

/** The mark's outline: a rounded square with a bite out of its corner, a crumb. */
export const MARK_PATH = 'M9 4h12a7 7 0 0 0 7 7v12a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z';

export const TICK =
  '<svg class="cz-chip-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** A checkbox's box: the tick it draws and the dash it shows for some of a group. */
export const BOX =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="cz-tick" d="M5 12.5l4.5 4.5L19 7.5"/><path class="cz-dash" d="M6 12h12"/></svg>';

const COPY_ICON =
  '<svg class="cz-copy-icon" viewBox="0 0 24 24" aria-hidden="true"><g class="cz-copy-idle"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></g><path class="cz-copy-done" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/** An inline value to copy, such as a command, inside the sentence that asks for it. */
export const copy = (value: string): string =>
  `<button type="button" class="cz-copy" aria-label="Copy ${value}" data-label-copied="Copied" data-label-failed="Could not copy. The text is selected."><code>${value}</code>${COPY_ICON}<span class="cz-sr" aria-live="polite"></span></button>`;
