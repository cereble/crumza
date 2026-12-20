import { inBrowser } from './motion/env.ts';
import { toastParent } from './overlays.ts';

let region: HTMLElement | null = null;
let timer = 0;
let queued: string[] = [];

/**
 * Says `text` to screen readers, politely: after what they are reading, without moving focus. One live region serves
 * the whole page; it is made on first use and kept inside the top modal dialog while one is open, since a region
 * outside it is inert and never heard. Saying the same words twice says them twice, and words said close together are
 * said together. Called before the page has a body, it waits for one; on the server it does nothing.
 *
 * The words come from the page, never from the kit's code: read them with label() from `data-label-*` attributes.
 */
export function announce(text: string): void {
  if (!inBrowser || !text) return;
  if (!document.body) {
    document.addEventListener('DOMContentLoaded', () => announce(text), { once: true });
    return;
  }
  if (!region) {
    region = document.createElement('div');
    region.className = 'cz-sr';
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
  }
  const host = toastParent(document.body);
  if (region.parentNode !== host) host.append(region);
  // Emptied first and filled a moment later, so a screen reader notices a region that has just arrived, and hears a
  // change even when the words repeat.
  region.textContent = '';
  queued.push(text);
  window.clearTimeout(timer);
  const live = region;
  timer = window.setTimeout(() => {
    live.textContent = queued.join(' ');
    queued = [];
  }, 100);
}
