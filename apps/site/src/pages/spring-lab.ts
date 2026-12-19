import { svg } from '../docs/icons.ts';

export const springLab: string = `<div class="spring-lab" data-lab>
  <div class="cz-segmented" role="radiogroup" aria-label="Spring">
    ${['Snappy', 'Smooth', 'Lively', 'Pop'].map((name, i) => `<label><input type="radio" name="preset" value="${name.toLowerCase()}"${i === 2 ? ' checked' : ''}>${name}</label>`).join('')}
  </div>
  <div class="lab-track" aria-hidden="true"><i></i></div>
  <div class="lab-controls">
    <output data-spring-values></output>
    <button type="button" class="cz-button" data-tone="neutral" aria-label="Launch spring">Launch ${svg('arrow')}</button>
  </div>
</div>`;
