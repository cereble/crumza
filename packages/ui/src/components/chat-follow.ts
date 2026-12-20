import { track } from '../lib/dom.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';

/**
 * How a chat log follows what it is given, shared by the plain HTML behaviour and the React component so both follow
 * the same way.
 */

/** How close to the end, in pixels, still counts as at the end. */
const NEAR = 48;

/** True when a scroller is within 48 px of its end. */
export const atEnd = (log: Pick<Element, 'scrollHeight' | 'scrollTop' | 'clientHeight'>): boolean =>
  log.scrollHeight - log.scrollTop - log.clientHeight < NEAR;

// The keys that scroll a scroller with focus inside it.
const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

/**
 * Keeps a chat log at its end while it grows: a new message, text streaming into the last one, an image that loads,
 * the log itself changing size. It opens at its end, so a log that starts with history shows the latest message. A new
 * message glides into view; anything else lands at once, so streamed text never lags. It stops following when the
 * reader scrolls away from the end, by wheel, finger, keys or scrollbar, or moves focus into an earlier message, and
 * follows again once they are back at the end. Its own scrolling, smooth or not, never stops it. While it overflows it
 * takes keyboard focus (`tabindex="0"`), so the keys can scroll it, unless the page gave it a tabindex of its own.
 * Returns a function that stops it and takes off what it wrote.
 */
export function followLog(log: HTMLElement): Disposer {
  let following = true;
  // The reader moved the log since it last followed: only then can a scroll away from the end stop it.
  let reader = false;
  let arrived = false;
  let frame = 0;
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const ownStop = !log.hasAttribute('tabindex');
  // A log that overflows is a stop for the keyboard, as a scrolling table is.
  const fit = (): void => {
    if (!ownStop) return;
    const overflows = log.scrollHeight - log.clientHeight > 1;
    if (log.hasAttribute('tabindex') !== overflows) t.attr(log, 'tabindex', overflows ? '0' : null);
  };

  const follow = (): void => {
    frame = 0;
    fit();
    const glide = arrived && !calm(log);
    arrived = false;
    if (!following) return;
    reader = false;
    log.scrollTo({ top: log.scrollHeight, behavior: glide ? 'smooth' : 'auto' });
  };
  const soon = (): void => {
    frame ||= requestAnimationFrame(follow);
  };

  const byReader = (): void => {
    reader = true;
  };
  log.addEventListener('wheel', byReader, { passive: true, signal });
  log.addEventListener('touchmove', byReader, { passive: true, signal });
  // A press on the log itself, rather than on a message in it, is a press on its scrollbar.
  log.addEventListener('pointerdown', (event) => event.target === log && byReader(), { signal });
  log.addEventListener('keydown', (event) => SCROLL_KEYS.has(event.key) && byReader(), { signal });
  // Focus that moves into an earlier message, by Tab, a screen reader or find in page, is the reader going back to
  // read: the log stays there. Focus in the last message, as on a button in the reply being written, keeps following.
  log.addEventListener(
    'focusin',
    (event) => {
      const target = event.target as Node | null;
      if (!target || target === log) return;
      const message = [...log.children].find((child) => child.contains(target));
      if (!message || message === log.lastElementChild) return;
      reader = true;
      following = false;
    },
    { signal },
  );
  log.addEventListener(
    'scroll',
    () => {
      if (atEnd(log)) following = true;
      else if (reader) following = false;
    },
    { passive: true, signal },
  );

  // Heights seen so far, so the first report of each box, which every observed box sends, changes nothing.
  const heights = new WeakMap<Element, number>();
  const sizes =
    typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver((entries) => {
          let grew = false;
          for (const entry of entries) {
            const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
            const before = heights.get(entry.target);
            heights.set(entry.target, height);
            if (before !== undefined && Math.abs(before - height) >= 0.5) grew = true;
          }
          fit();
          if (grew) soon();
        });
  sizes?.observe(log);
  for (const child of log.children) sizes?.observe(child);
  const changes = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.removedNodes) if (node instanceof Element) sizes?.unobserve(node);
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.parentNode === log) {
          arrived = true;
          sizes?.observe(node);
        }
      }
    }
    soon();
  });
  changes.observe(log, { childList: true, subtree: true, characterData: true });
  // It opens at its end, at once.
  follow();

  return () => {
    controller.abort();
    changes.disconnect();
    sizes?.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
  };
}
