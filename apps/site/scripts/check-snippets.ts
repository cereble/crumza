import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { COMPONENTS } from '../src/docs/components/index.ts';
import { GUIDES } from '../src/docs/guides/index.ts';
import { reactName } from '../src/docs/icons/assets.ts';
import { iconExamples } from '../src/docs/icons/examples.ts';
import { ICONS } from '../src/docs/icons/index.ts';
import { addItems, kit } from '../src/docs/kit.ts';
import { dedent } from '../src/docs/render.ts';
import type { ComponentDoc } from '../src/docs/types.ts';
import { DEFAULTS, type IconLook, reactCode, STAGE_LOOK } from '../src/pages/icon-code.ts';

// Every React example in the docs is compiled against the real components, as the CLI installs them, so an example
// can never show a prop or an export that does not exist. A component page's examples are compiled against only the
// items its add line installs, with what those bring, so an example that needs an item the line leaves out fails here
// instead of in a project. With file arguments, only the component docs in those files are checked:
// node scripts/check-snippets.ts src/docs/components/dialog.ts
const repo = new URL('../../../', import.meta.url).pathname;
const react = join(repo, 'apps/react');
const installed = join(react, 'src/crumza');
if (!existsSync(join(installed, 'components'))) {
  throw new Error('The React app has no components yet: pnpm --filter @crumza/react-check build');
}

const files = process.argv.slice(2);
const docs: ComponentDoc[] = [];
for (const file of files) {
  const module = (await import(pathToFileURL(resolve(file)).href)) as Record<string, unknown>;
  for (const value of Object.values(module)) {
    if (value && typeof value === 'object' && 'examples' in value && 'slug' in value) docs.push(value as ComponentDoc);
  }
}
const pages = files.length > 0 ? docs : COMPONENTS;

/** A snippet: its file name in the run's folder, and its source, imports already pointing where it is compiled. */
type Snippet = readonly [file: string, source: string];

// Each page gets a folder of its own holding a crumza folder with only what its add line installs in a React project.
const own: Snippet[] = pages.flatMap((doc) =>
  doc.examples.map((example, i) => [`${doc.slug}/snippet-${i}.tsx`, example.react] as const),
);
// The rest is compiled against the React app's whole crumza folder.
const whole = (file: string, source: string): Snippet =>
  [`all/snippet-${file}.tsx`, source.replace(/from '\.\/crumza\//g, "from '../../src/crumza/")] as const;
const shared: Snippet[] = [
  // The icon pages' examples are written from each icon's designs, so every icon is checked the same way.
  ...(files.length > 0 ? [] : ICONS).flatMap((doc) =>
    iconExamples(doc).map((example, i) => whole(`icon-${doc.slug}-${i}`, example.react)),
  ),
  ...(files.length > 0 ? [] : GUIDES).flatMap((guide) =>
    (guide.snippets ?? []).map((source, i) => whole(`guide-${guide.slug}-${i}`, source)),
  ),
  // The icon showcase writes its React as the stage changes: each way an icon plays, plain and with every look set,
  // for each design of an icon that has three.
  ...(files.length > 0 ? [] : stageSnippets()).map(([file, source]) => whole(file, source)),
];
const snippets = [...own, ...shared];

function stageSnippets(): [string, string][] {
  const doc = ICONS.find((icon) => icon.designs.length === 3);
  if (!doc) return [];
  const looks: IconLook[] = [
    DEFAULTS,
    STAGE_LOOK,
    { ...STAGE_LOOK, plays: 'loop', variant: 'fill', speed: 1.5, colour: '#8343ee' },
    { ...DEFAULTS, plays: 'press' },
    { ...STAGE_LOOK, plays: 'press', variant: 'fill', speed: 0.5, colour: '#ff6027' },
  ];
  return looks.flatMap((look, i) =>
    doc.designs.map(
      (design, j) =>
        [
          `stage-${doc.slug}-${j}-${i}`,
          reactCode({ slug: doc.slug, name: doc.name, component: reactName(doc, design), markup: '' }, look),
        ] as [string, string],
    ),
  );
}

// A folder and a project of this run's own, outside the app's sources, so runs side by side, and the app's own type
// check, never see each other's files.
const name = `docs-snippets-${process.pid}`;
const dir = join(react, name);
const project = join(react, `tsconfig.${name}.json`);
let failed = false;
try {
  const { items } = kit();
  for (const doc of pages) {
    const add = addItems(doc.items ?? [doc.slug], doc.examples);
    for (const item of kit().closure(add)) {
      for (const file of items.get(item)?.files ?? []) {
        if (file.framework === 'html' || !/\.tsx?$/.test(file.path)) continue;
        const from = join(installed, file.path);
        if (!existsSync(from))
          throw new Error(`The React app has no ${file.path}: pnpm --filter @crumza/react-check build`);
        const to = join(dir, doc.slug, 'crumza', file.path);
        mkdirSync(dirname(to), { recursive: true });
        copyFileSync(from, to);
      }
    }
  }
  for (const [file, source] of snippets) {
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    writeFileSync(join(dir, file), `${dedent(source)}\n`);
  }
  writeFileSync(project, JSON.stringify({ extends: './tsconfig.json', include: [name] }));
  // A check that sees no examples passes by saying nothing, so first make sure it sees every one.
  const seen = execFileSync('pnpm', ['exec', 'tsc', '-p', project, '--listFilesOnly'], { cwd: react, encoding: 'utf8' })
    .split('\n')
    .filter((line) => line.includes(`/${name}/`) && /\/snippet-[^/]+\.tsx$/.test(line)).length;
  if (seen !== snippets.length) throw new Error(`TypeScript sees ${seen} of the ${snippets.length} examples.`);
  execFileSync('pnpm', ['exec', 'tsc', '-p', project, '--noEmit'], { cwd: react, stdio: 'inherit' });
} catch (error) {
  if (error instanceof Error && !('status' in error)) console.error(error.message);
  failed = true;
} finally {
  rmSync(dir, { recursive: true, force: true });
  rmSync(project, { force: true });
}
if (failed) {
  console.error(
    `snippets: the errors above are in ${snippets.length} React examples (<page>/snippet-<example>.tsx, each page with only the items its add line installs)`,
  );
  process.exit(1);
}
console.log(`snippets: ${snippets.length} React examples compile, each page's with only what its add line installs`);
