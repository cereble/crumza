import { svg } from './icons.ts';
import { icon } from './render.ts';

// Every preview is a small, non-interactive example inside a single link.
// Use text and real kit glyphs so previews follow the chosen brand and density.
const part = (classes: string, content: string) => `<span class="${classes}">${content}</span>`;
const row = (content: string, classes = '') => part(`m-row ${classes}`, content);
const stack = (content: string, classes = '') => part(`m-stack ${classes}`, content);
const panel = (content: string, classes = '') => stack(content, `m-panel ${classes}`);
const bar = (content: string, classes = '') => row(content, `m-bar ${classes}`);
const iconRow = (...names: string[]) => names.map((name) => icon(`i-${name}`)).join('');
const quiet = (value: string) => part('m-quiet', value);
const right = (value: string) => part('m-end', value);
const slot = (value: string) => part('m-slot', value);
const active = (value: string) => part('m-active', value);
const key = (value: string) => `<kbd class="cz-kbd">${value}</kbd>`;
const tag = (value: string, tone = 'primary') => `<span class="cz-badge" data-tone="${tone}">${value}</span>`;
const avatar = (name: string, tone = 'primary') => `<span class="cz-avatar" data-tone="${tone}">${name}</span>`;
const caret = '<i class="m-caret"></i>';
const thumb = '<i class="m-switch"><i></i></i>';
const chart =
  '<svg class="m-spark" viewBox="0 0 144 34"><path pathLength="1" d="M2 29L17 23L31 25L45 18L62 21L78 10L94 16L105 11L118 14L142 2"/></svg>';
const file = (name: string, glyph = 'file') => row(`${icon(`i-${glyph}`)}${name}`);
const miniTab = (label: string, chosen = false) => row(label, chosen ? 'm-picked' : '');
const art = '<i class="m-art"><i></i><i></i><i></i></i>';
const grab = '<svg class="cz-icon" viewBox="0 0 24 24"><path d="M6 9h12M6 15h12"/></svg>';
const axis = '<svg class="cz-icon" viewBox="0 0 24 24"><path d="M2 12h20M6 8l-4 4 4 4M18 8l4 4-4 4"/></svg>';
const meter = '<span class="m-meter"><i></i></span>';
const lines = '<span class="m-lines"><i></i><i></i></span>';
const typography = active(icon('i-bold')) + iconRow('italic', 'underline', 'strike', 'link');
const fileMenu = panel(
  row(`${svg('file')}New file${right('⌘ N')}`) +
    row(`${svg('folder')}Open…${right('⌘ O')}`, 'm-picked') +
    row(`${svg('share')}Export${right(svg('chevron-right'))}`),
  'm-menu',
);
const treeRows =
  row(`${svg('chevron') + svg('folder')}src`) +
  row(file('App.tsx', 'code'), 'm-indent m-picked') +
  row(file('theme.css', 'hash-file'), 'm-indent');

export const samples: Record<string, string> = {
  button: `<span class="cz-button" data-size="lg">Continue ${svg('arrow')}</span>`,
  link: row(`<span class="cz-link">Read the guide</span>${svg('arrow')}`, 'm-link'),
  chip: row(active(`${svg('check')}Design`) + slot('Code') + slot('Docs'), 'm-chips'),
  toolbar: bar(typography, 'm-tools'),
  'theme-toggle': part(
    'm-mode',
    `<svg class="cz-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg><svg class="cz-icon" viewBox="0 0 24 24"><path d="M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13Z"/></svg>`,
  ),
  copy: bar(`<code>npx crumza init</code>${part('m-copied', svg('copy') + svg('check'))}`),
  'text-field': stack(`Full name${bar(`${svg('user')}${part('m-typing', `Maya Ellis${caret}`)}`, 'm-field')}`),
  select: stack(
    bar(`English${right(svg('chevron'))}`, 'm-field') +
      panel(row(`English${right(svg('check'))}`, 'm-picked') + row('Deutsch') + row('Français'), 'm-menu m-field'),
  ),
  'multi-select': stack(
    bar(active(`Design${svg('close')}`) + active(`Docs${svg('close')}`) + right(svg('chevron')), 'm-field m-tags') +
      panel(
        row(`${part('m-box', svg('check'))}Design`, 'm-picked') +
          row(`${part('m-box', svg('check'))}Docs`) +
          row(`${part('m-box m-off', '')}Research`),
        'm-menu m-field m-pick-many',
      ),
  ),
  'native-select': stack(`Language${bar(`English${right(svg('chevron'))}`, 'm-field')}`),
  combobox: stack(
    bar(`${svg('search')}Lon${caret}`, 'm-field') +
      panel(row(`London${right(svg('check'))}`, 'm-picked') + row('Long Beach'), 'm-menu m-field'),
  ),
  'chip-input': bar(active(`Berlin${svg('close')}`) + slot(`Paris${svg('close')}`) + caret, 'm-tags'),
  checkbox: stack(
    row(`${part('m-box', svg('check'))}Email updates`) + row(`${part('m-box m-off', '')}Product news`),
    'm-checks',
  ),
  'radio-group': stack(
    row(`${part('m-radio', '')}Light`) +
      row(`${part('m-radio m-off', '')}Dark`) +
      row(`${part('m-radio m-off', '')}System`),
    'm-checks',
  ),
  switch: bar(`Notifications${right(thumb)}`, 'm-field'),
  slider: stack(row(`Volume${right(`${part('mini-value', '64')}%`)}`) + part('m-track', '<i></i>'), 'm-volume'),
  segmented: row(miniTab('Day') + miniTab('Week', true) + miniTab('Month'), 'm-segments'),
  'number-field': stack(
    `Quantity${bar(slot(svg('minus')) + part('mini-value', '24') + slot(svg('plus')), 'm-quantity')}`,
  ),
  'code-input': stack(`Verification code${row(['2', '4', '6', '8', caret, ''].map((n) => slot(n)).join(''), 'm-otp')}`),
  'app-shell': row(
    stack(active(icon('i-home')) + iconRow('folder', 'settings'), 'm-rail') +
      stack(row(`Overview${right(avatar('JL'))}`) + chart, 'm-main'),
    'm-shell',
  ),
  tabs: panel(
    row(miniTab('Overview', true) + miniTab('Activity'), 'm-tabrow') + row(`${svg('folder')}Projects${right('12')}`),
    'm-tabs',
  ),
  accordion: panel(
    row(`Can I use React?${right(svg('chevron'))}`) +
      quiet('Yes, or use plain HTML.') +
      row(`How do I start?${right(svg('chevron-right'))}`),
    'm-accordion',
  ),
  breadcrumbs: row(
    `${svg('home') + quiet(svg('chevron-right'))}Projects${quiet(svg('chevron-right'))}${part('m-ink', 'Atlas')}`,
    'm-crumbs',
  ),
  pagination: row(svg('chevron-left') + slot('1') + active('2') + slot('3') + svg('chevron-right'), 'm-pages'),
  dialog: panel(
    `Save changes?${quiet('Your draft will be updated.')}${row(slot('Cancel') + active('Save'), 'm-actions')}`,
  ),
  sheet: part(
    'm-viewport',
    panel(
      `<i class="m-grip"></i>${row(`Settings${right(svg('close'))}`)}${row(`Sync files${right(thumb)}`)}`,
      'm-sheet',
    ),
  ),
  popover: stack(
    active(`${svg('share')}Share`) +
      panel(`Anyone with the link${row(slot(`Can view${svg('chevron')}`) + active(svg('copy')))}`, 'm-pop'),
    'm-centre',
  ),
  menu: fileMenu,
  'context-menu': row(
    icon('i-cursor') +
      panel(
        row(`${svg('edit')}Rename`, 'm-picked') +
          row(`${svg('folder')}Move to…`) +
          row(`${svg('trash')}Delete`, 'm-danger'),
        'm-menu',
      ),
    'm-context',
  ),
  command: panel(
    row(`${svg('search')}Find a command${right(key('Esc'))}`) +
      row(`${icon('i-file-plus')}New file${right('⌘ N')}`, 'm-picked') +
      row(`${svg('settings')}Preferences`, ''),
    'm-menu m-command',
  ),
  'hover-card': stack(
    panel(
      row(avatar('MS') + stack(`Mina Shah${quiet('Product designer')}`)) + row(`${svg('folder')}8 projects`),
      'm-person',
    ) + part('m-link', '@mina'),
    'm-centre',
  ),
  tooltip: stack(part('m-invert', 'Copy link') + slot(icon('i-link')), 'm-centre'),
  toast: row(`${icon('i-check-circle')}File archived${right('Undo')}`, 'm-invert'),
  alert: row(svg('alert') + stack(`Storage almost full${quiet('1.2 GB remaining')}`), 'm-warning'),
  progress: stack(row(`Uploading${right(`${part('mini-value', '72')}%`)}`) + meter, 'm-volume'),
  spinner: '<svg class="cz-spinner" data-size="lg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>',
  skeleton: row(`<i class="m-portrait"></i>${lines}`, 'm-loading'),
  empty: stack(`${svg('folder')}No files yet${active(`${svg('plus')}Add file`)}`, 'm-centre'),
  card: panel(art + row(`Brand guidelines${right(icon('i-more'))}`), 'm-card'),
  stat: panel(quiet('Visitors') + row(part('m-display', '2,048') + right(tag('+12%', 'success'))) + chart, 'm-stat'),
  table: panel(
    row(`Name${right('Status')}`) +
      row(`Mina Shah${right(tag('Active', 'success'))}`) +
      row(`Leo Park${right(tag('Invited', 'neutral'))}`),
    'm-table',
  ),
  badge: row(tag('New') + tag('Paid', 'success') + tag('Due soon', 'warning')),
  count: row(`${svg('bell')}Inbox${part('cz-count mini-value', '12')}`, 'm-count'),
  avatar: row(avatar('MS') + avatar('TK', 'warning') + avatar('JL', 'success'), 'm-avatars'),
  kbd: row(key('⌘') + key('Shift') + key('P'), 'm-shortcut'),
  chat: stack(row(avatar('MS') + slot('Free at two?')) + row(active('See you then!'), 'm-actions'), 'm-chat'),

  menubar: stack(
    bar(`${active('File')}Edit${part('', 'View')}${part('', 'Window')}`, 'm-menubar') + fileMenu,
    'm-files',
  ),
  titlebar: bar(icon('i-sidebar') + row(`${svg('file')}Atlas.ts`) + iconRow('split', 'panel-right'), 'm-titlebar'),
  split: row(
    stack(svg('folder') + svg('file'), 'm-split-side') +
      part('m-divider', axis) +
      stack(`Project notes${lines}`, 'm-split-main'),
    'm-shell m-split',
  ),
  sidebar: panel(
    row(`${svg('chevron')}Workspace`) +
      row(`${svg('folder')}Projects${right('8')}`, 'm-picked') +
      row(`${svg('users')}Members`) +
      row(`${svg('settings')}Settings`),
    'm-menu m-sidebar',
  ),
  'activity-bar': stack(active(icon('i-files')) + iconRow('search', 'git-branch', 'blocks'), 'm-rail m-bar'),
  tree: panel(treeRows + row(`${svg('chevron-right') + svg('folder')}assets`), 'm-menu m-tree'),
  'doc-tabs': stack(
    row(
      miniTab(`${icon('i-code')}App.tsx${svg('close')}`, true) + miniTab(`${icon('i-hash-file')}styles.css`),
      'm-tabrow',
    ) + stack(`<code>const title = <b>'Atlas'</b></code>${lines}`, 'm-code'),
    'm-editor',
  ),
  statusbar: bar(`${icon('i-git-branch')}main${right('Ln 12, Col 4')}${part('', 'UTF-8')}`, 'm-status'),
  canvas:
    stack(part('m-selection', `${art}<i></i><i></i><i></i><i></i>`) + active('140 × 78'), 'm-centre m-canvas') +
    icon('i-cursor'),
  scrub: stack(`Width${bar(axis + part('mini-value', '128') + right('px'), 'm-scrub')}`),
  'color-picker': panel(
    '<i class="m-colour"><i></i></i><i class="m-hue"></i>' +
      row(`<i class="m-swatch"></i><code>#304BFF</code>${right('100%')}`),
    'm-picker',
  ),
  inspector: panel(
    row(`Position${right(svg('chevron'))}`) +
      row(slot(`${quiet('X')}24`) + slot(`${quiet('Y')}64`)) +
      row(slot(`${quiet('W')}180`) + slot(`${quiet('H')}120`)),
    'm-inspector',
  ),
  ribbon: stack(
    row(miniTab('Home', true) + miniTab('Insert') + miniTab('View'), 'm-tabrow') +
      panel(row(typography, 'm-tools') + quiet('Font'), 'm-centre'),
    'm-ribbon',
  ),
  findbar: bar(slot(`Design${quiet('1 of 7')}`) + iconRow('arrow-up', 'chevron', 'close'), 'm-find'),
  spreadsheet: part(
    'm-cells',
    ['', 'A', 'B', 'C', '1', '24', '86', '42', '2', '15', '58', '94', '3', '72', '36', '17']
      .map((v, i) => part(i === 10 ? 'm-selected' : i < 4 || !(i % 4) ? 'm-axis' : '', v))
      .join(''),
  ),
  sortable: stack(
    ['Introduction', 'Research', 'Next steps'].map((title, i) => bar(grab + quiet(String(i + 1)) + title)).join(''),
    'm-sort',
  ),
};
