/*
 * Counts a visit, for our own private page of numbers: the page, how long it was looked at, and what was opened, copied
 * or searched for. No cookie, nothing kept in the browser, and nothing sent to anyone but crumza.com. A browser that
 * asks not to be tracked is not counted.
 */

/** What a page can say happened, beside being seen. */
export type Happening = 'icon' | 'copy' | 'search' | 'icon-search' | 'out';

/** Whether this visitor is left out: their browser asks for it, or a script drives it. */
function uncounted(): boolean {
  const { globalPrivacyControl, doNotTrack } = navigator as Navigator & { globalPrivacyControl?: boolean };
  return globalPrivacyControl === true || doNotTrack === '1' || navigator.webdriver;
}

function send(kind: string, more: Readonly<Record<string, unknown>> = {}): void {
  if (uncounted()) return;
  const event = { kind, path: location.pathname, ...more };
  try {
    navigator.sendBeacon('/e', JSON.stringify(event));
  } catch {
    // An extension took it away. That visitor is not counted, and the page goes on.
  }
}

/** Notes that something was opened, copied or searched for, or where a link led. */
export const happened = (kind: Happening, detail: string, value = 1): void => send(kind, { detail, value });

/** The site a visit came from; nothing when it came from this one. */
function origin(): string {
  try {
    const { host } = new URL(document.referrer);
    return host === location.host ? '' : host;
  } catch {
    return '';
  }
}

const WRITTEN: Readonly<Record<string, string>> = {
  html: 'HTML code',
  tsx: 'React code',
  css: 'CSS',
  json: 'Settings',
};

/** Notes copied code: what language it is in, or for a command the command itself, as npm writes it. */
export function copied(code: string, language = 'sh'): void {
  const command = (code.trim().split('\n')[0] ?? '')
    .replace(/^(pnpm|yarn|bunx) crumza\b/, 'npx crumza')
    .replace(/^(pnpm|yarn|bun) add crumza\b/, 'npm i crumza');
  happened('copy', WRITTEN[language] ?? command);
}

export function visits(): void {
  if (location.pathname.startsWith('/stats/')) return;
  let since = 0;
  const view = (again = false): void => {
    since = performance.now();
    const asked = new URLSearchParams(location.search);
    send('view', {
      entry: !again && !document.referrer.startsWith(`${location.origin}/`),
      from: origin(),
      source: asked.get('utm_source') ?? '',
      campaign: asked.get('utm_campaign') ?? '',
    });
  };
  // A page the browser prepared ahead of a click is seen only once it is shown.
  if ((document as Document & { prerendering?: boolean }).prerendering) {
    document.addEventListener('prerenderingchange', () => view(), { once: true });
  } else view();
  // Back or forward brings a page back as it was left: seen again.
  window.addEventListener('pageshow', (event) => event.persisted && view(true));
  // The time a page is in front, sent each time it goes behind, since a phone may never say that it closed.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') since = performance.now();
    else if (since) {
      const seconds = Math.round((performance.now() - since) / 1000);
      since = 0;
      if (seconds > 0) send('stay', { value: seconds });
    }
  });
  document.addEventListener('cz:copy', (event) => {
    // What an example on a docs page copies is the example's.
    if (event.target instanceof Element && event.target.closest('.docs-preview')) return;
    copied((event as CustomEvent<{ value: string }>).detail.value);
  });
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (link && link.host !== location.host && /^https?:$/.test(link.protocol)) {
      happened('out', link.host.replace(/^www\./, ''));
    }
  });
}
