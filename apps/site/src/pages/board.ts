import { dashboardApp } from '../apps/dashboard.ts';
import { designApp } from '../apps/design.ts';
import { docsApp } from '../apps/docs.ts';
import { editorApp } from '../apps/editor.ts';
import { sheetsApp } from '../apps/sheets.ts';
import { slidesApp } from '../apps/slides.ts';
import { websiteApp } from '../apps/website.ts';
import { assistant, inbox, signIn, terminal } from '../blocks/screens.ts';

/**
 * The board: a wall of screens built from Crumza's parts, the way they ship: desktop apps in their windows, a web app
 * and a website in browsers, a phone, a sign-in and a chat, and the terminal that installs them. The home page flies
 * a camera across it. Each screen is a brand scope of its own, so colour and dark mode travel across it one screen
 * at a time, and each plays its own motion while it is seen.
 */

const WIDE = 1280;
const TALL = 800;
const PHONE = 400;
const GAP = 80;
const column = (i: number): number => i * (WIDE + GAP);
const row = (i: number): number => i * (TALL + GAP);

/** The board's size, in the units its screens are drawn in. */
export const BOARD = { width: column(3) + PHONE, height: row(2) + TALL } as const;

const at = (x: number, y: number, w: number, h: number): string =>
  `style="--x: ${x}px; --y: ${y}px; --w: ${w}px; --h: ${h}px"`;

// Three columns of windows and one of phone-sized screens, three rows deep.
const SCREENS: readonly (readonly [string, readonly [number, number, number, number], string])[] = [
  ['editor', [column(0), row(0), WIDE, TALL], editorApp('b-editor')],
  ['website', [column(1), row(0), WIDE, TALL], websiteApp('b-website')],
  ['design', [column(2), row(0), WIDE, TALL], designApp('b-design')],
  ['phone', [column(3), row(0), PHONE, TALL], inbox],
  ['harbor', [column(0), row(1), WIDE, TALL], dashboardApp('b-harbor', 'browser')],
  ['sheets', [column(1), row(1), WIDE, TALL], sheetsApp('b-sheets')],
  ['slides', [column(2), row(1), WIDE, TALL], slidesApp('b-slides')],
  ['signin', [column(3), row(1), PHONE, 560], signIn],
  ['docs', [column(0), row(2), WIDE, TALL], docsApp('b-docs')],
  ['terminal', [column(1), row(2), WIDE, 560], terminal],
  ['chat', [column(2), row(2), WIDE, 560], assistant],
];

export const board = `
<div class="board" data-board data-cz-density="desktop" inert aria-hidden="true">
  ${SCREENS.map(([id, [x, y, w, h], body]) => `<div class="board-screen" data-screen-id="${id}" ${at(x, y, w, h)}>${body}</div>`).join('\n  ')}
</div>`;
