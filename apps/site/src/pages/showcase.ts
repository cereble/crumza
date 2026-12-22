import { designApp } from '../apps/design.ts';
import { docsApp } from '../apps/docs.ts';
import { editorApp } from '../apps/editor.ts';
import { sheetsApp } from '../apps/sheets.ts';
import { slidesApp } from '../apps/slides.ts';
import { desktopParts, type Workspace, workspaces } from '../desktop-parts.ts';
import { COMPONENTS } from '../docs/components/index.ts';
import { iconSvg } from '../docs/icons/assets.ts';
import { ICONS } from '../docs/icons/index.ts';
import { svg } from '../docs/icons.ts';

/** The five apps, in the order the page shows them, one below the other. An app's name here is its place in the address. */
const SHOWCASE_APPS: readonly Workspace[] = ['editor', 'design', 'docs', 'sheets', 'slides'];

/** Each app's animated icon from the kit's set, which plays once as its app comes into view. */
const APP_ICONS: Record<Workspace, string> = {
  editor: 'code',
  design: 'pen-tool',
  docs: 'file-text',
  sheets: 'table',
  slides: 'presentation',
};

const render: Record<Workspace, (id: string) => string> = {
  editor: editorApp,
  design: designApp,
  docs: docsApp,
  sheets: sheetsApp,
  slides: (id) => slidesApp(id, 0),
};

const kbd = (key: string, label = key): string => `<kbd class="cz-kbd" data-key="${key}">${label}</kbd>`;
/** The command key, or Control where a keyboard has that instead (docs/client.ts names it). */
const mod = '<kbd class="cz-kbd" data-key="Meta" data-mod>⌘</kbd>';

/** Three things to do in each app, each true of it, so a visitor knows where to start. */
const TRY: Record<Workspace, readonly [string, string, string]> = {
  editor: [
    `Press ${mod} ${kbd('p', 'P')} for the command palette.`,
    'Drag a tab past its neighbour, or close one.',
    'Right-click a file to rename or delete it.',
  ],
  design: [
    'Drag the X label in the inspector sideways.',
    `Type 240/2 into W and press ${kbd('Enter')}.`,
    'Pick a layer, then change its fill.',
  ],
  docs: [
    `Press ${mod} ${kbd('f', 'F')} and look for invoice.`,
    'Select a few words and make them bold.',
    'Type on the page and watch the word count.',
  ],
  sheets: [
    `Click an amount, then ${kbd('Shift')} click another to add them up.`,
    `Double-click a cell, type and press ${kbd('Enter')}.`,
    'Add a sheet with the plus beside the tabs.',
  ],
  slides: [
    'Drag a slide along the rail to reorder it.',
    `Press Present, then step with ${kbd('ArrowLeft', '←')} ${kbd('ArrowRight', '→')}.`,
    'Rename the slide in the title field.',
  ],
};

/** The class a part's markup always carries, read from its own docs, so a renamed class fails the build. */
const signature = (slug: string): string => {
  const doc = COMPONENTS.find((each) => each.slug === slug);
  const html = doc?.examples[0]?.html ?? '';
  const found = [`cz-${slug}`, `cz-${slug.replaceAll('-', '')}`, /class="(cz-[a-z-]+)/.exec(html)?.[1] ?? ''].find(
    (name) => name && hasClass(html, name),
  );
  if (!found) throw new Error(`The showcase cannot tell which class marks ${slug}.`);
  return found;
};
const hasClass = (html: string, name: string): boolean =>
  new RegExp(`class="(?:[^"]*\\s)?${name}(?:\\s[^"]*)?"`).test(html);

/** The desktop parts an app is made of, read from its markup when the site is built, so the list cannot drift. */
const partsOf = (app: Workspace): readonly (typeof desktopParts)[number][] => {
  const html = render[app](app);
  return desktopParts.filter((part) => hasClass(html, signature(part.slug)));
};

/** Where the playground opens on this app: its first part. */
const playground = (app: Workspace): string =>
  desktopParts.find((part) => part.app === app)?.href ?? '/showcase/desktop/';

const appIcon = (app: Workspace): string => {
  const doc = ICONS.find((icon) => icon.slug === APP_ICONS[app]);
  if (!doc) throw new Error(`The showcase names the icon ${APP_ICONS[app]}, which the kit does not have.`);
  return iconSvg(doc, { size: 32 }).replace(/>\s+</g, '><');
};

const note = (app: Workspace): string => {
  const parts = partsOf(app);
  if (parts.length < 3) throw new Error(`The ${app} app uses fewer than three desktop parts.`);
  return `<div class="show-note" data-note="${app}">
      <section class="show-try" aria-labelledby="show-try-${app}">
        <h3 id="show-try-${app}">Try it</h3>
        <ol>${TRY[app].map((line) => `<li><span>${line}</span></li>`).join('')}</ol>
      </section>
      <section class="show-made" aria-labelledby="show-made-${app}">
        <h3 id="show-made-${app}">Made of</h3>
        <ul>${parts.map((part) => `<li><a class="cz-button" data-variant="soft" data-tone="neutral" href="/docs/components/${part.slug}/">${part.name}</a></li>`).join('')}</ul>
        <a class="more" data-playground href="${playground(app)}">Open it in the playground${svg('arrow')}</a>
      </section>
    </div>`;
};

/**
 * One app: its name, its live window, then what to try in it and what it is made of. The window keeps a desktop's
 * width on a small screen and scrolls sideways in its own box.
 */
const section = (app: Workspace): string =>
  `<section class="show-app" id="${app}" aria-labelledby="show-${app}">
    <h2 class="display show-title" id="show-${app}" data-ani-trigger>${appIcon(app)}<span>${workspaces[app]}</span></h2>
    <div class="show-window">
      <div class="show-scroll">
        <div class="show-desk"><div class="show-screen" data-screen="${app}">${render[app](`s-${app}`)}</div></div>
      </div>
    </div>
    ${note(app)}
  </section>`;

export const showcase = `<div class="show" data-show>
  <header class="show-head">
    <h1 class="display">Showcase</h1>
    <p>Five desktop apps, made from Crumza alone, all live on this page.</p>
  </header>
  ${SHOWCASE_APPS.map(section).join('\n  ')}
</div>`;
