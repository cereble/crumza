import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';
import { page } from '../src/layout.ts';
import { about } from '../src/pages/about.ts';
import { compareShadcn } from '../src/pages/compare.ts';
import { home } from '../src/pages/home.ts';
import { notFound } from '../src/pages/not-found.ts';
import { DEFINITION, GITHUB, NAME, NPM, ONE_LINER, url, VERSION } from '../src/site.ts';

const root = new URL('../', import.meta.url).pathname;
const repo = new URL('../../../', import.meta.url).pathname;
const out = join(root, 'dist');

// The site takes Crumza the way any project does: the CLI copies every component, and the brand recipe, into src/crumza.
const cli = join(repo, 'packages/crumza/src/bin.ts');
const crumza = (...args: string[]): void => {
  execFileSync(process.execPath, [cli, ...args], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
};
rmSync(join(root, 'src/crumza'), { recursive: true, force: true });
crumza('init', '--yes', '--force', '--framework', 'html', '--typescript', '--dir', 'src/crumza');
crumza('add', '--all', '--yes');
crumza('add', 'brand', '--yes');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const target = ['chrome123', 'edge123', 'safari17.5', 'firefox128'];
await Promise.all([
  build({
    entryPoints: { site: join(root, 'src/main.ts') },
    bundle: true,
    format: 'iife',
    minify: true,
    sourcemap: true,
    target,
    outdir: out,
    logLevel: 'warning',
  }),
  build({
    entryPoints: { site: join(root, 'src/site.css') },
    bundle: true,
    minify: true,
    target,
    outdir: out,
    logLevel: 'warning',
  }),
]);

// The icons are the docs' own, with the few the site adds.
const docsHtml = readFileSync(join(repo, 'apps/docs/index.html'), 'utf8');
const docsSprite = /<svg width="0" height="0"[^>]*>[\s\S]*?<\/svg>/.exec(docsHtml)?.[0] ?? '';
const extra = [
  '<symbol id="i-home" viewBox="0 0 24 24"><path d="M4 10.5L12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></symbol>',
  '<symbol id="i-book" viewBox="0 0 24 24"><path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v13H6.5A1.5 1.5 0 0 0 5 18.5zM5 18.5A1.5 1.5 0 0 0 6.5 20H19"/></symbol>',
  '<symbol id="i-columns" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M12 5v14"/></symbol>',
  '<symbol id="i-github" viewBox="0 0 24 24"><path d="M9 19c-4.5 1.4-4.5-2.2-6.3-2.7M15 21v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.2 5.4 2.5 5.4 2.5a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 4 9.1c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3V21"/></symbol>',
  '<symbol id="i-replay" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.7h3.7"/></symbol>',
].join('\n  ');
const sprite = docsSprite.replace('</svg>', `  ${extra}\n</svg>`);

interface Page {
  readonly path: string;
  readonly file: string;
  readonly html: string;
  /** Sources whose last commit dates the page, for the sitemap. */
  readonly sources: readonly string[];
}
const pages: Page[] = [
  {
    path: '/',
    file: 'index.html',
    html: page({ path: '/', body: home, sprite }),
    sources: ['apps/site/src/pages/home.ts'],
  },
  {
    path: '/about/',
    file: 'about/index.html',
    html: page({
      path: '/about/',
      title: 'About',
      description: `${DEFINITION.split('. ')[0]}. What it is, what it promises, and how it works.`,
      crumbs: [
        [NAME, '/'],
        ['About', '/about/'],
      ],
      body: about,
      sprite,
    }),
    sources: ['apps/site/src/pages/about.ts'],
  },
  {
    path: '/compare/shadcn-ui/',
    file: 'compare/shadcn-ui/index.html',
    html: page({
      path: '/compare/shadcn-ui/',
      title: 'Crumza and shadcn/ui compared',
      description:
        'Crumza and shadcn/ui both copy components into your project. How they differ in theming, styling, behaviour, frameworks, motion and maturity, and when to pick each.',
      crumbs: [
        [NAME, '/'],
        ['Crumza and shadcn/ui', '/compare/shadcn-ui/'],
      ],
      body: compareShadcn,
      sprite,
    }),
    sources: ['apps/site/src/pages/compare.ts', 'apps/site/src/pages/home.ts'],
  },
];
for (const { file, html } of pages) {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), html);
}
writeFileSync(
  join(out, '404.html'),
  page({ path: '/404.html', title: 'Page not found', noindex: true, body: notFound, sprite }),
);

// The component docs live under /docs/, built by the docs app, with the head tags a page of this site carries.
const docsDir = join(repo, 'apps/docs');
if (!existsSync(join(docsDir, 'dist/docs.js')))
  throw new Error('Build the docs first: pnpm --filter @crumza/docs build');
mkdirSync(join(out, 'docs'), { recursive: true });
cpSync(join(docsDir, 'dist'), join(out, 'docs/dist'), { recursive: true });
const docsHead = [
  `<link rel="canonical" href="${url('/docs/')}">`,
  `<meta name="description" content="Every Crumza component, live: buttons, forms, navigation, overlays and display, with their props. ${ONE_LINER}">`,
  `<meta property="og:site_name" content="${NAME}">`,
  `<meta property="og:title" content="Components | ${NAME}">`,
  `<meta property="og:url" content="${url('/docs/')}">`,
  `<meta property="og:image" content="${url('/og.png')}">`,
  '<link rel="icon" type="image/svg+xml" href="/favicon.svg">',
].join('\n');
writeFileSync(
  join(out, 'docs/index.html'),
  docsHtml
    .replace('<title>Crumza components</title>', `<title>Components | ${NAME}</title>\n${docsHead}`)
    .replace('href="https://github.com/cereble/crumza"', `href="${GITHUB}"`),
);

// Public files: icons, the manifest and the share images.
cpSync(join(root, 'public'), out, { recursive: true });

// Honest lastmod: the last commit that changed a page's sources, or today for a page not committed yet.
const lastmod = (sources: readonly string[]): string => {
  const dates = sources
    .map((source) => {
      try {
        return execFileSync('git', ['log', '-1', '--format=%cs', '--', source], { cwd: repo, encoding: 'utf8' }).trim();
      } catch {
        return '';
      }
    })
    .filter(Boolean)
    .sort();
  return dates.at(-1) || new Date().toISOString().slice(0, 10);
};
const sitemapPages = [...pages, { path: '/docs/', sources: ['apps/docs/index.html'] }];
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages.map(({ path, sources }) => `  <url><loc>${url(path)}</loc><lastmod>${lastmod(sources)}</lastmod></url>`).join('\n')}
</urlset>
`,
);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`);

// For coding agents that read it: what Crumza is and where its pages are.
writeFileSync(
  join(out, 'llms.txt'),
  `# ${NAME}

> ${ONE_LINER}

${DEFINITION} Version ${VERSION} (alpha), open source under the MIT licence.
Package: ${NPM} - Source: ${GITHUB}

## Start

- \`npx crumza init\`: sets up crumza.json, the core styles and the brand in theme.css.
- \`npx crumza add <names>\`: copies components into src/crumza, with what they need.
- \`npx crumza list\`, \`view <name>\`, \`diff\`, \`info --json\`: for people and agents.

## Pages

- [Home](${url('/')}): what Crumza is, live.
- [Components](${url('/docs/')}): every component with its props.
- [Crumza and shadcn/ui](${url('/compare/shadcn-ui/')}): how they differ and when to pick each.
- [About](${url('/about/')}): what it is, what it promises, questions.
`,
);

console.log(`site: ${pages.length + 1} pages, docs, sitemap, robots.txt and llms.txt in apps/site/dist`);
