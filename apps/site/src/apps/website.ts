import { icon } from '../blocks/kit.ts';
import { browser } from './chrome.ts';

export const works = [
  {
    name: 'Serein',
    material: 'Brushed silver',
    poster: 'tide',
    caption: 'A single broad ribbon turns through itself. Fine ridges catch the light as the loop twists.',
  },
  {
    name: 'Bloom',
    material: 'Rose porcelain',
    poster: 'silk',
    caption: 'Five folds gather around an open centre. The surface moves slowly between a bud and a flower.',
  },
  {
    name: 'Tidal',
    material: 'Smoked jade',
    poster: 'ridge',
    caption: 'Two opposing arcs meet in a continuous figure eight. Turn the piece to see where they cross.',
  },
] as const;
const mark = `<svg aria-hidden="true" viewBox="0 0 40 40">${Array.from({ length: 8 }, (_, i) => `<ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(${i * 22.5} 20 20)" stroke="currentColor" fill="none" stroke-width="1.45"/>`).join('')}</svg>`;

export function websiteApp(id: string) {
  const first = works[0];
  return `<div class="app app-browser app-website" data-app="website" id="${id}">
  ${browser(
    'forma.studio',
    `<article class="ws-gallery" data-work="0" aria-label="Forma sculpture collection">
    <header class="ws-nav">
      <div class="ws-wordmark">${mark}Forma</div>
      <button type="button" data-work-info aria-expanded="false" aria-controls="${id}-description">About the work ${icon('i-plus')}</button>
    </header>
    <div class="ws-body">
      <div class="ws-art">
        <img width="760" height="760" loading="lazy" src="/art/${first.poster}.svg" alt="">
        <canvas hidden width="760" height="760" aria-hidden="true"></canvas>
      </div>
      <div class="ws-label">
        <p>Studies in motion</p>
        <div aria-live="polite" aria-atomic="true">
          <h3>${first.name}</h3>
          <p data-material>${first.material}</p>
        </div>
        <p id="${id}-description" hidden data-work-description>${first.caption}</p>
      </div>
    </div>
    <footer class="ws-controls">
      <div class="ws-browse">
        <button type="button" aria-label="Previous sculpture" value="-1">${icon('i-chevron-left')}</button>
        <span data-work-index>01 / 03</span>
        <button type="button" aria-label="Next sculpture" value="1">${icon('i-chevron-right')}</button>
      </div>
      <button type="button" hidden data-spin>Pause</button>
    </footer>
  </article>`,
  )}
</div>`;
}
