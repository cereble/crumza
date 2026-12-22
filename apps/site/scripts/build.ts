import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { build, type Metafile } from 'esbuild';
import { esbuildTargets } from '../../../packages/ui/scripts/targets.ts';
import { COMPONENTS } from '../src/docs/components/index.ts';
import { GUIDES } from '../src/docs/guides/index.ts';
import { iconSheet } from '../src/docs/icons/assets.ts';
import { ICONS } from '../src/docs/icons/index.ts';
import { searchIndex } from '../src/docs/layout.ts';
import { componentMarkdown, guideItems, iconMarkdown, itemDocs } from '../src/docs/markdown.ts';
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
import { stats } from '../src/pages/stats.ts';
import { DEFINITION, GITHUB, NAME, NPM, ONE_LINER, url, VERSION } from '../src/site.ts';
import { cspHashes, headersFile } from './headers.ts';
import { playgroundArt } from './playground-art.ts';
import { type BuildStamp, countPages, filesIn, gitState, registryDigest } from './stamp.ts';

const root = new URL('../', import.meta.url).pathname;
const repo = new URL('../../../', import.meta.url).pathname;
const dist = join(root, 'dist');
// The build writes a folder of its own and swaps it in whole at the end, so a build that fails part way leaves the
// last good dist as it was, never half of one that a deploy would then ship.
const cache = join(root, 'node_modules/.cache/crumza-site');
const out = join(cache, 'next');
const previous = join(cache, 'previous');

// The site takes Crumza the way any project does: the CLI copies every component, and the brand recipe, into src/crumza.
const cli = join(repo, 'packages/crumza/src/bin.ts');
const registry = join(repo, 'packages/crumza/registry');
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
// --all brings every component and library, --icons every icon.
crumza('add', '--all', '--icons', '--yes');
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

rmSync(cache, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
try {
  await site();
  // The swap: the old dist steps aside, the new one takes its name, and the old one goes.
  if (existsSync(dist)) renameSync(dist, previous);
  renameSync(out, dist);
  rmSync(cache, { recursive: true, force: true });
} catch (error) {
  // The last good dist stays, put back if the swap itself failed half way.
  if (!existsSync(dist) && existsSync(previous)) renameSync(previous, dist);
  rmSync(out, { recursive: true, force: true });
  throw error;
}

async function site(): Promise<void> {
  // Bundles and stylesheets carry a hash of their content in their names, under /assets/, so they are cached for good
  // (_headers says so) and a page always gets the files it was built with. Pages name them by their plain address,
  // such as /site.css, and the build writes the hashed one in its place.
  const assets = join(out, 'assets');
  const target = esbuildTargets();
  const hashed = { outdir: assets, entryNames: '[dir]/[name]-[hash]', metafile: true, absWorkingDir: root } as const;
  const [scripts, styles, restore] = await Promise.all([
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
        stats: join(root, 'src/stats.ts'),
      },
      bundle: true,
      format: 'iife',
      minify: true,
      sourcemap: true,
      target,
      logLevel: 'warning',
      ...hashed,
    }),
    build({
      entryPoints: {
        desktop: join(root, 'src/apps/apps.css'),
        site: join(root, 'src/site.css'),
        playground: join(root, 'src/pages/playground.css'),
        gallery: join(root, 'src/docs/miniatures.css'),
        showcase: join(root, 'src/pages/showcase.css'),
        'icon-showcase': join(root, 'src/pages/icon-showcase.css'),
        stats: join(root, 'src/pages/stats.css'),
        'icons/rest': join(root, 'src/crumza/site-icons-rest.css'),
        'icons/home': homeIcons,
        ...motionSheets,
      },
      bundle: true,
      minify: true,
      target,
      logLevel: 'warning',
      ...hashed,
    }),
    // The icon showcase's first lines, inlined in its page.
    build({
      entryPoints: [join(root, 'src/icon-restore.ts')],
      bundle: true,
      format: 'iife',
      minify: true,
      target,
      write: false,
      logLevel: 'warning',
    }),
  ]);
  const named = new Map<string, string>();
  for (const { metafile } of [scripts, styles] as { metafile: Metafile }[]) {
    for (const output of Object.keys(metafile.outputs)) {
      const path = relative(assets, resolve(root, output)).split(sep).join('/');
      if (path.endsWith('.map')) continue;
      const plain = path.replace(/-[A-Z0-9]{8}(\.\w+)$/, '$1');
      if (plain === path) throw new Error(`No content hash in ${path}`);
      named.set(`/${plain}`, `/assets/${path}`);
    }
  }
  const restoreScript = restore.outputFiles[0]?.text.trim() ?? '';
  if (!restoreScript || /<\/script/i.test(restoreScript)) throw new Error('The icon restore script did not bundle');
  // Every quoted plain address of a bundle becomes its hashed one: in an attribute, or in the icon stage's data.
  const addresses = new RegExp(
    `"(${[...named.keys()].map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})"`,
    'g',
  );
  const linked = (text: string): string => text.replace(addresses, (_, path: string) => `"${named.get(path)}"`);

  // What the icon showcase's stage shows of each icon, a small file apiece, fetched once someone shows interest in it.
  // Its revision is the page's too: an old tab that meets newer data keeps its own drawing and offers a reload.
  const stageFiles = iconStageData().map(([href, json]) => [href, linked(json)] as const);
  const digest = createHash('sha256');
  for (const [, json] of stageFiles) digest.update(json);
  const revision = digest.digest('hex').slice(0, 16);
  for (const [href, json] of stageFiles) {
    mkdirSync(dirname(join(out, href)), { recursive: true });
    writeFileSync(join(out, href), JSON.stringify({ ...JSON.parse(json), revision }));
  }

  // The icons are the docs' own, with the few the site adds.
  const docsHtml = readFileSync(join(repo, 'apps/docs/index.html'), 'utf8');
  const docsSprite = /<svg width="0" height="0"[^>]*>[\s\S]*?<\/svg>/.exec(docsHtml)?.[0];
  if (!docsSprite) throw new Error('No icon sprite in apps/docs/index.html: the site would draw no icons');
  const extra = [
    '<symbol id="i-book" viewBox="0 0 24 24"><path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v13H6.5A1.5 1.5 0 0 0 5 18.5zM5 18.5A1.5 1.5 0 0 0 6.5 20H19"/></symbol>',
    '<symbol id="i-github" viewBox="0 0 24 24"><path d="M9 19c-4.5 1.4-4.5-2.2-6.3-2.7M15 21v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.2 5.4 2.5 5.4 2.5a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 4 9.1c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3V21"/></symbol>',
    '<symbol id="i-replay" viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.7h3.7"/></symbol>',
  ].join('\n  ');
  const sprite = docsSprite.replace('</svg>', `  ${extra}\n</svg>`);

  const html: string[] = [];
  const write = (file: string, text: string): void => {
    const path = join(out, file);
    mkdirSync(dirname(path), { recursive: true });
    const page = linked(text);
    writeFileSync(path, page);
    html.push(page);
  };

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
          'Five live desktop apps made from Crumza alone: a code editor, a design tool, a document, a spreadsheet and slides.',
        crumbs: [
          [NAME, '/'],
          ['Showcase', '/showcase/'],
        ],
        body: showcase,
        sprite,
      }),
      sources: [
        'apps/site/src/pages/showcase.ts',
        'apps/site/src/pages/showcase.css',
        'apps/site/src/motion/showcase.ts',
      ],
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
        body: iconShowcase({ restore: restoreScript, revision }),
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
  for (const { file, html: text } of pages) write(file, text);
  for (const { file, html: text } of desktopFrames(sprite)) write(join('showcase/desktop', file), text);
  write('404.html', page({ path: '/404.html', title: 'Page not found', noindex: true, body: notFound, sprite }));
  write('stats/index.html', page({ path: '/stats/', title: 'Numbers', noindex: true, body: stats, sprite }));

  // The docs: the guides, the components index and a page for every component, in the site's own layout. A page with
  // a Markdown copy carries it beside itself, as index.md, for coding agents.
  const docs = docsPages();
  for (const doc of docs) {
    write(
      join(doc.path, 'index.html'),
      page({
        path: doc.path,
        title: doc.title,
        description: doc.description,
        crumbs: [[NAME, '/'], ...doc.crumbs],
        body: doc.body,
        sprite,
        styles: doc.styles ?? [],
        ...(doc.markdown ? { markdown: `${doc.path}index.md` } : {}),
      }),
    );
    if (doc.markdown) writeFileSync(join(out, doc.path, 'index.md'), `${doc.markdown.trimEnd()}\n`);
  }

  // The search's pages, fetched the first time someone opens the search, not carried by every page.
  writeFileSync(join(out, 'search.json'), JSON.stringify(searchIndex()));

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

  // For coding agents that read them: what Crumza is and where its pages are, then the same with the docs in full, in
  // the Markdown `npx crumza view` prints: the guides, every component, the libraries and the core, and the icons.
  const intro = `# ${NAME}

> ${ONE_LINER}

${DEFINITION} Version ${VERSION} (beta), open source under the MIT licence.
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

Every docs page has a Markdown copy at its address followed by index.md, such as ${url('/docs/components/button/index.md')}.

- [Home](${url('/')}): what Crumza is, live.
- [Docs](${url('/docs/')}): introduction, installation, Tailwind, theming, dark mode, the CLI.
- [Components](${url('/docs/components/')}): every component, with examples in React and HTML and its props.
- [Icons](${url('/icons/')}): every animated icon in one field that plays as you pass, each open on a stage with its code.
- [Icon docs](${url('/docs/icons/')}): every animated icon, with what moves when it plays, examples in React and HTML and its props.
- [All the docs in one file](${url('/llms-full.txt')}): the guides, every component's props, HTML attributes, keys and examples, the libraries' exports and the core's tokens.
- [Crumza and shadcn/ui](${url('/compare/shadcn-ui/')}): how they differ and when to pick each.
- [Showcase](${url('/showcase/')}): five live desktop apps made from Crumza, and what each is made of.
- [Desktop playground](${url('/showcase/desktop/')}): sixteen plain HTML components in five apps.
- [About](${url('/about/')}): what it is, what it promises, questions.
`,
  );
  const references = itemDocs(COMPONENTS, ICONS);
  const libraries = ['motion', 'theme', 'brand', 'dom', 'react', 'core'].map((name) => {
    const docs = references.get(name);
    if (!docs) throw new Error(`No reference docs for ${name}`);
    return docs;
  });
  writeFileSync(
    join(out, 'llms-full.txt'),
    `${[
      intro.trimEnd(),
      ...guideItems(GUIDES).map((guide) => guide.docs),
      ...COMPONENTS.map(componentMarkdown),
      ...libraries,
      iconMarkdown(ICONS),
    ].join('\n\n')}\n`,
  );

  // The headers Cloudflare sends: a content security policy that names every inline script the pages carry by its
  // hash, and the bundles cached for good.
  writeFileSync(join(out, '_headers'), headersFile(cspHashes(html)));

  // What this build was made from, which the deploy checks before it ships anything.
  const stamp: BuildStamp = { ...gitState(repo), registry: registryDigest(registry), pages: countPages(out) };
  writeFileSync(join(out, '.build.json'), `${JSON.stringify(stamp, null, 2)}\n`);
  // Wrangler uploads every file in dist but these; the stamp is for the deploy, not for visitors.
  writeFileSync(join(out, '.assetsignore'), '.build.json\n');

  console.log(
    `site: ${pages.length} pages and ${docs.length} docs pages, ${filesIn(out).length} files, sitemap, robots.txt, llms.txt and llms-full.txt in apps/site/dist`,
  );
}
