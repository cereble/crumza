import { dashboardApp } from '../apps/dashboard.ts';
import { designApp } from '../apps/design.ts';
import { docsApp } from '../apps/docs.ts';
import { editorApp } from '../apps/editor.ts';
import { sheetsApp } from '../apps/sheets.ts';
import { slidesApp } from '../apps/slides.ts';
import { websiteApp } from '../apps/website.ts';
import { inbox } from '../blocks/inbox.ts';
import { assistant, signIn, terminal } from '../blocks/screens.ts';
import { svg } from '../docs/icons.ts';
import { workspacePicker } from './workspaces.ts';

// The first window is a live workspace. All five use the same natural-size
// viewport. Keeping them laid out lets the canvas and split panes measure it.
export const showcaseApps = `
<div class="tour-apps">
  <div class="tour-picker">${workspacePicker('slides')}</div>
  <a class="cz-button" data-open-app data-size="lg" data-icon-motion="nudge" href="/showcase/desktop/#sortable" aria-label="Open playground" title="Open playground"><span>Open playground</span> ${svg('arrow')}</a>
</div>
<div class="tour-stage desktop-film" data-featured="slides">
  <div class="tour-scroll">
    <div class="board">
      ${Object.entries({
        editor: editorApp,
        design: designApp,
        docs: docsApp,
        sheets: sheetsApp,
        slides: (id: string) => slidesApp(id, 0),
      })
        .map(
          ([id, render]) =>
            `<div class="board-screen" data-screen-id="${id}"${id === 'slides' ? '' : ' data-away inert'}>${render(`b-${id}`)}</div>`,
        )
        .join('')}
    </div>
  </div>
</div>`;

export const dashboard = `<div class="tour-stage tour-dashboard">
  <div class="tour-scroll"><div class="board-screen" data-screen-id="harbor">${dashboardApp('b-harbor', 'browser')}</div></div>
</div>`;

export const pair = `<div class="tour-stage tour-pair">
  <div class="board-screen" data-screen-id="signin" data-mode="light" inert>${signIn}</div>
  <div class="board-screen" data-screen-id="chat" data-mode="dark" inert>${assistant}</div>
</div>`;
export const swap = `<button class="cz-button" type="button" data-swap data-variant="soft" data-tone="neutral" data-size="lg">${svg('arrow')}Swap themes</button>`;

export const mail = `<div class="tour-stage tour-mail">${inbox}</div>`;
export const website = `<div class="tour-stage tour-web"><div class="board-screen" data-screen-id="website">${websiteApp('b-website')}</div></div>`;
export const cli = `<div class="tour-stage tour-terminal"><div data-screen-id="terminal">${terminal}</div></div>`;

export const liveApp = (
  app: 'design' | 'sheets',
  title: string,
) => `<div class="tour-stage live-app" data-featured="${app}">
  <div class="tour-scroll">
    <iframe loading="lazy" title="${title}" src="/showcase/desktop/${app}.html" data-tour-frame></iframe>
  </div>
</div>`;
