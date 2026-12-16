import { svg } from '../docs/icons.ts';
import { cli, dashboard, liveApp, mail, pair, showcaseApps, swap, website } from './board.ts';
import { copy } from './parts.ts';

const more = (slug: string) => `<a href="/showcase/desktop/#${slug}" class="more">Open playground ${svg('arrow')}</a>`;

const scenes = [
  ['top', 'Desktop apps', '', showcaseApps],
  ['website', 'Website', 'Turn the sculpture with a drag, or browse the collection.', website],
  ['wide', 'Dashboard', 'Switch the reporting period to compare revenue and open invoices.', dashboard],
  ['dark', 'Light and dark', 'Swap the themes on the sign-in and chat previews.', pair, swap],
  ['phone', 'Inbox', 'Filter the list, open a message or flag it for later.', mail],
  [
    'design',
    'Design tool',
    'Select an object and drag the X or Y value in the inspector.',
    liveApp('design', 'Interactive design canvas'),
    more('canvas'),
  ],
  [
    'sheets',
    'Spreadsheet',
    'Double-click an amount to edit it, then check Summary.',
    liveApp('sheets', 'Interactive invoice workbook'),
    more('spreadsheet'),
  ],
  [
    'terminal',
    'Terminal',
    'An empty folder starts with plain HTML, JavaScript and CSS.',
    cli,
    copy('npx crumza add dialog'),
  ],
] as const;

export const showcase = `
<section class="tour" data-tour aria-labelledby="tour-title">
  <header class="tour-bar">
    <h1 class="display" id="tour-title">Showcase</h1>
    <div class="tour-controls" data-tour-controls hidden>
      <button class="cz-button" data-icon data-size="lg" data-tone="neutral" data-variant="ghost" type="button" aria-label="Previous scene" data-prev disabled>${svg('chevron-left')}</button>
      <label><select aria-label="Tour scene" data-scene>${scenes.map(([, name], i) => `<option value="${i}">${String(i + 1).padStart(2, '0')}   ${name}</option>`).join('')}</select>${svg('chevron')}</label>
      <button class="cz-button" data-icon data-size="lg" data-tone="neutral" data-variant="ghost" type="button" aria-label="Next scene" data-next>${svg('chevron-right')}</button>
    </div>
  </header>
  <div data-board>
  ${scenes
    .map(
      ([
        id,
        title,
        text,
        content,
        action,
      ]) => `<section class="tour-step" id="${id}" data-tour-step="${id}" aria-label="${title}">
    ${text ? `<div class="tour-card"><div><h2 class="display">${title}</h2><p>${text}</p></div>${action ?? ''}</div>` : ''}
    ${content}
  </section>`,
    )
    .join('\n')}
  </div>
</section>`;
