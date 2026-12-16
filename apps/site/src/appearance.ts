import { svg } from './docs/icons.ts';
export const palette = [
  ['cobalt', '#304bff'],
  ['plain', '#171717'],
  ['mochi', '#66736c'],
  ['coral', '#ff6027'],
  ['ocean', '#147cbf'],
  ['grape', '#8343ee'],
  ['lime', '#84cc16'],
] as const;

export function appearance(id: string): string {
  return `<div class="appearance">
    <fieldset><legend>Brand colour</legend>
    <div class="swatches" role="toolbar" aria-label="Brand colour">
      ${palette.map(([key, hex]) => `<button type="button" class="cz-button" data-icon data-variant="ghost" aria-pressed="${key === 'cobalt'}" aria-label="${key.charAt(0).toUpperCase() + key.slice(1)}" data-look="${key}" value="${key}" style="--pigment:${hex}"><span class="site-swatch">${svg('check')}</span></button>`).join('')}
      <label class="custom-swatch">${svg('plus')}<input type="color" aria-label="Custom brand colour" value="#304bff" data-custom></label>
    </div>
    </fieldset>
    <fieldset><legend>Corners</legend>
      <div class="cz-segmented" role="radiogroup" aria-label="Corners">
        ${['Rounded', 'Squircle', 'Sharp'].map((name) => `<label><input type="radio" data-corner name="${id}-corners" value="${name.toLowerCase()}"${name === 'Squircle' ? ' checked' : ''}>${name}</label>`).join('')}
      </div>
    </fieldset>
  </div>`;
}
