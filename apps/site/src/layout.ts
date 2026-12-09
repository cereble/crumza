import { type HeadOptions, head } from './head.ts';
import { GITHUB, NAME, NPM, ONE_LINER, VERSION } from './site.ts';

export interface PageOptions extends HeadOptions {
  readonly body: string;
  /** The icon sprite, shared with the docs. */
  readonly sprite: string;
}

/** The mark: a rounded square with a bite out of its corner, a crumb. It takes the brand's tone. */
export { LOOK_HEXES };

export const MARK = `<svg class="site-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M9 4h12a7 7 0 0 0 7 7v12a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z"/></svg>`;

// Mode, corners and the brand a visitor picked land before the first paint, so no page flashes the wrong colour.
const LOOK_HEXES: Readonly<Record<string, string>> = {
  mochi: '#66736c',
  coral: '#ff7b50',
  ocean: '#2a78d6',
  grape: '#7c3aed',
  lime: '#84cc16',
};
// Mode, corners and the look a visitor picked land before the first paint, so no page flashes the wrong colour. The
// page is plain by its theme; a colour sets the primary and lets the paper and ink follow it.
const BOOT = `document.documentElement.classList.add('js');try{var d=document.documentElement,s=localStorage,m=s.getItem('cz-mode'),c=s.getItem('cz-corners'),L=${JSON.stringify(LOOK_HEXES)},l=s.getItem('crumza-look'),f=s.getItem('crumza-framework'),p=s.getItem('crumza-pm');d.dataset.codeFor=f==='html'?'html':'react';d.dataset.pm=['pnpm','yarn','bun'].indexOf(p)>=0?p:'npm';if(m)d.dataset.mode=m;if(c)d.dataset.czCorners=c;if(l&&L[l]){d.style.setProperty('--cz-brand-primary',L[l]);['paper','ink','primary-dark','paper-dark','ink-dark'].forEach(function(n){d.style.setProperty('--cz-brand-'+n,'initial')})}}catch(e){}`;

const icon = (name: string): string => `<svg class="cz-icon" aria-hidden="true"><use href="#${name}"/></svg>`;

const PLACES: readonly (readonly [string, string, string])[] = [
  ['Home', '/', 'i-home'],
  ['Docs', '/docs/', 'i-book'],
  ['Components', '/docs/components/', 'i-basics'],
  ['Compare', '/compare/shadcn-ui/', 'i-columns'],
];

// The place a page belongs to is the longest one its path starts with, so a component page is under Components alone.
const current = (path: string, href: string): string => {
  const owner = PLACES.map(([, place]) => place)
    .filter((place) => (place === '/' ? path === '/' : path.startsWith(place)))
    .sort((a, b) => b.length - a.length)[0];
  return owner === href ? ' aria-current="page"' : '';
};

/** The looks the bar offers: plain black and white, then one brand colour each. */
const LOOKS: readonly (readonly [string, string, string])[] = [
  ['plain', 'Plain', '#171717'],
  ...Object.entries(LOOK_HEXES).map(([key, hex]) => [key, `${key[0]?.toUpperCase()}${key.slice(1)}`, hex] as const),
];
/** The three corner styles, each drawn as the corner it makes. */
const CORNERS: readonly (readonly [string, string, string])[] = [
  ['rounded', 'Rounded', 'M5 19v-6a8 8 0 0 1 8-8h6'],
  ['squircle', 'Squircle', 'M5 19v-7c0-4.9 2.1-7 7-7h7'],
  ['sharp', 'Sharp', 'M5 19V5h14'],
];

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
<html lang="en" data-cz-corners="squircle" data-cz-density="comfortable">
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
      <div class="cz-toolbar site-picks" role="toolbar" aria-label="Look" data-tips>
        <!-- The colours, as swatches, one chosen. -->
        <div class="cz-toolbar-group" role="group" aria-label="Colour" data-single>
          ${LOOKS.map(
            ([key, name, hex]) =>
              `<button type="button" class="cz-button site-swatch" data-variant="ghost" data-icon data-size="sm" aria-pressed="${key === 'plain'}" data-look="${key}" aria-label="${name}" data-tip="${name}"><span class="site-look-swatch" style="--swatch: ${hex}" aria-hidden="true"></span></button>`,
          ).join('')}
        </div>
        <hr class="cz-toolbar-sep" aria-orientation="vertical">
        <!-- The corners: round, squircle or sharp. -->
        <div class="cz-toolbar-group" role="group" aria-label="Corners" data-single>
          ${CORNERS.map(
            ([key, name, path]) =>
              `<button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-pressed="${key === 'squircle'}" data-corners="${key}" aria-label="${name}" data-tip="${name}"><svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`,
          ).join('')}
        </div>
      </div>
      <button type="button" class="cz-button site-look" data-variant="ghost" data-tone="neutral" popovertarget="site-look" data-look-button><span class="site-look-swatch" aria-hidden="true"></span><span data-look-name>Plain</span><svg class="cz-icon cz-chevron" aria-hidden="true"><use href="#i-chevron"/></svg></button>
      <div class="cz-popover cz-menu site-look-menu" id="site-look" popover role="menu" aria-label="Look">
        <div class="cz-menu-label" role="presentation">Colour</div>
        ${LOOKS.map(
          ([key, name, hex]) =>
            `<button type="button" class="cz-menu-item" role="menuitem" data-look="${key}"><span class="site-look-swatch" style="--swatch: ${hex}" aria-hidden="true"></span>${name}</button>`,
        ).join('')}
        <hr class="cz-menu-sep">
        <div class="cz-menu-label" role="presentation">Corners</div>
        ${CORNERS.map(
          ([key, name, path]) =>
            `<button type="button" class="cz-menu-item" role="menuitem" data-corners="${key}"><svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${name}</button>`,
        ).join('')}
      </div>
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
