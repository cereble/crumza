import { icon } from '../blocks/kit.ts';

/** The pieces every sample app's window shares. */

export const lights = `<div class="cz-window-controls">
      <button type="button" class="cz-window-button" data-action="close" aria-label="Close"></button>
      <button type="button" class="cz-window-button" data-action="minimize" aria-label="Minimize"></button>
      <button type="button" class="cz-window-button" data-action="maximize" aria-label="Zoom"></button>
    </div>`;

/** A frameless window's title bar: the window buttons, what leads, the title and its state, and what ends it. */
export const titlebar = (options: { start?: string; title: string; state?: string; end?: string }): string => `
  <header class="cz-titlebar">
    ${lights}
    <div class="cz-titlebar-start">${options.start ?? ''}</div>
    <div class="cz-titlebar-title"><span>${options.title}</span>${options.state ? `<span class="cz-titlebar-state">${options.state}</span>` : ''}</div>
    <div class="cz-titlebar-end">${options.end ?? ''}</div>
  </header>`;

/** A quiet icon button with a tooltip. */
export const tool = (name: string, label: string, extra = ''): string =>
  `<button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="${label}" data-tip="${label}"${extra}>${icon(name)}</button>`;

/** A toggle among quiet icon buttons. */
export const toggle = (name: string, label: string, on = false, extra = ''): string =>
  `<button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-pressed="${on}" aria-label="${label}" data-tip="${label}"${extra}>${icon(name)}</button>`;

/** A large ribbon command: its icon over its name. */
export const large = (name: string, label: string, extra = ''): string =>
  `<button type="button" class="cz-ribbon-large"${extra}>${icon(name)}<span>${label}</span></button>`;

/** A small labelled ribbon command. */
export const small = (name: string, label: string, extra = ''): string =>
  `<button type="button" class="cz-button" data-variant="ghost" data-size="sm"${extra}>${icon(name)}<span>${label}</span></button>`;

/** A ribbon group: its commands, then its micro-label. */
export const group = (label: string, body: string): string => `
          <!-- biome-ignore lint/a11y/useSemanticElements: a ribbon's group of commands, as WAI-ARIA writes it -->
          <div class="cz-ribbon-group" role="group" aria-label="${label}">
            <div class="cz-ribbon-items">${body}</div>
            <span class="cz-ribbon-label">${label}</span>
          </div>`;

/** A ribbon: tabs and their panels, the first chosen, with a fold button at the end of the tabs. */
export const ribbon = (id: string, panels: readonly (readonly [string, string])[]): string => `
  <div class="cz-ribbon">
    <div class="cz-ribbon-tabs" role="tablist" aria-label="Commands">
      ${panels.map(([name], i) => `<button type="button" class="cz-ribbon-tab" role="tab" id="${id}-tab-${i}" aria-selected="${i === 0}" aria-controls="${id}-panel-${i}" tabindex="${i === 0 ? 0 : -1}">${name}</button>`).join('\n      ')}
      <div class="cz-ribbon-end">${tool('i-collapse', 'Fold the ribbon', ' data-ribbon-fold aria-pressed="false"')}</div>
    </div>
    <div class="cz-ribbon-panels">
      ${panels.map(([, body], i) => `<div class="cz-ribbon-panel" role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}"${i === 0 ? '' : ' hidden'}>${body}</div>`).join('\n      ')}
    </div>
  </div>`;

/**
 * A browser window around a web app or a website: the window buttons, back and forward, and the address. It is the
 * board's own frame, not a Crumza part.
 */
export const browser = (url: string, body: string, extra = ''): string => `
  <header class="br-bar" inert>
    ${lights}
    <div class="br-nav">${icon('i-chevron-left')}${icon('i-chevron-right')}${icon('i-refresh')}</div>
    <div class="br-address">${icon('i-lock', 'br-lock')}<span>${url}</span></div>
    <div class="br-end">${icon('i-share')}${icon('i-plus')}</div>
  </header>
  <div class="br-view"${extra}>${body}</div>`;
