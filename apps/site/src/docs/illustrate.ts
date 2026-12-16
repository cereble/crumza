import { calm, roll, SPRING, springEasing } from '../crumza/lib/motion';

// The link remains a single target. Animate the operation the tile demonstrates.
type Cue = [selector: string, frames: PropertyIndexedKeyframes];
const pop = { scale: [0.64, 1], opacity: [0.3, 1] };
const appear = { translate: ['0 10px', '0 0'], opacity: [0, 1] };
const draw = { scale: ['0.25 1', '1 1'], transformOrigin: 'left' };
const nudge = { translate: ['-9px 0', '0 0'] };
const graph: Cue = ['.m-spark path', { strokeDasharray: '1', strokeDashoffset: [1, 0] }];
const cues: Record<string, Cue> = {
  button: ['.cz-button svg', nudge],
  link: ['.m-link svg', nudge],
  chip: ['.m-active svg', pop],
  toolbar: ['.m-tools .m-active', pop],
  'text-field': ['.m-typing', { clipPath: ['inset(0 100% 0 0)', 'inset(0)'] }],
  select: ['.m-menu', { ...pop, transformOrigin: 'top' }],
  'multi-select': ['.m-tags > .m-active', pop],
  'native-select': ['.m-end svg', { rotate: ['180deg', '0deg'] }],
  combobox: ['.m-menu', appear],
  'chip-input': ['.m-tags > span', pop],
  checkbox: ['.m-box svg', { strokeDasharray: 24, strokeDashoffset: [24, 0] }],
  'radio-group': ['.m-radio:not(.m-off)', pop],
  segmented: ['.m-picked', { translate: ['-70px 0', '0 0'] }],
  'number-field': ['.m-slot:last-child', pop],
  'code-input': ['.m-slot', appear],
  'app-shell': graph,
  tabs: ['.m-tabs>.m-row:last-child', nudge],
  accordion: ['.m-accordion>.m-quiet', appear],
  breadcrumbs: ['.m-crumbs>.m-quiet', nudge],
  pagination: ['.m-pages .m-active', pop],
  dialog: ['.m-panel', { scale: [0.72, 1], translate: ['0 14px', '0 0'] }],
  sheet: ['.m-sheet', { translate: ['0 98px', '0 0'] }],
  popover: ['.m-pop', { ...pop, transformOrigin: 'top' }],
  menu: ['.m-menu>.m-row', appear],
  'context-menu': ['.m-menu', { ...pop, transformOrigin: 'left top' }],
  command: ['.m-menu>.m-row:not(:first-child)', appear],
  'hover-card': ['.m-person', { ...appear, scale: [0.9, 1] }],
  tooltip: ['.m-invert', appear],
  toast: ['.m-invert', { translate: ['0 36px', '0 0'], scale: [0.85, 1] }],
  alert: ['.m-warning svg', { rotate: ['-28deg', '0deg'] }],
  skeleton: ['.m-lines i', draw],
  empty: ['.m-centre>svg', { rotate: ['-16deg', '0deg'] }],
  card: ['.m-art i', { translate: ['-24px 16px', '0 0'] }],
  stat: graph,
  table: ['.m-table>.m-row:not(:first-child)', nudge],
  badge: ['.cz-badge', pop],
  avatar: ['.cz-avatar', { translate: ['0 8px', '0 0'], scale: [0.75, 1] }],
  kbd: ['.cz-kbd', { scale: [0.8, 1], translate: ['0 4px', '0 0'] }],
  chat: ['.m-chat>.m-row', appear],
  menubar: ['.m-menu', { ...pop, transformOrigin: 'left top' }],
  titlebar: ['.m-titlebar>.m-row', nudge],
  sidebar: ['.m-menu>.m-row:not(:first-child)', appear],
  'activity-bar': ['.m-rail svg', appear],
  tree: ['.m-indent', nudge],
  'doc-tabs': ['.m-code', nudge],
  canvas: ['.m-selection', { scale: [0.75, 1], translate: ['-12px 0', '0 0'], transformOrigin: 'top left' }],
  scrub: ['.m-scrub svg', nudge],
  inspector: ['.m-slot', appear],
  ribbon: ['.m-panel', nudge],
  findbar: ['.m-find', { translate: ['0 -26px', '0 0'], opacity: [0, 1] }],
  spreadsheet: ['.m-selected', { translate: ['-58px -30px', '0 0'] }],
  statusbar: ['.m-end', nudge],
  sortable: ['.m-bar:nth-child(2)', { rotate: ['-4deg', '0deg'], translate: ['10px 40px', '0 0'], scale: [1.06, 1] }],
};
const changed: Record<string, string> = {
  slider: '84',
  progress: '100',
  'number-field': '25',
  scrub: '156',
  count: '13',
};
export function illustrate(tile: HTMLElement): void {
  const key = tile.dataset.item ?? '';
  const cue = cues[key];
  const number = tile.querySelector<HTMLElement>('.mini-value');
  const next = changed[key];
  if (!cue && !number) return;
  const value = number?.textContent ?? '';
  let running: Animation[] = [];
  tile.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch' || calm(tile)) return;
    if (number && next) void roll(number, next);
    if (!cue) return;
    for (const animation of running) animation.cancel();
    const [selector, frames] = cue;
    running = [...tile.querySelectorAll(selector)].map((element, i) =>
      element.animate(frames, { ...springEasing(SPRING.lively), fill: 'backwards', delay: i * 42 }),
    );
  });
  if (number) tile.addEventListener('pointerleave', () => void roll(number, value));
}
