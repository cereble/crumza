/**
 * Where focus goes when a dismissed alert leaves, shared by the plain HTML behaviour and the React component so both
 * land on the same control.
 */

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]';

/** The first control Tab reaches after the alert, or else the last one before it; none when the page has no other. */
export function nextFocus(alert: HTMLElement): HTMLElement | undefined {
  const all = [...alert.ownerDocument.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (element) =>
      element.tabIndex >= 0 && !alert.contains(element) && !element.closest('[inert]') && element.checkVisibility(),
  );
  const after = all.find((element) => alert.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING);
  return after ?? all.findLast((element) => alert.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING);
}
