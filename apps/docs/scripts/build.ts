import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('../', import.meta.url).pathname;

// The docs take Crumza the way any project does: the CLI copies every item into src/crumza, from the registry the
// crumza package was just built with. So every docs build also proves the CLI and the registry.
const cli = new URL('../../../packages/crumza/src/bin.ts', import.meta.url).pathname;
const crumza = (...args: string[]): void => {
  execFileSync(process.execPath, [cli, ...args], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] });
};
rmSync(`${root}src/crumza`, { recursive: true, force: true });
crumza('init', '--yes', '--force', '--framework', 'html', '--typescript', '--dir', 'src/crumza');
crumza('add', '--all', '--yes');

// The docs open straight from disk, where module scripts are blocked, so everything is bundled into classic files.
const target = ['chrome123', 'edge123', 'safari17.5', 'firefox128'];
rmSync(`${root}dist`, { recursive: true, force: true });
await Promise.all([
  build({
    entryPoints: { docs: `${root}src/main.ts` },
    bundle: true,
    format: 'iife',
    minify: true,
    sourcemap: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
  build({
    entryPoints: { docs: `${root}docs.css` },
    bundle: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
  // The desktop playgrounds: whole app windows built from the desktop parts.
  build({
    entryPoints: {
      desktop: `${root}src/desktop.ts`,
      design: `${root}src/design.ts`,
      'docs-app': `${root}src/docs.ts`,
      sheets: `${root}src/sheets.ts`,
      slides: `${root}src/slides.ts`,
      harbor: `${root}src/harbor.ts`,
    },
    bundle: true,
    format: 'iife',
    minify: true,
    sourcemap: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
  build({
    entryPoints: { desktop: `${root}desktop.css` },
    bundle: true,
    target,
    outdir: `${root}dist`,
    logLevel: 'warning',
  }),
]);

// The playground shares the catalog's icons.
const catalog = readFileSync(`${root}index.html`, 'utf8');
const sprite = /<svg width="0" height="0"[^>]*>[\s\S]*?<\/svg>/.exec(catalog)?.[0] ?? '';

// The other apps come from the site's own modules, so the home page and the playgrounds show the same windows.
const { editorApp } = await import('../../site/src/apps/editor.ts');
const { designApp } = await import('../../site/src/apps/design.ts');
const { docsApp } = await import('../../site/src/apps/docs.ts');
const { sheetsApp } = await import('../../site/src/apps/sheets.ts');
const { slidesApp } = await import('../../site/src/apps/slides.ts');
const { dashboardApp } = await import('../../site/src/apps/dashboard.ts');
const shell = (title: string, body: string, script: string): string => `<!doctype html>
<html lang="en" data-cz-corners="squircle" data-cz-density="desktop">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Crumza desktop</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..500&family=Geist+Mono:wght@400..500&display=swap">
<link rel="stylesheet" href="desktop.css">
<script>
  try {
    const root = document.documentElement;
    root.dataset.czCorners = localStorage.getItem('cz-corners') || 'squircle';
    root.dataset.mode = localStorage.getItem('cz-mode') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  } catch {}
</script>
</head>
<body>
${sprite}
<div class="win-app">${body}</div>
<script src="${script}"></script>
</body>
</html>
`;
writeFileSync(`${root}dist/desktop.html`, shell('Editor', editorApp('editor'), 'desktop.js'));
writeFileSync(`${root}dist/design.html`, shell('Design', designApp('design'), 'design.js'));
writeFileSync(`${root}dist/docs-app.html`, shell('Docs', docsApp('docs'), 'docs-app.js'));
writeFileSync(`${root}dist/sheets.html`, shell('Sheets', sheetsApp('sheets'), 'sheets.js'));
writeFileSync(`${root}dist/slides.html`, shell('Slides', slidesApp('slides'), 'slides.js'));
writeFileSync(`${root}dist/harbor.html`, shell('Harbor', dashboardApp('harbor'), 'harbor.js'));
