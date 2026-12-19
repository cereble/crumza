import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';
import { COMPONENTS } from '../src/docs/components/index.ts';
import { iconSheet } from '../src/docs/icons/assets.ts';
import { ICONS } from '../src/docs/icons/index.ts';
import { componentMarkdown, iconMarkdown } from '../src/docs/markdown.ts';
import { docsPages } from '../src/docs/pages.ts';
import { page } from '../src/layout.ts';
import { about } from '../src/pages/about.ts';
import { compareShadcn } from '../src/pages/compare.ts';
import { desktop, desktopFrames } from '../src/pages/desktop.ts';
import { home } from '../src/pages/home.ts';
import { WALL } from '../src/pages/icon-band.ts';
import { iconShowcase, iconStageData, restingIconStyles } from '../src/pages/icon-showcase.ts';
import { notFound } from '../src/pages/not-found.ts';
import { showcase } from '../src/pages/showcase.ts';
import { DEFINITION, GITHUB, NAME, NPM, ONE_LINER, url, VERSION } from '../src/site.ts';
import { playgroundArt } from './playground-art.ts';

const root = new URL('../', import.meta.url).pathname;
const repo = new URL('../../../', import.meta.url).pathname;
const out = join(root, 'dist');

// The site takes Crumza the way any project does: the CLI copies every component, and the brand recipe, into src/crumza.
const cli = join(repo, 'packages/crumza/src/bin.ts');
const crumza = (...args: string[]): void => {
  execFileSync(process.execPath, [cli, ...args], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
};
rmSync(join(root, 'src/crumza'), { recursive: true, force: true });
// --no-agents: this repository keeps its own AGENTS.md, so the site gets no Crumza section of its own.
crumza(
  'init',
  '--yes',
  '--force',
  '--framework',
  'html',
  '--typescript',
  '--brand',
  'plain',
  '--dir',
  'src/crumza',
  '--no-agents',
);
crumza('add', '--all', '--yes');
crumza('add', 'brand', '--yes');

// Every icon's motion is a stylesheet of its own, and there are hundreds. The site's pages load the kit without
// them; the icon pages add them in a second stylesheet, so no other page carries their weight.
const kit = readFileSync(join(root, 'src/crumza/crumza.css'), 'utf8').split('\n');
const isIcon = (line: string): boolean =>
  line.startsWith('@import "./icons/') && line !== '@import "./icons/icon.css";';
writeFileSync(join(root, 'src/crumza/site-kit.css'), kit.filter((line) => !isIcon(line)).join('\n'));
const motionSheets: Record<string, string> = {};
const groups = new Map<string, string[]>();
for (const doc of ICONS) {
  const name = iconSheet(doc).slice(1, -4);
  const entries = groups.get(name) ?? [];
  entries.push(`@import "./icons/${doc.slug}.css";`);
  groups.set(name, entries);
}
for (const [name, entries] of groups) {
  const file = join(root, 'src/crumza', `site-${name.split('/').pop()}.css`);
  writeFileSync(file, ['@layer crumza.tokens, crumza.base, crumza.components;', ...entries, ''].join('\n'));
  motionSheets[name] = file;
}
// The home page's icon wall loads the motion of its own few icons alone.
const homeIcons = join(root, 'src/crumza/site-home-icons.css');
writeFileSync(
  homeIcons,
  [
    '@layer crumza.tokens, crumza.base, crumza.components;',
    ...WALL.map((slug) => `@import "./icons/${slug}.css";`),
    '',
  ].join('\n'),
);
// The icon showcase draws its field before that motion arrives, so its own stylesheet carries how the icons rest.
writeFileSync(join(root, 'src/crumza/site-icons-rest.css'), restingIconStyles());

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const target = ['chrome123', 'edge123', 'safari17.5', 'firefox128'];
await Promise.all([
  build({
    // Every page loads site.js; the home page adds home.js (the sculpture, the playground and the player), the
    // showcase showcase.js and the icon showcase icon-showcase.js, so no other page carries their code.
    entryPoints: {
      desktop: join(root, 'src/desktop.ts'),
      site: join(root, 'src/main.ts'),
      home: join(root, 'src/home.ts'),
      transitions: join(root, 'src/transitions.ts'),
      showcase: join(root, 'src/showcase.ts'),
      'icon-showcase': join(root, 'src/icon-showcase.ts'),
    },
    bundle: true,
    format: 'iife',
    minify: true,
    sourcemap: true,
    target,
    outdir: out,
    logLevel: 'warning',
  }),
  build({
    entryPoints: {
      desktop: join(root, 'src/apps/apps.css'),
      site: join(root, 'src/site.css'),
      playground: join(root, 'src/pages/playground.css'),
      gallery: join(root, 'src/docs/miniatures.css'),
      showcase: join(root, 'src/pages/showcase.css'),
      'icon-showcase': join(root, 'src/pages/icon-showcase.css'),
      'icons/rest': join(root, 'src/crumza/site-icons-rest.css'),
      'icons/home': homeIcons,
      ...motionSheets,
    },
    bundle: true,
    minify: true,
    target,
    outdir: out,
    logLevel: 'warning',
  }),
]);

// An open tab may outlive a build. Keep lazy drawings, styles and the player on
// one revision. A mixed response must never replace the drawing in the page.
const stageFiles = iconStageData();
const digest = createHash('sha256');
for (const name of [
  'site.css',
  'site.js',
  'icon-showcase.css',
  'icon-showcase.js',
  'icons/rest.css',
  'icons/home.css',
  ...Object.keys(motionSheets)
    .sort()
    .map((key) => `${key}.css`),
]) {
  digest.update(readFileSync(join(out, name)));
}
for (const [, json] of stageFiles) digest.update(json);
const revision = digest.digest('hex').slice(0, 16);
const versioned = (text: string): string =>
  text
    .replace(
      /"(\/(?:site\.(?:css|js)|icon-showcase\.(?:css|js)|icons\/(?:rest|home|motion\/[\w-]+)\.css))"/g,
      `"$1?v=${revision}"`,
    )
    .replace('data-icon-stage data-icon-data=', `data-icon-stage data-icon-revision="${revision}" data-icon-data=`);

// The icons are the docs' own, with the few the site adds.
const docsHtml = readFileSync(join(repo, 'apps/docs/index.html'), 'utf8');
const docsSprite = /<svg width="0" height="0"[^>]*>[\s\S]*?<\/svg>/.exec(docsHtml)?.[0] ?? '';
const extra = [
  '<symbol id="i-book" viewBox="0 0 24 24"><path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v13H6.5A1.5 1.5 0 0 0 5 18.5zM5 18.5A1.5 1.5 0 0 0 6.5 20H19"/></symbol>',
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
    sources: [
      'apps/site/src/pages/home.ts',
      'apps/site/src/pages/playground.ts',
      'apps/site/src/motion/playground.ts',
      'apps/site/src/motion/examples.ts',
      'apps/site/src/motion/player.ts',
      'apps/site/scripts/playground-art.ts',
      'apps/site/src/site.ts',
    ],
  },
  {
    path: '/showcase/',
    file: 'showcase/index.html',
    html: page({
      path: '/showcase/',
      title: 'Showcase',
      description:
        'Explore Crumza in a live desktop editor, an interactive sculpture portfolio, an inbox and a dashboard.',
      crumbs: [
        [NAME, '/'],
        ['Showcase', '/showcase/'],
      ],
      body: showcase,
      sprite,
    }),
    sources: ['apps/site/src/pages/showcase.ts', 'apps/site/src/pages/board.ts'],
  },
  {
    path: '/icons/',
    file: 'icons/index.html',
    html: page({
      path: '/icons/',
      title: 'Animated icons',
      description:
        'Every animated icon in Crumza in one field that plays as you pass. Search them, open one large, tune its size, style, colour and speed, and see its parts move.',
      crumbs: [
        [NAME, '/'],
        ['Icons', '/icons/'],
      ],
      body: iconShowcase(),
      sprite,
    }),
    sources: [
      'apps/site/src/pages/icon-showcase.ts',
      'apps/site/src/pages/icon-showcase.css',
      'apps/site/src/pages/icon-code.ts',
      'apps/site/src/motion/icon-field.ts',
      'apps/site/src/motion/icon-stage.ts',
      'apps/site/src/motion/icon-player.ts',
      'apps/site/src/docs/icons/index.ts',
    ],
  },
  {
    path: '/showcase/desktop/',
    file: 'showcase/desktop/index.html',
    html: page({
      path: '/showcase/desktop/',
      title: 'Desktop playground',
      description: 'Try sixteen desktop components in five working sample apps, from an editor to a spreadsheet.',
      crumbs: [
        [NAME, '/'],
        ['Showcase', '/showcase/'],
        ['Desktop playground', '/showcase/desktop/'],
      ],
      body: desktop,
      sprite,
    }),
    sources: ['apps/site/src/pages/desktop.ts', 'apps/site/src/desktop-parts.ts'],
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
    sources: ['apps/site/src/pages/compare.ts'],
  },
];
for (const { file, html } of pages) {
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), versioned(html));
}
for (const { file, html } of desktopFrames(sprite)) writeFileSync(join(out, 'showcase/desktop', file), html);
// What the icon showcase's stage shows of each icon, a small file apiece, fetched once someone shows interest in it.
for (const [href, json] of stageFiles) {
  mkdirSync(dirname(join(out, href)), { recursive: true });
  writeFileSync(join(out, href), versioned(JSON.stringify({ ...JSON.parse(json), revision })));
}
writeFileSync(
  join(out, '404.html'),
  page({ path: '/404.html', title: 'Page not found', noindex: true, body: notFound, sprite }),
);

// The docs: the guides, the components index and a page for every component, in the site's own layout.
const docs = docsPages();
for (const doc of docs) {
  const file = join(out, doc.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    versioned(
      page({
        path: doc.path,
        title: doc.title,
        description: doc.description,
        crumbs: [[NAME, '/'], ...doc.crumbs],
        body: doc.body,
        sprite,
        styles: doc.styles ?? [],
      }),
    ),
  );
}

mkdirSync(join(out, 'art'), { recursive: true });
for (const [name, svg] of Object.entries(playgroundArt)) writeFileSync(join(out, 'art', `${name}.svg`), svg);

// Public files: icons, the manifest and the share images.
cpSync(join(root, 'public'), out, { recursive: true });

// Resolve all source dates in one pass. A per-page git process becomes costly for hundreds of icons.
const sitemapPages = [...pages, ...docs];
const dates = new Map<string, string>();
try {
  const history = execFileSync('git', ['log', '--no-renames', '--format=@%cs', '--name-only', '--', 'apps/site'], {
    cwd: repo,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
  let date = '';
  for (const line of history.split('\n')) {
    if (line.startsWith('@')) date = line.slice(1);
    else if (line && !dates.has(line)) dates.set(line, date);
  }
} catch {
  // Source archives and builds without Git use today's date.
}
const lastmod = (sources: readonly string[]): string =>
  sources
    .map((source) => dates.get(source) ?? '')
    .sort()
    .at(-1) || new Date().toISOString().slice(0, 10);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages.map(({ path, sources }) => `  <url><loc>${url(path)}</loc><lastmod>${lastmod(sources)}</lastmod></url>`).join('\n')}
</urlset>
`,
);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`);

// For coding agents that read them: what Crumza is and where its pages are, then the same with every component's docs
// in full, in the Markdown `npx crumza view` prints.
const intro = `# ${NAME}

> ${ONE_LINER}

${DEFINITION} Version ${VERSION} (alpha), open source under the MIT licence.
Package: ${NPM} - Source: ${GITHUB}

## Start

- \`npx crumza init\`: sets up crumza.json, the core styles and the brand in theme.css, and a Crumza section in AGENTS.md.
- \`npx crumza add <names>\`: copies components into src/crumza, with what they need.
- \`npx crumza view <name>\`: a component's docs, with its props, HTML attributes, keys and an example.
- \`npx crumza list\`, \`diff\`, \`info --json\`: for people and agents.
- \`npx crumza mcp\`: an MCP server, so coding agents can search, view and add.
`;
writeFileSync(
  join(out, 'llms.txt'),
  `${intro}
## Pages

- [Home](${url('/')}): what Crumza is, live.
- [Docs](${url('/docs/')}): introduction, installation, Tailwind, theming, dark mode, the CLI.
- [Components](${url('/docs/components/')}): every component, with examples in React and HTML and its props.
- [Icons](${url('/icons/')}): every animated icon in one field that plays as you pass, each open on a stage with its code.
- [Icon docs](${url('/docs/icons/')}): animated icons, with their designs, examples in React and HTML and their props.
- [Every component's docs in one file](${url('/llms-full.txt')}): props, HTML attributes, keys and an example each.
- [Crumza and shadcn/ui](${url('/compare/shadcn-ui/')}): how they differ and when to pick each.
- [Showcase](${url('/showcase/')}): a tour of eleven app screens.
- [Desktop playground](${url('/showcase/desktop/')}): sixteen plain HTML components in five apps.
- [About](${url('/about/')}): what it is, what it promises, questions.
`,
);
writeFileSync(
  join(out, 'llms-full.txt'),
  `${[intro.trimEnd(), ...COMPONENTS.map(componentMarkdown), iconMarkdown(ICONS)].join('\n\n')}\n`,
);

console.log(
  `site: ${pages.length} pages and ${docs.length} docs pages, sitemap, robots.txt, llms.txt and llms-full.txt in apps/site/dist`,
);
