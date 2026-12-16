import type { ComponentDoc, ComponentGroup } from '../types.ts';
import { accordion } from './accordion.ts';
import { alert } from './alert.ts';
import { appShell } from './app-shell.ts';
import { avatar } from './avatar.ts';
import { badge } from './badge.ts';
import { breadcrumbs } from './breadcrumbs.ts';
import { button } from './button.ts';
import { card } from './card.ts';
import { chat } from './chat.ts';
import { checkbox } from './checkbox.ts';
import { chip } from './chip.ts';
import { chipInput } from './chip-input.ts';
import { codeInput } from './code-input.ts';
import { combobox } from './combobox.ts';
import { command } from './command.ts';
import { contextMenu } from './context-menu.ts';
import { copy } from './copy.ts';
import { count } from './count.ts';
import { dialog } from './dialog.ts';
import { empty } from './empty.ts';
import { hoverCard } from './hover-card.ts';
import { kbd } from './kbd.ts';
import { link } from './link.ts';
import { menu } from './menu.ts';
import { multiSelect } from './multi-select.ts';
import { nativeSelect } from './native-select.ts';
import { numberField } from './number-field.ts';
import { pagination } from './pagination.ts';
import { popover } from './popover.ts';
import { progress } from './progress.ts';
import { radioGroup } from './radio-group.ts';
import { segmented } from './segmented.ts';
import { select } from './select.ts';
import { sheet } from './sheet.ts';
import { skeleton } from './skeleton.ts';
import { slider } from './slider.ts';
import { spinner } from './spinner.ts';
import { stat } from './stat.ts';
import { switchDoc } from './switch.ts';
import { table } from './table.ts';
import { tabs } from './tabs.ts';
import { textField } from './text-field.ts';
import { themeToggle } from './theme-toggle.ts';
import { toast } from './toast.ts';
import { toolbar } from './toolbar.ts';
import { tooltip } from './tooltip.ts';

/** The groups, in the order the nav shows them. */
export const COMPONENT_GROUPS: readonly ComponentGroup[] = [
  'Actions',
  'Forms',
  'Navigation',
  'Overlays',
  'Feedback',
  'Display',
];

/** Every component page, in nav order within its group. */
export const COMPONENTS: readonly ComponentDoc[] = [
  button,
  link,
  chip,
  toolbar,
  themeToggle,
  copy,
  textField,
  select,
  multiSelect,
  nativeSelect,
  combobox,
  chipInput,
  checkbox,
  radioGroup,
  switchDoc,
  slider,
  segmented,
  numberField,
  codeInput,
  appShell,
  tabs,
  accordion,
  breadcrumbs,
  pagination,
  dialog,
  sheet,
  popover,
  menu,
  contextMenu,
  command,
  hoverCard,
  tooltip,
  toast,
  alert,
  progress,
  spinner,
  skeleton,
  empty,
  card,
  stat,
  table,
  badge,
  count,
  avatar,
  kbd,
  chat,
];
