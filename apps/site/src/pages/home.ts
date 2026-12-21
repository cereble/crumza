import { appearance } from '../appearance.ts';
import { svg } from '../docs/icons.ts';
import { chapter } from './chapter.ts';
import { motionChapter } from './home-motion.ts';
import { partsChapter } from './home-parts.ts';
import { sourceChapter } from './home-source.ts';
import { iconBand } from './icon-band.ts';
import { copy, icon } from './parts.ts';
import { playground } from './playground.ts';

const hero = `<section class="hero wrap" aria-labelledby="headline">
  <div class="intro">
    <h1 id="headline"><span>Motion that</span> <span>feels <em>natural.</em></span></h1>
    <p>One motion design system for websites, desktop apps and mobile apps. Build with plain HTML and CSS or React.</p>
    <div class="intro-actions">
      <a class="cz-button" data-size="lg" data-tone="neutral" data-icon-motion="nudge" href="/docs/installation/">Get started${svg('arrow')}</a>
      ${copy('npx crumza init')}
    </div>
  </div>
  <div class="instrument">
    <div class="sculpture">
      <canvas data-sculpture hidden aria-hidden="true" title="Drag to rotate"></canvas>
      <img src="/loop.webp" srcset="/loop-720.webp 720w, /loop.webp 1440w" sizes="(max-width: 769.98px) min(100vw - 40px, 454px), min(48vw, 650px)" width="1440" height="1120" alt="" fetchpriority="high">
    </div>
    <div data-instrument hidden>
      <button class="cz-button" data-play data-variant="ghost" data-tone="neutral" data-icon type="button" aria-label="Pause motion">
        <svg class="cz-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg>${icon('i-play')}
      </button>
      <div class="cz-segmented" role="radiogroup" aria-label="Sculpture shape">
        ${['Loop', 'Wave', 'Stack'].map((name, i) => `<label><input type="radio" name="shape" value="${name.toLowerCase()}"${i === 0 ? ' checked' : ''}>${name}</label>`).join('')}
      </div>
    </div>
  </div>
</section>`;

/**
 * One small app screen, drawn from the kit's own markup. The theming chapter shows it twice, in light and in dark, so
 * one brand colour visibly becomes both themes. The dark copy mirrors the light one and is hidden from assistive
 * technology, so nothing is read or focused twice.
 */
const screen = (mode: 'light' | 'dark'): string => {
  const mirror = mode === 'dark';
  return `<div class="theme-half" data-mode="${mode}"${mirror ? ' inert aria-hidden="true"' : ''} data-theme-half="${mode}">
    <div class="theme-screen">
      <div class="theme-screen-top">
        <span class="cz-avatar" role="img" aria-label="Asha Rao">AR</span>
        <span class="theme-screen-who"><span>Launch plan</span><span class="theme-quiet">Asha Rao, 4 tasks left</span></span>
        <span class="cz-badge" data-tone="success">On track</span>
      </div>
      <div class="cz-segmented" role="radiogroup" aria-label="Period">
        ${['Day', 'Week', 'Month'].map((name) => `<label><input type="radio" name="theme-period-${mode}" value="${name.toLowerCase()}"${name === 'Week' ? ' checked' : ''}>${name}</label>`).join('')}
      </div>
      <div class="theme-screen-progress">
        <span class="theme-quiet">Done this week</span><span>68%</span>
        <div class="cz-progress" role="progressbar" aria-label="Done this week" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" style="--cz-value: 0.68"><i></i></div>
      </div>
      <label class="cz-switch"><input type="checkbox" role="switch" checked>Tell the team when it ships</label>
      <div class="theme-screen-chips">
        ${['Design', 'Copy', 'Launch'].map((name, i) => `<button type="button" class="cz-chip" aria-pressed="${i === 0}"><svg class="cz-chip-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${name}</button>`).join('')}
      </div>
      <div class="theme-screen-actions">
        <button type="button" class="cz-button" data-variant="soft">Preview</button>
        <button type="button" class="cz-button">Publish</button>
      </div>
    </div>
    <div class="theme-ribbon" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span style="--step:var(--cz-primary-${i + 1})"></span>`).join('')}</div>
  </div>`;
};

const themeChapter = chapter({
  id: 'theming',
  title: 'One colour.<br>Two themes.',
  lede: 'Pick a colour. Every surface, label and control on this site follows it, and the same setting makes your light and dark palettes.',
  href: '/docs/theming/',
  link: 'Explore theming',
  stage: `<div class="chapter-stage theme-stage" data-theme-stage>
    <div class="brand-studio theme-controls">
      ${appearance('studio')}
      <div class="brand-actions"><div data-theme-code>${copy('npx crumza init')}</div>
      <button type="button" class="cz-button" data-variant="soft" data-export>
        <span class="export-mark">${icon('i-download')}<svg class="cz-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
        Download theme
      </button><span class="cz-sr" role="status" data-download-status></span></div>
    </div>
    <div class="theme-split">${screen('light')}${screen('dark')}</div>
  </div>`,
});

/** The last word: one command and the way in, on the brand's own colour. */
const closing = `<section class="closing" aria-labelledby="closing-title">
  <div class="wrap closing-inner">
    <h2 class="display" id="closing-title">Start with one command.</h2>
    <p>Your brand, your source, motion that feels natural. Free and open source.</p>
    <div class="closing-actions">
      ${copy('npx crumza init')}
      <a class="cz-button" data-size="lg" data-tone="neutral" data-icon-motion="nudge" href="/docs/installation/">Get started${svg('arrow')}</a>
    </div>
  </div>
</section>`;

export const home: string =
  hero + playground + themeChapter + motionChapter + partsChapter + iconBand + sourceChapter + closing;
