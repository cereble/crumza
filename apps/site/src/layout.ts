import { type HeadOptions, head } from './head.ts';
import { GITHUB, NAME, NPM, ONE_LINER, VERSION } from './site.ts';

export interface PageOptions extends HeadOptions {
  readonly body: string;
  /** The icon sprite, shared with the docs. */
  readonly sprite: string;
}

/** The mark: a rounded square with a bite out of its corner, a crumb. It takes the brand's tone. */
export const MARK = `<svg class="site-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M9 4h12a7 7 0 0 0 7 7v12a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z"/></svg>`;

// Mode, corners and the brand a visitor picked land before the first paint, so no page flashes the wrong colour.
const BOOT = `document.documentElement.classList.add('js');try{var d=document.documentElement,s=localStorage,m=s.getItem('cz-mode'),c=s.getItem('cz-corners'),b=s.getItem('crumza-brand');if(m)d.dataset.mode=m;if(c)d.dataset.czCorners=c;if(b)d.style.setProperty('--cz-brand-primary',b)}catch(e){}`;

const icon = (name: string): string => `<svg class="cz-icon" aria-hidden="true"><use href="#${name}"/></svg>`;

const PLACES: readonly (readonly [string, string, string])[] = [
  ['Home', '/', 'i-home'],
  ['Docs', '/docs/', 'i-book'],
  ['Compare', '/compare/shadcn-ui/', 'i-columns'],
  ['About', '/about/', 'i-info'],
];

const current = (path: string, href: string): string =>
  (href === '/' ? path === '/' : path.startsWith(href)) ? ' aria-current="page"' : '';

const THEME_TOGGLE = `<button class="cz-button cz-theme-toggle" data-variant="ghost" data-tone="neutral" data-icon type="button" aria-label="Dark mode" aria-pressed="false">
  <span class="cz-theme-icon" aria-hidden="true">
    <svg class="cz-theme-rays" viewBox="0 0 24 24" aria-hidden="true">${[
      [12, 4.5, 12, 2.2],
      [17.3, 6.7, 18.93, 5.07],
      [19.5, 12, 21.8, 12],
      [17.3, 17.3, 18.93, 18.93],
      [12, 19.5, 12, 21.8],
      [6.7, 17.3, 5.07, 18.93],
      [4.5, 12, 2.2, 12],
      [6.7, 6.7, 5.07, 5.07],
    ]
      .map(([x1, y1, x2, y2], i) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="--cz-index: ${i}"/>`)
      .join('')}</svg>
    <span class="cz-theme-core"></span>
    <svg class="cz-theme-stars" viewBox="0 0 24 24" aria-hidden="true"><path style="--cz-index: 0" d="M19.4 2.6Q19.4 4.6 21.4 4.6Q19.4 4.6 19.4 6.6Q19.4 4.6 17.4 4.6Q19.4 4.6 19.4 2.6Z"/><path style="--cz-index: 1" d="M21.6 8.8Q21.6 10.2 23 10.2Q21.6 10.2 21.6 11.6Q21.6 10.2 20.2 10.2Q21.6 10.2 21.6 8.8Z"/></svg>
  </span>
</button>`;

/** One page: the head, a slim bar with the mark, the page itself, a tab bar on phones, and a compact foot. */
export function page(options: PageOptions): string {
  const { body, sprite, path } = options;
  const nav = PLACES.slice(1)
    .map(([label, href]) => `<a class="site-nav-link" href="${href}"${current(path, href)}>${label}</a>`)
    .join('');
  const tabs = PLACES.map(
    ([label, href, glyph]) =>
      `<a class="cz-tabbar-item" href="${href}"${current(path, href)}>${icon(glyph)}<span>${label}</span></a>`,
  ).join('');
  return `<!doctype html>
<html lang="en" data-cz-corners="squircle">
<head>
${head(options)}
<script>${BOOT}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..500&family=Geist+Mono:wght@400..500&display=swap">
<link rel="stylesheet" href="/site.css">
</head>
<body>
${sprite}
<div class="cz-app site">
  <header class="cz-topbar site-bar">
    <a class="site-brand" href="/" aria-label="${NAME}, home">${MARK}<span>${NAME}</span></a>
    <nav class="site-nav" aria-label="Site">${nav}</nav>
    <div class="cz-topbar-actions">
      ${THEME_TOGGLE}
      <a class="cz-button" data-variant="ghost" data-tone="neutral" data-icon href="${GITHUB}" aria-label="Crumza on GitHub">${icon('i-github')}</a>
    </div>
  </header>
  <main class="cz-main site-main" id="main">
${body}
    <footer class="site-foot">
      <a class="site-brand" href="/" aria-label="${NAME}, home">${MARK}<span>${NAME}</span></a>
      <p>${ONE_LINER}</p>
      <nav class="site-foot-links" aria-label="More">
        <a class="cz-link" href="/docs/">Docs</a>
        <a class="cz-link" href="/compare/shadcn-ui/">Crumza and shadcn/ui</a>
        <a class="cz-link" href="/about/">About</a>
        <a class="cz-link" href="${GITHUB}">GitHub</a>
        <a class="cz-link" href="${NPM}">npm</a>
      </nav>
      <p class="site-foot-small">Version ${VERSION}, open source under the MIT licence. This site is built with Crumza.</p>
    </footer>
  </main>
  <nav class="cz-tabbar" aria-label="Site">${tabs}</nav>
</div>
<ol class="cz-toaster" aria-live="polite"></ol>
<script src="/site.js" defer></script>
</body>
</html>
`;
}
