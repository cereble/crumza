/**
 * What a key press means, read the same way by every part: text an input method is still composing, a character typed,
 * or a shortcut. Pure, so its tests run without a browser.
 */

/** What these read from a keyboard event. */
export interface KeyPress {
  readonly key: string;
  readonly code?: string;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  readonly altKey?: boolean;
  readonly shiftKey?: boolean;
}

/**
 * True while a key press belongs to an input method (Japanese, Chinese, Korean and others) composing text: its Enter
 * commits the text and must not also pick an item or send. Safari reports such an Enter with keyCode 229 only.
 */
export const composing = (event: KeyboardEvent): boolean => event.isComposing || event.keyCode === 229;

/**
 * True when a press types one character, rather than moving, choosing or asking for a shortcut. Characters typed with
 * Option on a Mac, or with AltGr elsewhere, which Windows reports as Control with Alt, count too: `@`, `€`, `ą`.
 */
export function typesText(press: KeyPress): boolean {
  const { key, ctrlKey = false, metaKey = false, altKey = false } = press;
  if ([...key].length !== 1 || metaKey) return false;
  // With Alt, a plain letter, digit or space is a shortcut; a character of its own can only have been typed.
  if (altKey) return !/^[a-z0-9 ]$/i.test(key);
  return !ctrlKey;
}

/**
 * True for Control or Command with `key` (`k` for Ctrl+K) and nothing else held. A layout that types Latin letters is
 * read by the letter: on AZERTY, Ctrl+Q is the key marked Q. One that does not, such as Cyrillic or Greek, is read by
 * the key's place, so the shortcut is where a Latin keyboard has it.
 */
export function isShortcut(press: KeyPress, key: string): boolean {
  if (!(press.metaKey || press.ctrlKey) || press.altKey) return false;
  const typed = press.key.toLowerCase();
  const asked = key.toLowerCase();
  // A mark such as / may need Shift to be typed; with a letter, Shift makes another shortcut.
  if (press.shiftKey && /^[a-z]$/.test(asked)) return false;
  if (typed === asked) return true;
  return typed.length === 1 && typed > '\u007f' && press.code === `Key${asked.toUpperCase()}`;
}
