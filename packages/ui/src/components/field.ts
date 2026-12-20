import { announce } from '../lib/announce.ts';
import { shake } from '../lib/motion/effects.ts';
import { uniqueId } from '../lib/motion/env.ts';

/** What a field shakes and marks: the control a person uses, in the order it comes (field.tsx says the same). */
const CONTROL = '[role="combobox"], input:not([type="hidden"]), textarea, select';

// The error each field last said, so the same one is not said again each time the page checks.
const said = new WeakMap<HTMLElement, string>();

/**
 * Marks a field's control invalid or valid with `aria-invalid`, which is what the field's look follows. Invalid
 * opens the error, adds it to the control's description, tints the control and shakes it once. An error that opens,
 * or changes its words, is said to a screen reader, which would not notice text unfolding elsewhere on the page.
 */
export function setInvalid(field: HTMLElement, invalid: boolean, options: { readonly shake?: boolean } = {}): void {
  const control = field.querySelector<HTMLElement>(CONTROL);
  if (!control) return;
  control.setAttribute('aria-invalid', String(invalid));
  const error = field.querySelector<HTMLElement>('.cz-field-error');
  if (error) {
    error.id ||= uniqueId('cz-error');
    const ids = (control.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((id) => id && id !== error.id);
    if (invalid) ids.push(error.id);
    if (ids.length > 0) control.setAttribute('aria-describedby', ids.join(' '));
    else control.removeAttribute('aria-describedby');
  }
  const words = invalid ? (error?.textContent ?? '').replace(/\s+/g, ' ').trim() : '';
  if (words && words !== said.get(field)) announce(words);
  said.set(field, words);
  if (invalid && options.shake !== false) void shake(control);
}
