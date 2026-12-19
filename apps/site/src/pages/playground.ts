import { desktopParts } from '../desktop-parts.ts';
import { COMPONENTS } from '../docs/components/index.ts';
import { svg } from '../docs/icons.ts';
import { printDefaults, printNames as prints, twistLimit } from '../prints.ts';
import { curve, heights } from '../sales.ts';
import { icon } from './parts.ts';

const block = (slug: string, device: string, hint: string, body: string): string => {
  const name = COMPONENTS.find((doc) => doc.slug === slug)?.name;
  return `<article class="sample" aria-label="${device}" data-sample="${slug}">
    ${body}
    <div class="demo-caption">
      <h3>${device}</h3>
      <a href="/docs/components/${slug}/" aria-label="${name} documentation">${name}${svg('arrow')}</a>
      <p>${hint}</p>
    </div>
  </article>`;
};

const initial = [
  620, 840, 760, 960, 1300, 1290, 1200, 1430, 1040, 1080, 780, 920, 1400, 1590, 1410, 1700, 1940, 1890, 2220, 2030,
  1860, 1990, 1440, 1690, 1630, 2170, 2420, 2510, 2230, 2820,
];
const total = initial.reduce((sum, value) => sum + value, 0);
const periods = [
  ['7 days', initial.slice(-7)],
  ['30 days', initial],
  ['1 year', [25430, 31800, 24680, 35630, 38210, total, 42120, 48210, 47190, 38730, 41600, 53740]],
] as const;
const line = curve(heights(initial));
const revenue = `<div class="cz-stat demo-surface sales">
  <div class="sales-head">
    <span>Store revenue</span>
    <span data-sales-label>1–30 June</span>
  </div>
  <div class="cz-stat-value">$<span data-sales-total>${total.toLocaleString('en-US')}</span></div>
  <div class="sales-chart">
    <svg class="cz-spark" viewBox="0 0 480 160" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="sales-shade" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="currentColor" stop-opacity=".38"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </linearGradient></defs>
      <path class="cz-spark-area" data-sales-fill d="${line}V160H0Z"/>
      <path class="cz-spark-line" data-sales-line d="${line}"/>
    </svg>
    <i aria-hidden="true"></i>
    <input type="range" min="0" max="29" value="29" aria-label="Inspect revenue" aria-describedby="sales-help">
  </div>
  <div class="sales-dates" aria-hidden="true"><span>1 Jun</span><span>15 Jun</span><span>30 Jun</span></div>
  <div class="cz-segmented" role="radiogroup" aria-label="Revenue period">
    ${periods.map(([label, data], i) => `<label><input type="radio" name="period" value="${i}" data-values="${data.join(',')}"${i === 1 ? ' checked' : ''}>${label}</label>`).join('')}
  </div>
  <span id="sales-help" class="cz-sr">Move the pointer or use the arrow keys to inspect a date. Leave the chart to see the total.</span>
</div>`;

const printControl = (key: 'depth' | 'twist', label: string) => {
  const angular = key === 'twist';
  const value = printDefaults[key];
  const unit = angular ? '°' : '%';
  return `<div class="print-control">
    <label for="print-${key}">${label}</label>
    <label class="print-value" dir="ltr" title="Enter a number or calculation">
      ${angular ? '<svg class="print-angle" aria-hidden="true" viewBox="0 0 20 20"><path d="M6 16.93a8 8 0 1 1 8 0"/><path d="M10 10V2"/></svg>' : ''}
      <input type="text" data-reading aria-label="${label} in ${angular ? 'degrees' : 'percent'}" aria-describedby="print-help" maxlength="32" value="${value}" autocomplete="off" spellcheck="false">
      <span aria-hidden="true">${unit}</span>
    </label>
    <span class="cz-slider-wrap${angular ? ' print-twist' : ''}">
      <input type="range" class="cz-slider" id="print-${key}" data-${key} min="${angular ? -twistLimit : 0}" max="${angular ? twistLimit : 100}" value="${value}" step="${angular ? 0.1 : 1}" aria-valuetext="${value}${unit}">
    </span>
  </div>`;
};

const gallery = `<div class="demo-surface layouts" role="group" aria-label="Print studio">
  <div class="layout-preview" data-layout-choice="canvas">
    ${prints
      .map(
        (
          label,
          i,
        ) => `<button type="button" aria-label="Open ${label}" data-print="${label}"${!i ? ' data-current' : ' inert'} commandfor="print-viewer" command="show-modal">
      <img width="240" height="240" src="/art/${label.toLowerCase()}.svg" alt=""><span>${label}.svg</span>${svg('arrow')}
    </button>`,
      )
      .join('')}
  </div>
  <div class="print-tools">
  <div class="print-heading"><h3>Print studio</h3>
  <div class="cz-segmented" role="radiogroup" aria-label="Layout">
    ${[
      ['Canvas', 'i-layers'],
      ['Grid', 'i-grid'],
      ['List', 'i-list'],
    ]
      .map(
        ([label, glyph], i) =>
          `<label><input type="radio" name="layout" value="${label?.toLowerCase()}"${i === 0 ? ' checked' : ''}>${icon(glyph ?? '')}${label}</label>`,
      )
      .join('')}
  </div>
  </div>
  <div class="print-library">
    <div class="print-label"><span data-art-title aria-live="polite">${prints[0]}</span><span data-art-number>01 / ${String(prints.length).padStart(2, '0')}</span></div>
    <div class="print-roll" role="toolbar" aria-label="Choose a print">
      ${prints.map((print, i) => `<button type="button" value="${print}" aria-label="Edit ${print}" aria-pressed="${!i}" tabindex="${i ? -1 : 0}"><img width="80" height="80" src="/art/${print.toLowerCase()}.svg" alt=""></button>`).join('')}
    </div>
  </div>
  <div class="print-sliders">
    ${printControl('depth', 'Depth')}
    ${printControl('twist', 'Twist')}
    <span id="print-help" class="cz-sr">Enter a number or a calculation like 180 divided by 2. Press Enter to apply or Escape to cancel.</span>
  </div>
  <div class="print-save">
    <button class="cz-button" type="button" data-animate-print data-variant="soft" data-size="lg" data-tone="neutral" aria-label="Animate print" aria-pressed="false" hidden>
    ${icon('i-play')}<svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3.5"/></svg><span>Animate</span>
    </button>
    <button class="cz-button" type="button" data-reset-print data-variant="ghost" data-size="lg" data-tone="neutral">Reset</button>
    <a class="cz-button" data-print-save download="${prints[0]}.svg" data-tone="neutral" data-size="lg" href="/art/${prints[0].toLowerCase()}.svg">${icon('i-download')}Download SVG</a>
  </div>
  </div>
  <dialog class="cz-dialog print-viewer" id="print-viewer" aria-labelledby="print-name">
    <div><h3 id="print-name">${prints[0]}.svg</h3>
      <button type="button" class="cz-button" data-icon data-variant="ghost" data-tone="neutral" aria-label="Close preview" commandfor="print-viewer" command="close">${svg('close')}</button>
    </div>
    <img width="600" height="600" src="/art/${prints[0].toLowerCase()}.svg" alt="">
    <div>
      <button type="button" class="cz-button" data-icon data-size="lg" data-tone="neutral" data-variant="soft" aria-label="Previous print" value="-1">${svg('chevron-left')}</button>
      <button type="button" class="cz-button" data-icon data-size="lg" data-tone="neutral" data-variant="soft" aria-label="Next print" value="1">${svg('chevron-right')}</button>
      <a class="cz-button" download="${prints[0]}.svg" data-size="lg" href="/art/${prints[0].toLowerCase()}.svg">${icon('i-download')}Download SVG</a>
    </div>
  </dialog>
</div>`;

const tracks = ['Daybreak', 'Drift', 'Canopy'];
const player = `<div class="demo-surface sound" data-track="0" role="group" aria-label="Ambient player">
  <div class="sound-deck">
    <div class="record" aria-hidden="true"><i></i></div>
    <div class="sleeve">
    ${tracks.map((track, i) => `<img draggable="false" alt="" width="720" height="480" src="/art/${track.toLowerCase()}.svg" data-name="${track}" style="--at:${i === 2 ? -1 : i}">`).join('')}
    </div>
    <svg aria-hidden="true" viewBox="0 0 256 32" preserveAspectRatio="none"><path fill="none" stroke="currentColor" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>
  </div>
  <div class="sound-controls">
    <div class="sound-transport">
      <div class="track-meta"><span aria-live="polite" data-track-name>${tracks[0]}</span><small>Ambient loop</small></div>
      <button class="cz-button" type="button" data-icon data-variant="ghost" data-tone="neutral" aria-label="Previous track" data-skip="-1"><svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h2v16H6zM19 5v14L8 12z"/></svg></button>
      <button class="cz-button" type="button" data-icon aria-label="Play loop" data-toggle-sound>
        <svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5q0-1 1-.45L21 11.3q1 .7 0 1.4L7.5 21q-1 .55-1-.45Z"/></svg>
        <svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg>
      </button>
      <button class="cz-button" type="button" data-icon data-variant="ghost" data-tone="neutral" aria-label="Next track" data-skip="1"><svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 4h2v16h-2zM5 5v14l11-7z"/></svg></button>
    </div>
    <div class="waveform">
      <svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q3 4 0 8M19 5q6 7 0 14" stroke-linejoin="round" stroke-linecap="round"/></svg>
      <span class="cz-slider-wrap"><input class="cz-slider" type="range" aria-label="Amplitude" min="0" max="100" value="45"></span>
      <output>45%</output>
    </div>
    <span class="cz-sr" data-audio-status role="status"></span>
  </div>
</div>`;

export const playground = `<section class="wrap playground" aria-labelledby="play-title" id="playground">
  <div class="chapter-head">
    <h2 class="display" id="play-title">Real screens.<br>All Crumza.</h2>
    <div class="chapter-lede">
      <p>Three small apps built from the kit alone. Twist the print, scrub the chart, swipe the record.</p>
      <a class="more" href="/docs/components/">All ${COMPONENTS.length + desktopParts.length} components${svg('arrow')}</a>
    </div>
  </div>
  <div class="samples">
    ${block('segmented', 'Desktop app', 'Drag the print to twist it, or click a value and type a calculation like 180/2.', gallery)}
    ${block('stat', 'Website analytics', 'Drag across the chart or change the date range.', revenue)}
    ${block('slider', 'Mobile player', 'Press play and swipe the artwork to change tracks.', player)}
  </div>
</section>`;
