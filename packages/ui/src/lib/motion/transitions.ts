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

// The page a link in a persistent bar leads to, kept until that page shows, so it knows it came from a peer.
const PEER = 'cz-page-peer';

// Session storage throws where the page may not keep anything (a sandboxed frame, some privacy modes); there the
// next page simply does not know it came from a peer.
const session = {
  get: (key: string): string | null => {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key: string, value: string): void => {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {}
  },
  remove: (key: string): void => {
    try {
      window.sessionStorage.removeItem(key);
    } catch {}
  },
};

/**
 * The part of the Navigation API used here. TypeScript 5's DOM types leave `navigation` off `Window`, so it is read
 * through this, which the browser's own type also satisfies.
 */
interface PageNavigation extends EventTarget {
  readonly activation?: NavigationActivation | null;
}
const pageNavigation = (): PageNavigation | undefined => (window as { navigation?: PageNavigation }).navigation;
const address = (url: URL): string => url.origin + url.pathname + url.search;

// Links whose pages are peers: those in a persistent bar, and any list marked data-cz-peers (a menu of sibling pages).
const PEERS = '[data-cz-persist], [data-cz-peers]';

/** The navigation lists of peer links: a bar or list that is one, or the navs inside a bar. */
const barNavs = (): Element[] =>
  [...document.querySelectorAll(PEERS)].flatMap((bar) =>
    bar.matches('nav, [data-cz-peers]') ? [bar] : [...bar.querySelectorAll('nav')],
  );

/** Whether a link without a query owns a path: the same path, or a whole segment above it (the root only itself). */
export const owns = (link: Pick<HTMLAnchorElement, 'pathname' | 'search'>, path: string): boolean => {
  if (link.search) return false;
  if (link.pathname === '/' || link.pathname === path) return link.pathname === path;
  return path.startsWith(link.pathname.endsWith('/') ? link.pathname : `${link.pathname}/`);
};

/**
 * Marks, in every persistent bar's navigation, the link whose place an address belongs to: the link to that very
 * address (its query too), or else the longest link it lies under, segment by segment.
 */
function markPlace(target: URL): void {
  for (const nav of barNavs()) {
    const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href]')].filter(
      (link) => link.origin === target.origin,
    );
    // A bar of sections (the top bar, the tab bar) marks the section a page lies under; a list of pages (a side nav,
    // a data-cz-peers list) marks only the page itself, and stays as it is for a page it does not list.
    const sections = nav.closest('[data-cz-persist="header"], [data-cz-persist="footer"]') !== null;
    const owner =
      links.find((link) => address(new URL(link.href)) === address(target)) ??
      (sections
        ? links.filter((link) => owns(link, target.pathname)).sort((a, b) => b.pathname.length - a.pathname.length)[0]
        : undefined);
    if (!owner) continue;
    const place = address(new URL(owner.href));
    for (const link of links) {
      if (address(new URL(link.href)) === place) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }
}

/**
 * Pair with @view-transition { navigation: auto; } in both documents.
 * A link marked data-cz-origin can share its preview with data-cz-detail
 * on the linked page. Only the matching link is ever given a snapshot.
 * A link in a persistent bar (data-cz-persist) or a list of sibling pages (data-cz-peers) marks its place the moment
 * it is pressed, before the next page loads, and the pages fade through as peers rather than the new one arriving as a
 * layer.
 * Navigation, scroll restoration and loading stay entirely with the browser.
 */
export function pageTransitions(): Disposer {
  if (!inBrowser || !('onpageswap' in window)) return () => {};
  trackInput();
  const controller = new AbortController();
  const { signal } = controller;
  const root = document.documentElement;
  // The bars as this page drew them, put back when the browser restores this page from its cache or a navigation
  // fails. They are read when a link is pressed, not here: this can run before the bars are parsed.
  let drawn: (readonly [link: Element, current: string | null])[] = [];
  const redraw = (): void => {
    for (const [link, value] of drawn) {
      if (value === null) link.removeAttribute('aria-current');
      else link.setAttribute('aria-current', value);
    }
    drawn = [];
  };
  // The address a peer link was pressed for; the flag is written only once that navigation commits.
  let pressed: string | null = null;
  window.addEventListener(
    'click',
    (event) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!link?.closest(PEERS) || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute('download')) return;
      if ((link.target && link.target !== '_self') || link.origin !== location.origin) return;
      const target = new URL(link.href);
      if (address(target) === address(new URL(location.href))) return;
      // A second press before the first page arrives keeps the bars as the page drew them.
      if (pressed === null) {
        drawn = barNavs()
          .flatMap((nav) => [...nav.querySelectorAll('a[href]')])
          .map((each) => [each, each.getAttribute('aria-current')] as const);
      }
      markPlace(target);
      pressed = address(target);
    },
    { signal },
  );
  window.addEventListener(
    'pageshow',
    (event) => {
      pressed = null;
      if (event.persisted) redraw();
      else drawn = [];
    },
    { signal },
  );
  pageNavigation()?.addEventListener(
    'navigateerror',
    () => {
      pressed = null;
      redraw();
    },
    { signal },
  );
  const prepare = (view: ViewTransition | null, route: NavigationActivation | null, leaving: boolean) => {
    // A page reached from a persistent bar is a peer of the last one; the flag holds only for the page it named.
    const peer = !leaving && session.get(PEER) === address(new URL(location.href));
    if (!leaving) session.remove(PEER);
    if (!view) return;
    // Skipping a transition (including a very fast second navigation) rejects ready.
    void view.ready.catch(() => {});
    if (calm() || (leaving && byKeyboard()) || route?.navigationType === 'reload') {
      view.skipTransition();
      return;
    }
    const back = route?.navigationType === 'traverse' && route.from && route.entry.index < route.from.index;
    root.dataset.czPage = back ? 'back' : peer ? 'peer' : 'forward';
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
  window.addEventListener(
    'pageswap',
    (event) => {
      // Where the browser names the destination, only the pressed one counts; the next page checks the flag anyway.
      const next = event.activation?.entry.url;
      if (pressed && (!next || address(new URL(next)) === pressed)) session.set(PEER, pressed);
      prepare(event.viewTransition, event.activation, true);
    },
    { signal },
  );
  window.addEventListener(
    'pagereveal',
    (event) => prepare(event.viewTransition, pageNavigation()?.activation ?? null, false),
    { signal },
  );
  return () => controller.abort();
}
