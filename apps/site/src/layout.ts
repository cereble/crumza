import { appearance, palette } from './appearance.ts';
import { searchButton, searchShell } from './docs/layout.ts';
import { icon } from './docs/render.ts';
import { type HeadOptions, head } from './head.ts';
import { MARK_PATH } from './pages/parts.ts';
import { GITHUB, NAME, NPM, VERSION } from './site.ts';

export interface PageOptions extends HeadOptions {
  readonly body: string;
  /** The icon sprite, shared with the docs. */
  readonly sprite: string;
  /** Stylesheets the page loads after the site's own: the icons' motion, on the icon pages alone. */
  readonly styles?: readonly string[];
}

export const MARK = `<svg class="site-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="${MARK_PATH}"/></svg>`;

// Only ever put validated colours and known preferences into the first paint.
export const BOOT = `document.documentElement.classList.add('js');try{
var d=document.documentElement,s=localStorage,m=s.getItem('cz-mode'),c=s.getItem('cz-corners'),
L=${JSON.stringify(Object.fromEntries(palette))},l=s.getItem('crumza-look'),f=s.getItem('crumza-framework'),p=s.getItem('crumza-pm');
d.dataset.codeFor=f==='react'?'react':'html';
d.dataset.pm=['pnpm','yarn','bun'].includes(p)?p:'npm';
if(m==='dark'||m==='light')d.dataset.mode=m;
if(['squircle','rounded','sharp'].includes(c))d.dataset.czCorners=c;
if(s.getItem('crumza-motion')==='reduce')d.dataset.motion='reduce';
var hex=L[l]||l;
if(/^#[0-9a-f]{6}$/i.test(hex)){d.dataset.lookName=l;d.style.setProperty('--cz-brand-primary',hex)}
}catch(e){}`;

const PLACES: readonly (readonly [string, string, string])[] = [
  ['Home', '/', 'i-home'],
  ['Docs', '/docs/', 'i-book'],
  ['Components', '/docs/components/', 'i-basics'],
  ['Icons', '/icons/', 'i-shapes'],
  ['Showcase', '/showcase/', 'i-layers'],
  ['Compare', '/compare/shadcn-ui/', 'i-columns'],
];

// On phones keep the library one tap away. Comparison pages remain available in the footer.
const TABS = PLACES.filter(([label]) => label !== 'Compare');

// The place a page belongs to is the longest one its path starts with, so a component page is under Components alone.
const current = (path: string, href: string, places: typeof PLACES = PLACES): string => {
  const owner = places
    .map(([, place]) => place)
    .filter((place) => (place === '/' ? path === '/' : path.startsWith(place)))
    .sort((a, b) => b.length - a.length)[0];
  return owner === href ? ' aria-current="page"' : '';
};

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

/**
 * One page: the head, a slim bar with the mark, the page itself, a tab bar on phones, and a compact foot. "Skip to
 * content" lands on the page's article when it has one (a docs page, past its side navigation), else on the main.
 */
export function page(options: PageOptions): string {
  const { body, sprite, path, styles = [] } = options;
  const skip = /<article\b[^>]*\bid="content"/.test(body) ? 'content' : 'main';
  const nav = PLACES.slice(1)
    .map(([label, href]) => `<a class="site-nav-link" href="${href}"${current(path, href)}>${label}</a>`)
    .join('');
  const tabs = TABS.map(
    ([label, href, glyph]) =>
      `<a class="cz-tabbar-item" href="${href}"${current(path, href, TABS)}>${icon(glyph)}<span>${label}</span></a>`,
  ).join('');
  return `<!doctype html>
<html lang="en" data-cz-corners="squircle" data-cz-density="comfortable" data-look-name="cobalt">
<head>
${head(options)}
<script>${BOOT}</script>

<style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }</style>
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"href_matches":"https://*/*"}]},"eagerness":"moderate"}]}</script>
<link rel="stylesheet" href="/site.css">
${path === '/' ? '<link rel="stylesheet" href="/playground.css">' : ''}
${path === '/docs/components/' ? '<link rel="stylesheet" href="/gallery.css">' : ''}
${path === '/showcase/' ? '<link rel="stylesheet" href="/showcase.css">' : ''}
${path === '/docs/icons/' ? '<link rel="stylesheet" href="/icons/rest.css">' : ''}
${path === '/icons/' ? '<link rel="stylesheet" href="/icon-showcase.css">' : ''}
${path === '/stats/' ? '<link rel="stylesheet" href="/stats.css">' : ''}
${styles.map((href) => `<link rel="stylesheet" href="${href}">`).join('\n')}
<script src="/transitions.js" async blocking="render"></script>
<script src="/site.js" defer></script>
${path === '/' ? '<script src="/home.js" defer></script>' : ''}
</head>
<body>
${sprite}
<a href="#${skip}" class="site-skip">Skip to content</a>
${searchShell()}
<div class="cz-app site">
  <header class="cz-topbar site-bar" data-cz-persist="header">
    <a class="site-brand" href="/" aria-label="${NAME}, home">${MARK}<span>${NAME}</span></a>
    <nav class="site-nav" aria-label="Site">${nav}</nav>
    <div class="cz-topbar-actions">
      ${searchButton(' site-search')}
      <button type="button" class="cz-button site-look" data-variant="ghost" data-tone="neutral" popovertarget="site-look" aria-label="Customise appearance"><span class="site-swatch" aria-hidden="true"></span><svg class="cz-icon cz-chevron" aria-hidden="true"><use href="#i-chevron"/></svg></button>
      <div class="cz-popover site-look-menu" id="site-look" popover>
        ${appearance('menu')}
        <label class="cz-switch"><input type="checkbox" role="switch" data-less-motion>Reduce motion</label>
      </div>
      ${THEME_TOGGLE}
      <a class="cz-button" data-variant="ghost" data-tone="neutral" data-icon href="${GITHUB}" aria-label="Crumza on GitHub">${icon('i-github')}</a>
    </div>
  </header>
  <main class="cz-main site-main" id="main">
${body}
    <footer class="site-foot">
      <div>
        <a class="site-brand" href="/" aria-label="${NAME}, home">${MARK}<span>${NAME}</span></a>
        <p>Version ${VERSION}</p>
        <p>Open source under the MIT licence.</p>
      </div>
      <nav aria-label="Resources"><strong>Resources</strong>
        <a href="/docs/">Documentation</a>
        <a href="/docs/components/">Components</a>
        <a href="/icons/">Icons</a>
        <a href="/docs/motion/">Motion</a>
        <a href="/showcase/">Showcase</a>
        <a href="/showcase/desktop/">Desktop playground</a>
      </nav>
      <nav aria-label="Project"><strong>Project</strong>
        <a href="/about/">About Crumza</a>
        <a href="/compare/shadcn-ui/">Compare with shadcn/ui</a>
        <a href="${GITHUB}">GitHub</a>
        <a href="${NPM}">npm</a>
      </nav>
    </footer>
  </main>
  <nav class="cz-tabbar" data-cz-persist="footer" aria-label="Site">${tabs}</nav>
</div>
<ol class="cz-toaster" aria-label="Notifications" aria-live="polite"></ol>
${path === '/showcase/' ? '<script src="/showcase.js" defer></script>' : ''}
${path === '/icons/' ? '<script src="/icon-showcase.js" defer></script>' : ''}
${path === '/stats/' ? '<script src="/stats.js" defer></script>' : ''}
</body>
</html>
`;
}
