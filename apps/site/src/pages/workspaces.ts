import { desktopParts, type Workspace, workspaces } from '../desktop-parts.ts';
import { icon } from './parts.ts';

const glyphs: Record<Workspace, string> = {
  editor: 'i-code',
  design: 'i-pen',
  docs: 'i-doc',
  sheets: 'i-table',
  slides: 'i-slides',
};

export function workspacePicker(selected: Workspace): string {
  return `<div class="choice-strip workspace-picker" data-workspaces role="toolbar" aria-label="Choose an app">
    ${(Object.keys(workspaces) as Workspace[]).map((key) => `<button type="button" value="${key}" aria-label="${workspaces[key]}" data-target="${desktopParts.find((item) => item.app === key)?.href}" aria-pressed="${key === selected}">${icon(glyphs[key])}<span>${workspaces[key]}</span><span class="compact" aria-hidden="true">${key === 'editor' ? 'Editor' : key === 'docs' ? 'Docs' : workspaces[key]}</span></button>`).join('')}
  </div>`;
}
