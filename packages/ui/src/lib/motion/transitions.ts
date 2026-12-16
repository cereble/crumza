import { byKeyboard, calm, type Disposer, inBrowser, trackInput } from './env.ts';
import { SPRING, springEasing } from './spring.ts';

const panels = new WeakMap<Element, Animation>();

const settle = (): void => {};

/**
 * Animates the newly visible panel, `step` places after the last one (negative before it). A later selection only
 * cancels our own entrance. Resolves when the panel has landed, at once when nothing moves, also when cancelled.
 */
export function transitionPanel(panel: Element, step = 1): Promise<void> {
  panels.get(panel)?.cancel();
  if (byKeyboard() || calm(panel) || !step) return Promise.resolve();
  const side = Math.sign(step) * (getComputedStyle(panel).direction === 'rtl' ? -1 : 1);
  // A small inset suggests the tab order. A whole workspace stays anchored.
  const shift = panel.clientWidth > 600 ? '0 6px' : `${side * 9}px 0`;
  const entrance = panel.animate({ opacity: [0.32, 1], translate: [shift, '0 0'] }, springEasing(SPRING.snappy));
  panels.set(panel, entrance);
  return entrance.finished.then(settle, settle);
}

/**
 * Pair with @view-transition { navigation: auto; } in both documents.
 * A link marked data-cz-origin can share its preview with data-cz-detail
 * on the linked page. Only the matching link is ever given a snapshot.
 * Navigation, scroll restoration and loading stay entirely with the browser.
 */
export function pageTransitions(): Disposer {
  if (!inBrowser || !('onpageswap' in window)) return () => {};
  trackInput();
  const controller = new AbortController();
  const { signal } = controller;
  const root = document.documentElement;
  const prepare = (view: ViewTransition | null, route: NavigationActivation | null, leaving: boolean) => {
    if (!view) return;
    // Skipping a transition (including a very fast second navigation) rejects ready.
    void view.ready.catch(() => {});
    if (calm() || (leaving && byKeyboard()) || route?.navigationType === 'reload') {
      view.skipTransition();
      return;
    }
    const back = route?.navigationType === 'traverse' && route.from && route.entry.index < route.from.index;
    root.dataset.czPage = back ? 'back' : 'forward';
    const url = leaving ? route?.entry.url : route?.from?.url;
    const other = url && new URL(url);
    const path = other && other.pathname + other.hash;
    const origin = [...document.querySelectorAll<HTMLAnchorElement>('a[data-cz-origin]')].find(
      (link) => link.pathname + link.hash === path,
    );
    const detail = document.querySelector<HTMLElement>('[data-cz-detail]');
    const shared =
      origin?.querySelector('[data-cz-preview]') ??
      origin ??
      (other && detail?.dataset.czDetail === other.pathname ? detail : null);
    shared?.setAttribute('data-cz-shared', '');
    // Restore before a retained document can be used again (including theme reveals).
    // The native snapshot is a picture. Release it on the first deliberate
    // input so scrolling and keyboard focus immediately use the real page.
    const interrupt = () => view.skipTransition();
    const inputs = ['keydown', 'pointerdown', 'wheel'] as const;
    if (!leaving) {
      for (const name of inputs)
        window.addEventListener(name, interrupt, { signal, capture: true, passive: true, once: true });
    }
    const clear = () => {
      for (const name of inputs) window.removeEventListener(name, interrupt, true);
      delete root.dataset.czPage;
      shared?.removeAttribute('data-cz-shared');
    };
    void view.finished.then(clear, clear);
  };
  window.addEventListener('pageswap', (event) => prepare(event.viewTransition, event.activation, true), { signal });
  window.addEventListener(
    'pagereveal',
    (event) => prepare(event.viewTransition, window.navigation?.activation ?? null, false),
    { signal },
  );
  return () => controller.abort();
}
