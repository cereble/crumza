import { GITHUB } from '../site.ts';

/**
 * The owner's page of numbers, at /stats/: who comes to crumza.com, from where, and what they do. The page itself holds
 * no number; src/stats.ts asks for them once the password has been given. Nothing links to it and search engines are
 * told to leave it out.
 */

const RANGES = [
  [1, 'Today'],
  [7, '7 days'],
  [30, '30 days'],
  [90, '90 days'],
] as const;

/** What the chart can show, each with its figure for the whole range. */
const MEASURES = [
  ['visitors', 'Visitors'],
  ['views', 'Pages seen'],
  ['time', 'Time per visitor'],
  ['commands', 'Commands copied'],
  ['downloads', 'npm downloads'],
] as const;

const STEPS = [
  ['came', 'Came'],
  ['docs', 'Read the docs'],
  ['copied', 'Copied code'],
  ['installed', 'Copied an install command'],
] as const;

/** A ranked list: its name, what its tab says, what a line of it is, and what is counted. */
type List = readonly [name: string, tab: string, line: string, unit: 'Visitors' | 'Times' | 'Reads'];

const PANELS: readonly (readonly [title: string, lists: readonly List[]])[] = [
  [
    'Where they come from',
    [
      ['sources', 'Sites', 'Site', 'Visitors'],
      ['channels', 'Kinds', 'Kind of site', 'Visitors'],
      ['countries', 'Countries', 'Country', 'Visitors'],
      ['campaigns', 'Campaigns', 'Campaign', 'Visitors'],
    ],
  ],
  [
    'What they look at',
    [
      ['pages', 'Pages', 'Page', 'Visitors'],
      ['landed', 'First', 'First page', 'Visitors'],
      ['left', 'Last', 'Last page', 'Visitors'],
      ['icons', 'Icons', 'Icon opened', 'Visitors'],
    ],
  ],
  [
    'What they do',
    [
      ['copied', 'Copy', 'Copied', 'Times'],
      ['copiedOn', 'Copy from', 'Page', 'Times'],
      ['out', 'Links out', 'Site', 'Visitors'],
    ],
  ],
  [
    'What they search for',
    [
      ['searches', 'All', 'Words', 'Times'],
      ['missing', 'Found nothing', 'Words', 'Times'],
    ],
  ],
  [
    'What they use',
    [
      ['devices', 'Devices', 'Device', 'Visitors'],
      ['browsers', 'Browsers', 'Browser', 'Visitors'],
    ],
  ],
  [
    'AI agents',
    [
      ['readers', 'Agents', 'Agent', 'Reads'],
      ['read', 'Pages', 'Page', 'Reads'],
    ],
  ],
];

const segmented = (
  label: string,
  name: string,
  options: readonly (readonly [value: string | number, label: string])[],
) =>
  `<div class="cz-segmented" role="radiogroup" aria-label="${label}">
        ${options.map(([value, words], i) => `<label><input type="radio" name="${name}" value="${value}"${i === 0 ? ' checked' : ''}>${words}</label>`).join('')}
      </div>`;

const panel = ([title, lists]: (typeof PANELS)[number], i: number): string => {
  const [, , line, unit] = lists[0] as List;
  return `<section class="stats-panel" data-panel>
      <header><h2>${title}</h2>${segmented(
        title,
        `stats-panel-${i}`,
        lists.map(([name, tab]) => [name, tab]),
      )}</header>
      <table class="stats-list" aria-label="${title}">
        <thead><tr><th scope="col">${line}</th><th scope="col">${unit}</th></tr></thead>
        ${lists.map(([name, , line, unit], i) => `<tbody data-list="${name}" data-line="${line}" data-unit="${unit}"${i === 0 ? '' : ' hidden'}></tbody>`).join('')}
      </table>
    </section>`;
};

export const stats = `
<article class="stats wrap" data-stats>
  <form class="stats-key" data-stats-key hidden>
    <h1 class="display">Statistics</h1>
    <div class="cz-field">
      <label class="cz-field-label" for="stats-password">Password</label>
      <input class="cz-input" id="stats-password" type="password" autocomplete="current-password" required>
      <p class="cz-field-hint" role="alert" data-stats-wrong></p>
    </div>
    <button class="cz-button" type="submit">Open</button>
  </form>
  <p class="stats-wait" role="status" data-stats-wait></p>
  <div class="stats-body" data-stats-body hidden>
    <header class="stats-head">
      <h1 class="display">Statistics</h1>
      ${segmented('Time', 'stats-days', RANGES).replace(' checked', '').replace('value="7"', 'value="7" checked')}
      <p class="stats-live"><span data-stats-here></span> <a class="cz-link" href="${GITHUB}/stargazers" data-stats-stars></a> <span data-stats-since></span></p>
    </header>
    <section class="stats-main" aria-label="Over time">
      <div class="stats-measures" role="radiogroup" aria-label="What the chart shows">
        ${MEASURES.map(
          ([name, label], i) => `<label class="stats-measure" data-measure="${name}">
          <input type="radio" name="stats-measure" value="${name}"${i === 0 ? ' checked' : ''}>
          <span class="stats-label">${label}</span>
          <span class="stats-change"></span>
          <span class="stats-figure">0</span>
        </label>`,
        ).join('\n        ')}
      </div>
      <div class="stats-chart" role="slider" tabindex="0" aria-valuemin="0">
        <div class="stats-scale" aria-hidden="true"></div>
        <div class="stats-plot">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="stats-area"/><path class="stats-line"/><path class="stats-line stats-running"/></svg>
          <i class="stats-cursor"></i>
          <i class="stats-dot"></i>
          <p class="stats-readout"><strong></strong> <span></span></p>
        </div>
        <div class="stats-slots" aria-hidden="true"></div>
      </div>
    </section>
    <section class="stats-panel">
      <h2>From a visit to code</h2>
      <div class="stats-flow">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><linearGradient id="stats-stream"><stop/><stop offset="1"/></linearGradient><path fill="url(#stats-stream)"/></svg>
        <dl>
          ${STEPS.map(([name, label]) => `<div data-step="${name}"><dt>${label}</dt><dd></dd></div>`).join('\n          ')}
        </dl>
      </div>
    </section>
    <div class="stats-panels">
    ${PANELS.map(panel).join('\n    ')}
    </div>
  </div>
</article>`;
